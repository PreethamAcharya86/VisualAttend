const API_BASE =
  process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") ||
  "http://localhost:8000";

export interface TeacherUser {
  id: number;
  username: string;
  name: string;
}

export interface TeacherSubject {
  subject_id: number;
  subject_code: string;
  name: string;
  section: string;
  teacher_id: number;
  total_students: number;
  total_classes: number;
}

export interface StudentUser {
  student_id: number;
  name: string;
}

export interface StudentSubject {
  subject_id: number;
  name: string;
  subject_code: string;
  section: string;
  total: number;
  attended: number;
}

export interface AttendanceAnalysisRow {
  Name: string;
  ID: number;
  Source: string;
  Status: string;
  is_present: boolean;
}

export interface AttendanceLogItem {
  student_id: number;
  subject_id: number;
  timestamp: string;
  is_present: boolean;
}

export interface SessionStudentRecord {
  student_id: number;
  name: string;
  is_present: boolean;
}

export interface AttendanceSummaryRow {
  session_timestamp: string;
  subject_id: number;
  date: string;
  subject_name: string;
  subject_code: string;
  present_count: number;
  total_count: number;
  attendance_status: string;
  students?: SessionStudentRecord[];
}

async function parseResponse<T>(res: Response): Promise<T> {
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const msg =
      typeof data?.detail === "string"
        ? data.detail
        : "Something went wrong. Please try again.";
    throw new Error(msg);
  }
  return data as T;
}

export async function teacherLogin(username: string, password: string) {
  const res = await fetch(`${API_BASE}/api/teacher/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });
  return parseResponse<{ success: boolean; message: string; teacher: TeacherUser }>(
    res
  );
}

export async function teacherRegister(
  name: string,
  username: string,
  password: string
) {
  const res = await fetch(`${API_BASE}/api/teacher/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, username, password }),
  });
  return parseResponse<{ success: boolean; message: string }>(res);
}

export async function getTeacherSubjects(teacherId: number) {
  const res = await fetch(`${API_BASE}/api/teacher/${teacherId}/subjects`);
  return parseResponse<{ subjects: TeacherSubject[] }>(res);
}

export async function createTeacherSubject(
  teacherId: number,
  payload: { subject_code: string; name: string; section: string }
) {
  const res = await fetch(`${API_BASE}/api/teacher/${teacherId}/subjects`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  return parseResponse<{ success: boolean; subject: TeacherSubject }>(res);
}

export async function getShareSubjectInfo(subjectCode: string) {
  const res = await fetch(
    `${API_BASE}/api/subjects/${encodeURIComponent(subjectCode)}/share`
  );
  return parseResponse<{
    subject_name: string;
    subject_code: string;
    join_url: string;
    qr_code_base64: string;
  }>(res);
}

export async function analyzeAttendance(
  teacherId: number,
  subjectId: number,
  files: File[]
) {
  const formData = new FormData();
  formData.append("subject_id", String(subjectId));
  files.forEach((file) => formData.append("files", file));

  const res = await fetch(
    `${API_BASE}/api/teacher/${teacherId}/attendance/analyze`,
    {
      method: "POST",
      body: formData,
    }
  );
  return parseResponse<{
    has_enrolled_students: boolean;
    message?: string;
    results: AttendanceAnalysisRow[];
    attendance_to_log: AttendanceLogItem[];
    total_faces_detected: number;
  }>(res);
}

export async function confirmAttendance(logs: AttendanceLogItem[]) {
  const res = await fetch(`${API_BASE}/api/attendance/confirm`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ logs }),
  });
  return parseResponse<{ success: boolean; message: string }>(res);
}

export async function getTeacherAttendanceRecords(teacherId: number) {
  const res = await fetch(
    `${API_BASE}/api/teacher/${teacherId}/attendance/records`
  );
  return parseResponse<{ summary: AttendanceSummaryRow[]; total_records: number }>(
    res
  );
}

export async function downloadTeacherAttendanceExcel(
  teacherId: number,
  subjectId: number
) {
  const res = await fetch(
    `${API_BASE}/api/teacher/${teacherId}/attendance/export/${subjectId}`
  );
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err?.detail || "Failed to export attendance workbook.");
  }
  const blob = await res.blob();
  const disposition = res.headers.get("Content-Disposition") || "";
  const match = disposition.match(/filename="?([^"]+)"?/i);
  const filename = match?.[1] || `attendance_${subjectId}.xlsx`;

  const url = window.URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.URL.revokeObjectURL(url);
}

export async function studentFaceLogin(file: File) {
  const formData = new FormData();
  formData.append("file", file);

  const res = await fetch(`${API_BASE}/api/student/face-login`, {
    method: "POST",
    body: formData,
  });
  return parseResponse<{
    status:
      | "no_face"
      | "multiple_faces"
      | "recognized"
      | "record_missing"
      | "unrecognized";
    message: string;
    student?: StudentUser;
    show_registration: boolean;
  }>(res);
}

export async function studentRegister(name: string, file: File) {
  const formData = new FormData();
  formData.append("name", name);
  formData.append("file", file);

  const res = await fetch(`${API_BASE}/api/student/register`, {
    method: "POST",
    body: formData,
  });
  return parseResponse<{
    success: boolean;
    message: string;
    student: StudentUser;
  }>(res);
}

export async function getStudentDashboard(studentId: number) {
  const res = await fetch(`${API_BASE}/api/student/${studentId}/dashboard`);
  return parseResponse<{ subjects: StudentSubject[] }>(res);
}

export async function enrollStudentInSubject(
  studentId: number,
  joinCode: string
) {
  const res = await fetch(`${API_BASE}/api/student/${studentId}/enroll`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ join_code: joinCode }),
  });
  return parseResponse<{
    status: "already_enrolled" | "enrolled";
    message: string;
    subject: { subject_id: number; name: string; subject_code: string };
  }>(res);
}

export async function unenrollStudentFromSubject(
  studentId: number,
  subjectId: number
) {
  const res = await fetch(
    `${API_BASE}/api/student/${studentId}/unenroll/${subjectId}`,
    {
      method: "DELETE",
    }
  );
  return parseResponse<{ success: boolean; message: string }>(res);
}
