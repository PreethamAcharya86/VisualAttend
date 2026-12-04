import time
import bcrypt
from app.config import supabase


def safe_execute(query_builder, max_retries: int = 2, delay: float = 0.5):
    """Safely executes a Supabase query builder with retries."""
    last_error = None
    for attempt in range(max_retries):
        try:
            return query_builder.execute()
        except Exception as exc:
            last_error = exc
            if attempt < max_retries - 1:
                time.sleep(delay)
    raise RuntimeError(f"Database connection error: {last_error}")


def check_pass(pwd: str, hash_pwd: str) -> bool:
    return bcrypt.checkpw(pwd.encode(), hash_pwd.encode())


def hash_password(password: str) -> str:
    return bcrypt.hashpw(password.encode(), bcrypt.gensalt()).decode()


def login_teacher(username: str, password: str):
    if not username or not password:
        return False, "Some fields are not filled!", None
    try:
        teacher = teacher_login(username, password)
        if teacher:
            return (
                True,
                "Welcome back!",
                {
                    "id": teacher["teacher_id"],
                    "username": teacher["username"],
                    "name": teacher["name"],
                },
            )
        return False, "Incorrect username or password!", None
    except Exception as exc:
        return False, str(exc), None


def register_teacher(teacher_name: str, teacher_username: str, teacher_password: str):
    if not teacher_username or not teacher_password or not teacher_name:
        return False, "Some fields are not filled!"

    if check_teacher_exists(teacher_username):
        return False, "Username already taken!"
    try:
        result = create_teacher(teacher_name, teacher_username, teacher_password)
        if result:
            return True, "Successfully created!"
        return False, "Database connection error during registration."
    except Exception as exc:
        return False, str(exc)


def check_teacher_exists(username: str) -> bool:
    try:
        query = supabase.table("teachers").select("username").eq("username", username)
        response = safe_execute(query)
        return len(response.data) > 0 if response and response.data else False
    except Exception:
        return False


def create_teacher(name: str, username: str, password: str):
    data = {
        "username": username,
        "password": hash_password(password),
        "name": name,
    }
    query = supabase.table("teachers").insert(data)
    response = safe_execute(query)
    return response.data if response else None


def teacher_login(username: str, password: str):
    try:
        query = supabase.table("teachers").select("*").eq("username", username)
        response = safe_execute(query)
        if response and response.data:
            teacher = response.data[0]
            if check_pass(password, teacher["password"]):
                return teacher
        return None
    except Exception:
        return None


def get_all_students():
    try:
        query = supabase.table("students").select("*")
        response = safe_execute(query)
        if response and response.data is not None:
            return response.data
        return []
    except Exception:
        return []


def create_student(name: str, face_embedding=None):
    data = {"name": name, "face_embedding": face_embedding}
    query = supabase.table("students").insert(data)
    response = safe_execute(query)
    return response.data if response else None


def create_subject(subject_code: str, name: str, section: str, teacher_id: int):
    data = {
        "subject_code": subject_code,
        "name": name,
        "section": section,
        "teacher_id": teacher_id,
    }
    query = supabase.table("subjects").insert(data)
    response = safe_execute(query)
    return response.data if response else None


def get_teacher_subjects(teacher_id: int):
    query = (
        supabase.table("subjects")
        .select("*, subject_students(count), attendance_logs(timestamp)")
        .eq("teacher_id", teacher_id)
    )
    response = safe_execute(query)
    if not response or not response.data:
        return []
    subjects = response.data
    for sub in subjects:
        sub["total_students"] = (
            sub.get("subject_students", [{}])[0].get("count", 0)
            if sub.get("subject_students")
            else 0
        )
        attendance = sub.get("attendance_logs", [])
        unique_sessions = (
            len(set(log["timestamp"] for log in attendance)) if attendance else 0
        )
        sub["total_classes"] = unique_sessions

        sub.pop("subject_students", None)
        sub.pop("attendance_logs", None)

    return subjects


def get_subject_by_code(subject_code: str):
    query = (
        supabase.table("subjects")
        .select("subject_id, name, subject_code, section")
        .eq("subject_code", subject_code)
    )
    response = safe_execute(query)
    return response.data[0] if response and response.data else None


def get_enrolled_students_for_subject(subject_id: int):
    query = (
        supabase.table("subject_students")
        .select("student_id, students(student_id, name)")
        .eq("subject_id", subject_id)
    )
    response = safe_execute(query)
    return response.data if response and response.data else []


def is_student_enrolled(subject_id: int, student_id: int) -> bool:
    query = (
        supabase.table("subject_students")
        .select("*")
        .eq("subject_id", subject_id)
        .eq("student_id", student_id)
    )
    response = safe_execute(query)
    return bool(response and response.data)


def enroll_to_subject(std_id: int, sub_id: int):
    data = {"student_id": std_id, "subject_id": sub_id}
    query = supabase.table("subject_students").insert(data)
    response = safe_execute(query)
    return response.data if response else None


def unenroll_to_subject(std_id: int, sub_id: int):
    query = (
        supabase.table("subject_students")
        .delete()
        .eq("student_id", std_id)
        .eq("subject_id", sub_id)
    )
    response = safe_execute(query)
    return response.data if response else None


def get_student_subjects(std_id: int):
    query = (
        supabase.table("subject_students")
        .select("*, subjects(*)")
        .eq("student_id", std_id)
    )
    response = safe_execute(query)
    return response.data if response else []


def get_student_attendance(student_id: int):
    query = (
        supabase.table("attendance_logs")
        .select("*, subjects(*)")
        .eq("student_id", student_id)
    )
    response = safe_execute(query)
    return response.data if response else []


def create_attendance(logs: list):
    query = supabase.table("attendance_logs").insert(logs)
    response = safe_execute(query)
    return response.data if response else None


def get_attendance_for_teacher(teacher_id: int):
    query = (
        supabase.table("attendance_logs")
        .select("*, subjects!inner(*), students(student_id, name)")
        .eq("subjects.teacher_id", teacher_id)
    )
    response = safe_execute(query)
    return response.data if response else []
