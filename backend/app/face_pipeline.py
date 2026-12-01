from functools import lru_cache
import dlib
import numpy as np
import face_recognition_models
from sklearn.svm import SVC
from app.db import get_all_students

_model_cache = None


@lru_cache(maxsize=1)
def load_dlib_models():
    detector = dlib.get_frontal_face_detector()
    sp = dlib.shape_predictor(face_recognition_models.pose_predictor_model_location())
    facerec = dlib.face_recognition_model_v1(
        face_recognition_models.face_recognition_model_location()
    )
    return detector, sp, facerec


def get_face_embedding(img_np: np.ndarray):
    detector, sp, facerec = load_dlib_models()
    faces = detector(img_np, 1)

    encoding = []
    for face in faces:
        shape = sp(img_np, face)
        face_descriptor = facerec.compute_face_descriptor(img_np, shape, 1)
        encoding.append(np.array(face_descriptor))
    return encoding


def get_trained_model(force_refresh: bool = False):
    global _model_cache
    if _model_cache is not None and not force_refresh:
        return _model_cache

    X = []
    y = []
    try:
        student_db = get_all_students()
    except Exception:
        student_db = None

    if not student_db:
        _model_cache = None
        return None

    for student in student_db:
        if isinstance(student, dict):
            embedding = student.get("face_embedding")
            if embedding:
                X.append(np.array(embedding))
                y.append(student.get("student_id"))

    if len(X) == 0:
        _model_cache = None
        return None

    clf = SVC(kernel="linear", probability=True, class_weight="balanced")
    try:
        clf.fit(X, y)
    except ValueError:
        pass

    _model_cache = {"clf": clf, "X": X, "y": y}
    return _model_cache


def train_classifier() -> bool:
    global _model_cache
    _model_cache = None
    model_data = get_trained_model(force_refresh=True)
    return bool(model_data)


def predict_attendance(class_image_np: np.ndarray):
    encodings = get_face_embedding(class_image_np)
    detected_student = {}

    try:
        model_data = get_trained_model()
    except Exception:
        model_data = None

    if not model_data:
        return detected_student, [], len(encodings)

    clf = model_data["clf"]
    X_train = model_data["X"]
    y_train = model_data["y"]
    all_students = sorted(list(set(y_train)))

    for encoding in encodings:
        if len(all_students) > 1:
            predicted_id = int(clf.predict([encoding])[0])
        else:
            predicted_id = int(all_students[0])

        student_embedding = X_train[y_train.index(predicted_id)]
        best_match_score = np.linalg.norm(student_embedding - encoding)
        resemblance_threshold = 0.6

        if best_match_score <= resemblance_threshold:
            detected_student[predicted_id] = True

    return detected_student, all_students, len(encodings)
