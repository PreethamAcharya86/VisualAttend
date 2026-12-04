import base64
import io
import re
from datetime import datetime
from typing import List

import numpy as np
import segno
from fastapi import FastAPI, File, Form, HTTPException, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse
from PIL import Image
from pydantic import BaseModel

from app.attendance_export import (
    build_attendance_summary,
    build_student_attendance_matrix,
    create_student_attendance_workbook,
)
from app.config import CORS_ORIGINS, FRONTEND_URL
from app.db import (
    create_attendance,
    create_student,
    create_subject,
    enroll_to_subject,
    get_all_students,
    get_attendance_for_teacher,
    get_enrolled_students_for_subject,
    get_student_attendance,
    get_student_subjects,
    get_subject_by_code,
    get_teacher_subjects,
    is_student_enrolled,
    login_teacher,
    register_teacher,
    unenroll_to_subject,
)
from app.face_pipeline import get_face_embedding, predict_attendance, train_classifier

app = FastAPI(title="VisualAttend API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
    expose_headers=["Content-Disposition"],
)


class TeacherLoginRequest(BaseModel):
    username: str
    password: str


class TeacherRegisterRequest(BaseModel):
    name: str
    username: str
    password: str


class CreateSubjectRequest(BaseModel):
    subject_code: str
    name: str
    section: str


class AttendanceLogItem(BaseModel):
    student_id: int
    subject_id: int
    timestamp: str
    is_present: bool


class ConfirmAttendanceRequest(BaseModel):
    logs: List[AttendanceLogItem]


class EnrollRequest(BaseModel):
    join_code: str


def _read_image_rgb(file_bytes: bytes) -> np.ndarray:
    image = Image.open(io.BytesIO(file_bytes)).convert("RGB")
    return np.array(image)


@app.get("/api/health")
def health_check():
    return {"status": "ok", "service": "VisualAttend API"}


# ---------------------------------------------------------------------------
# Teacher Authentication & Portal
# ---------------------------------------------------------------------------


@app.post("/api/teacher/login")
def api_teacher_login(payload: TeacherLoginRequest):
    success, message, teacher = login_teacher(
        payload.username.strip(), payload.password
    )
    if not success or not teacher:
        raise HTTPException(
            status_code=401,
            detail="Incorrect username or password. Please try again.",
        )
    return {"success": True, "message": message, "teacher": teacher}


@app.post("/api/teacher/register")
def api_teacher_register(payload: TeacherRegisterRequest):
    success, message = register_teacher(
        payload.name.strip(), payload.username.strip(), payload.password
    )
    if not success:
        raise HTTPException(status_code=400, detail=message)
    return {"success": True, "message": message}


@app.get("/api/teacher/{teacher_id}/subjects")
def api_get_teacher_subjects(teacher_id: int):
    try:
        subjects = get_teacher_subjects(teacher_id)
        return {"subjects": subjects}
    except Exception as exc:
        raise HTTPException(status_code=500, detail=str(exc))


@app.post("/api/teacher/{teacher_id}/subjects")
def api_create_subject(teacher_id: int, payload: CreateSubjectRequest):
    sub_code = payload.subject_code.strip()
    sub_name = payload.name.strip()
    sub_section = payload.section.strip()
    if not sub_code or not sub_name or not sub_section:
        raise HTTPException(
            status_code=400, detail="Please fill in all fields before continuing."
        )
    try:
        created = create_subject(sub_code, sub_name, sub_section, teacher_id)
        if not created:
            raise HTTPException(
                status_code=400,
                detail="Something went wrong. Please check your subject code and try again.",
            )
        return {"success": True, "subject": created[0]}
    except HTTPException:
        raise
    except Exception:
        raise HTTPException(
            status_code=400,
            detail="Something went wrong. Please check your subject code and try again.",
        )


@app.get("/api/subjects/{subject_code}/share")
def api_share_subject(subject_code: str):
    subject = get_subject_by_code(subject_code)
    subject_name = subject["name"] if subject else subject_code
    join_url = f"{FRONTEND_URL}/?join-code={subject_code}"

    qr = segno.make(join_url)
    out = io.BytesIO()
    qr.save(out, kind="png", scale=10, border=1)
    qr_b64 = base64.b64encode(out.getvalue()).decode("ascii")

    return {
        "subject_name": subject_name,
        "subject_code": subject_code,
        "join_url": join_url,
        "qr_code_base64": f"data:image/png;base64,{qr_b64}",
    }


@app.post("/api/teacher/{teacher_id}/attendance/analyze")
async def api_analyze_attendance(
    teacher_id: int,
    subject_id: int = Form(...),
    files: List[UploadFile] = File(...),
):
    if not files:
        raise HTTPException(status_code=400, detail="No classroom photos provided.")

    all_detected_id = {}
    total_faces_detected = 0

    for idx, upload in enumerate(files):
        raw_bytes = await upload.read()
        try:
            img_np = _read_image_rgb(raw_bytes)
            detected, _, num_faces = predict_attendance(img_np)
            total_faces_detected += num_faces
            if detected:
                for sid in detected.keys():
                    student_id = int(sid)
                    all_detected_id.setdefault(student_id, []).append(
                        f"Photo {idx + 1}"
                    )
        except Exception as exc:
            raise HTTPException(
                status_code=500, detail=f"Face processing error: {exc}"
            )

    try:
        enrolled_students = get_enrolled_students_for_subject(subject_id)
    except Exception as exc:
        raise HTTPException(
            status_code=500, detail=f"Error fetching enrolled students: {exc}"
        )

    if not enrolled_students:
        return {
            "has_enrolled_students": False,
            "message": "No students enrolled in this course",
            "results": [],
            "attendance_to_log": [],
            "total_faces_detected": total_faces_detected,
        }

    results = []
    attendance_to_log = []
    current_timestamp = datetime.now().strftime("%Y-%m-%dT%H:%M:%S")

    for node in enrolled_students:
        student = node.get("students") or {}
        sid = student.get("student_id", node.get("student_id"))
        sources = all_detected_id.get(int(sid), [])
        is_present = len(sources) > 0

        results.append({
            "Name": student.get("name", ""),
            "ID": sid,
            "Source": ", ".join(sources) if is_present else "-",
            "Status": "✅Present" if is_present else "❌Absent",
            "is_present": is_present,
        })

        attendance_to_log.append({
            "student_id": sid,
            "subject_id": subject_id,
            "timestamp": current_timestamp,
            "is_present": bool(is_present),
        })

    return {
        "has_enrolled_students": True,
        "results": results,
        "attendance_to_log": attendance_to_log,
        "total_faces_detected": total_faces_detected,
    }


@app.post("/api/attendance/confirm")
def api_confirm_attendance(payload: ConfirmAttendanceRequest):
    if not payload.logs:
        raise HTTPException(status_code=400, detail="No attendance logs to save.")
    try:
        logs_dicts = [log.model_dump() for log in payload.logs]
        create_attendance(logs_dicts)
        return {"success": True, "message": "Attendance saved successfully!"}
    except Exception:
        raise HTTPException(
            status_code=500, detail="Failed to save attendance. Please try again."
        )


@app.get("/api/teacher/{teacher_id}/attendance/records")
def api_get_teacher_attendance_records(teacher_id: int):
    try:
        records = get_attendance_for_teacher(teacher_id) or []
        summary = build_attendance_summary(records)

        # Group student-level records by (session_timestamp, subject_id)
        session_students = {}
        for record in records:
            ts = record.get("timestamp")
            if not ts:
                continue
            subject = record.get("subjects") or {}
            sid = subject.get("subject_id", record.get("subject_id"))
            key = (ts.split(".", 1)[0], str(sid))
            student_info = record.get("students") or {}
            session_students.setdefault(key, []).append({
                "student_id": record.get("student_id"),
                "name": student_info.get("name") or f"Student #{record.get('student_id')}",
                "is_present": bool(record.get("is_present", False)),
            })

        for row in summary:
            key = (row["session_timestamp"], str(row["subject_id"]))
            row["students"] = sorted(
                session_students.get(key, []),
                key=lambda s: str(s["name"]).casefold(),
            )

        return {"summary": summary, "total_records": len(records)}
    except Exception as exc:
        raise HTTPException(status_code=500, detail=str(exc))


@app.get("/api/teacher/{teacher_id}/attendance/export/{subject_id}")
def api_export_subject_attendance(teacher_id: int, subject_id: int):
    try:
        subjects = get_teacher_subjects(teacher_id) or []
        selected_subject = next(
            (s for s in subjects if str(s["subject_id"]) == str(subject_id)), None
        )
        if not selected_subject:
            raise HTTPException(status_code=404, detail="Subject not found.")

        records = get_attendance_for_teacher(teacher_id) or []
        enrolled_students = get_enrolled_students_for_subject(subject_id)
        subject_records = [
            record
            for record in records
            if str(
                record.get(
                    "subject_id", (record.get("subjects") or {}).get("subject_id")
                )
            )
            == str(subject_id)
        ]

        date_columns, student_rows = build_student_attendance_matrix(
            enrolled_students,
            subject_records,
        )

        safe_filename = re.sub(
            r'[<>:"/\\|?*]+',
            "_",
            f"{selected_subject['subject_code']}_{selected_subject['name']}",
        ).strip(" ._")

        class_heading = (
            f"{selected_subject['name']} ({selected_subject['subject_code']})"
        )
        workbook_bytes = create_student_attendance_workbook(
            class_heading,
            date_columns,
            student_rows,
        )

        return StreamingResponse(
            io.BytesIO(workbook_bytes),
            media_type="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
            headers={
                "Content-Disposition": f'attachment; filename="{safe_filename}_attendance.xlsx"'
            },
        )
    except HTTPException:
        raise
    except Exception as exc:
        raise HTTPException(status_code=500, detail=str(exc))


# ---------------------------------------------------------------------------
# Student Authentication & Portal
# ---------------------------------------------------------------------------


@app.post("/api/student/face-login")
async def api_student_face_login(file: UploadFile = File(...)):
    raw_bytes = await file.read()
    try:
        img_np = _read_image_rgb(raw_bytes)
        detected, _, num_faces = predict_attendance(img_np)
    except Exception as exc:
        raise HTTPException(status_code=500, detail=f"Face processing error: {exc}")

    if num_faces == 0:
        return {
            "status": "no_face",
            "message": "No face detected. Please ensure good lighting and face the camera directly.",
            "show_registration": False,
        }

    if num_faces > 1:
        return {
            "status": "multiple_faces",
            "message": "Multiple faces detected. Please ensure only your face is in the frame.",
            "show_registration": False,
        }

    if detected:
        student_id = list(detected.keys())[0]
        all_students = get_all_students() or []
        student = next(
            (
                s
                for s in all_students
                if isinstance(s, dict) and s.get("student_id") == student_id
            ),
            None,
        )
        if student:
            student_safe = {
                "student_id": student["student_id"],
                "name": student["name"],
            }
            return {
                "status": "recognized",
                "message": f"Welcome back, {student['name']}!",
                "student": student_safe,
                "show_registration": False,
            }
        return {
            "status": "record_missing",
            "message": "Face recognized but student record could not be loaded. Please try again.",
            "show_registration": True,
        }

    return {
        "status": "unrecognized",
        "message": "Face not recognized. New student? Register below.",
        "show_registration": True,
    }


@app.post("/api/student/register")
async def api_student_register(
    name: str = Form(...),
    file: UploadFile = File(...),
):
    clean_name = name.strip()
    if not clean_name:
        raise HTTPException(status_code=400, detail="Please enter your full name.")

    raw_bytes = await file.read()
    try:
        img_np = _read_image_rgb(raw_bytes)
        encodings = get_face_embedding(img_np)
    except Exception as exc:
        raise HTTPException(status_code=500, detail=f"Face processing error: {exc}")

    if not encodings:
        raise HTTPException(
            status_code=400,
            detail="Could not capture face clearly. Please retake photo with clear lighting.",
        )

    face_emb = encodings[0].tolist()
    response_data = create_student(clean_name, face_embedding=face_emb)
    if not response_data:
        raise HTTPException(
            status_code=500,
            detail="Could not create student account. Please try again.",
        )

    train_classifier()
    created = response_data[0]
    return {
        "success": True,
        "message": f"Welcome, {clean_name}!",
        "student": {
            "student_id": created["student_id"],
            "name": created["name"],
        },
    }


@app.get("/api/student/{student_id}/dashboard")
def api_student_dashboard(student_id: int):
    try:
        subjects = get_student_subjects(student_id)
        logs = get_student_attendance(student_id)

        stats_map = {}
        for log in logs:
            sid = log["subject_id"]
            if sid not in stats_map:
                stats_map[sid] = {"total": 0, "attended": 0}
            stats_map[sid]["total"] += 1
            if log.get("is_present"):
                stats_map[sid]["attended"] += 1

        enrolled = []
        for sub_node in subjects:
            sub = sub_node.get("subjects") or {}
            sid = sub.get("subject_id")
            if sid is None:
                continue
            stats = stats_map.get(sid, {"total": 0, "attended": 0})
            enrolled.append({
                "subject_id": sid,
                "name": sub.get("name", ""),
                "subject_code": sub.get("subject_code", ""),
                "section": sub.get("section", ""),
                "total": stats["total"],
                "attended": stats["attended"],
            })

        return {"subjects": enrolled}
    except Exception as exc:
        raise HTTPException(status_code=500, detail=str(exc))


@app.post("/api/student/{student_id}/enroll")
def api_student_enroll(student_id: int, payload: EnrollRequest):
    join_code = payload.join_code.strip()
    if not join_code:
        raise HTTPException(status_code=400, detail="Please enter the subject code.")

    try:
        subject = get_subject_by_code(join_code)
        if not subject:
            raise HTTPException(
                status_code=404,
                detail="Invalid subject code. Please double-check and try again.",
            )

        if is_student_enrolled(subject["subject_id"], student_id):
            return {
                "status": "already_enrolled",
                "message": "You are already enrolled in this class.",
                "subject": subject,
            }

        enroll_to_subject(student_id, subject["subject_id"])
        return {
            "status": "enrolled",
            "message": "Successfully enrolled!",
            "subject": subject,
        }
    except HTTPException:
        raise
    except Exception as exc:
        raise HTTPException(
            status_code=500, detail=f"Unable to enroll right now: {exc}"
        )


@app.delete("/api/student/{student_id}/unenroll/{subject_id}")
def api_student_unenroll(student_id: int, subject_id: int):
    try:
        unenroll_to_subject(student_id, subject_id)
        return {"success": True, "message": "Unenrolled successfully."}
    except Exception as exc:
        raise HTTPException(status_code=500, detail=str(exc))
