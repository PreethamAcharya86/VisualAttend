"use client";

import React, { Suspense, useCallback, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  BookX,
  Loader2,
  Plus,
  ScanFace,
  Sparkles,
  Trash2,
  UserPlus,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Modal } from "@/components/Modal";
import { CameraCapture } from "@/components/CameraCapture";
import { SubjectCard } from "@/components/SubjectCard";
import { useToast } from "@/components/ToastContext";
import {
  StudentSubject,
  StudentUser,
  enrollStudentInSubject,
  getStudentDashboard,
  studentFaceLogin,
  studentRegister,
  unenrollStudentFromSubject,
} from "@/lib/api";

function StudentContent() {
  const { showToast } = useToast();
  const router = useRouter();
  const searchParams = useSearchParams();
  const joinCodeParam = searchParams.get("join-code");

  const [student, setStudent] = useState<StudentUser | null>(null);

  // Face scan & registration states
  const [scanning, setScanning] = useState(false);
  const [scanMessage, setScanMessage] = useState<{
    type: "warning" | "info" | "error";
    text: string;
  } | null>(null);
  const [showRegistration, setShowRegistration] = useState(false);
  const [capturedFile, setCapturedFile] = useState<File | null>(null);
  const [newName, setNewName] = useState("");
  const [registering, setRegistering] = useState(false);

  // Dashboard states
  const [subjects, setSubjects] = useState<StudentSubject[]>([]);
  const [loadingSubjects, setLoadingSubjects] = useState(false);

  // Enroll modal
  const [enrollModalOpen, setEnrollModalOpen] = useState(false);
  const [enrollCode, setEnrollCode] = useState("");
  const [enrolling, setEnrolling] = useState(false);

  // Unenroll confirmation modal
  const [unenrollTarget, setUnenrollTarget] = useState<StudentSubject | null>(
    null
  );
  const [unenrolling, setUnenrolling] = useState(false);

  // Auto-enroll modal (?join-code=...)
  const [autoEnrollCode, setAutoEnrollCode] = useState<string | null>(null);
  const [autoEnrolling, setAutoEnrolling] = useState(false);

  useEffect(() => {
    try {
      const saved = sessionStorage.getItem("visualattend_student");
      if (saved) {
        setStudent(JSON.parse(saved));
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const loadDashboard = useCallback(
    async (studentId: number) => {
      setLoadingSubjects(true);
      try {
        const res = await getStudentDashboard(studentId);
        setSubjects(res.subjects || []);
      } catch (err) {
        showToast(
          err instanceof Error ? err.message : "Failed to load subjects.",
          "error"
        );
      } finally {
        setLoadingSubjects(false);
      }
    },
    [showToast]
  );

  useEffect(() => {
    if (student) {
      loadDashboard(student.student_id);
      if (joinCodeParam) {
        setAutoEnrollCode(joinCodeParam);
      }
    }
  }, [student, joinCodeParam, loadDashboard]);

  const handleFaceCapture = async (file: File) => {
    setCapturedFile(file);
    setScanMessage(null);
    setShowRegistration(false);
    setScanning(true);

    try {
      const res = await studentFaceLogin(file);
      if (res.status === "recognized" && res.student) {
        setStudent(res.student);
        sessionStorage.setItem(
          "visualattend_student",
          JSON.stringify(res.student)
        );
        showToast(res.message || `Welcome back, ${res.student.name}!`);
      } else if (res.status === "no_face" || res.status === "multiple_faces") {
        setScanMessage({ type: "warning", text: res.message });
      } else {
        setScanMessage({ type: "info", text: res.message });
        setShowRegistration(res.show_registration);
      }
    } catch (err) {
      setScanMessage({
        type: "error",
        text: err instanceof Error ? err.message : "Face scan failed.",
      });
    } finally {
      setScanning(false);
    }
  };

  const handleRegisterStudent = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!capturedFile) {
      showToast("Please capture a face photo first.", "error");
      return;
    }
    if (!newName.trim()) {
      showToast("Please enter your full name.", "error");
      return;
    }
    setRegistering(true);
    try {
      const res = await studentRegister(newName.trim(), capturedFile);
      setStudent(res.student);
      sessionStorage.setItem(
        "visualattend_student",
        JSON.stringify(res.student)
      );
      showToast(res.message || `Welcome, ${res.student.name}!`);
      setNewName("");
      setShowRegistration(false);
    } catch (err) {
      showToast(
        err instanceof Error
          ? err.message
          : "Could not capture face clearly. Please retake photo with clear lighting.",
        "error"
      );
    } finally {
      setRegistering(false);
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem("visualattend_student");
    setStudent(null);
    setSubjects([]);
    setCapturedFile(null);
    setShowRegistration(false);
    setScanMessage(null);
  };

  const handleEnroll = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!student) return;
    setEnrolling(true);
    try {
      const res = await enrollStudentInSubject(student.student_id, enrollCode);
      if (res.status === "already_enrolled") {
        showToast(res.message, "info");
      } else {
        showToast(res.message || "Successfully enrolled!");
      }
      setEnrollCode("");
      setEnrollModalOpen(false);
      await loadDashboard(student.student_id);
    } catch (err) {
      showToast(
        err instanceof Error ? err.message : "Unable to enroll right now.",
        "error"
      );
    } finally {
      setEnrolling(false);
    }
  };

  const handleConfirmUnenroll = async () => {
    if (!student || !unenrollTarget) return;
    setUnenrolling(true);
    try {
      const res = await unenrollStudentFromSubject(
        student.student_id,
        unenrollTarget.subject_id
      );
      showToast(res.message || "Unenrolled successfully.");
      setUnenrollTarget(null);
      await loadDashboard(student.student_id);
    } catch (err) {
      showToast(
        err instanceof Error ? err.message : "Failed to unenroll.",
        "error"
      );
    } finally {
      setUnenrolling(false);
    }
  };

  const clearJoinCodeParam = () => {
    setAutoEnrollCode(null);
    if (joinCodeParam) {
      router.replace("/student");
    }
  };

  const handleAutoEnrollConfirm = async () => {
    if (!student || !autoEnrollCode) return;
    setAutoEnrolling(true);
    try {
      const res = await enrollStudentInSubject(
        student.student_id,
        autoEnrollCode
      );
      if (res.status === "already_enrolled") {
        showToast(res.message, "info");
      } else {
        showToast("Successfully enrolled in class.");
      }
      clearJoinCodeParam();
      await loadDashboard(student.student_id);
    } catch (err) {
      showToast(
        err instanceof Error ? err.message : "Invalid join code.",
        "error"
      );
    } finally {
      setAutoEnrolling(false);
    }
  };

  // Unauthenticated Face Scan Login View (compact single-page layout, no upload button, live movement check)
  if (!student) {
    return (
      <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
        <Navbar variant="student" />

        <main className="flex-1 mx-auto w-full max-w-xl px-4 py-5 sm:px-6 flex flex-col justify-center">
          <div className="text-center mb-4">
            <div className="mx-auto mb-2 flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-sm shadow-blue-600/25">
              <ScanFace className="h-5 w-5" />
            </div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900">
              Student Face Scan Login
            </h1>
            <p className="mt-0.5 text-xs sm:text-sm text-slate-600">
              Move your head slightly to verify liveness, then scan your face.
            </p>
          </div>

          <div className="rounded-3xl border border-blue-100 bg-white p-5 shadow-sm space-y-4">
            <CameraCapture
              captureLabel={scanning ? "Scanning face…" : "Scan Face to Login"}
              disabled={scanning}
              allowUpload={false}
              requireMovement={true}
              onCapture={handleFaceCapture}
            />

            {scanning && (
              <div className="flex items-center justify-center gap-2 rounded-xl bg-blue-50 border border-blue-100 py-2.5 text-sm font-semibold text-blue-700">
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Scanning face…</span>
              </div>
            )}

            {scanMessage && (
              <div
                className={`rounded-xl px-4 py-2.5 text-xs sm:text-sm font-medium border ${
                  scanMessage.type === "warning"
                    ? "bg-amber-50 border-amber-200 text-amber-800"
                    : scanMessage.type === "error"
                    ? "bg-rose-50 border-rose-200 text-rose-700"
                    : "bg-blue-50 border-blue-200 text-blue-800"
                }`}
              >
                {scanMessage.text}
              </div>
            )}

            {showRegistration && (
              <form
                onSubmit={handleRegisterStudent}
                className="rounded-2xl border border-blue-200 bg-blue-50/50 p-4 space-y-3"
              >
                <div className="flex items-center gap-2.5">
                  <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-blue-600 text-white shrink-0">
                    <UserPlus className="h-4 w-4" />
                  </div>
                  <div>
                    <h2 className="text-sm font-bold text-slate-900">
                      New Student Registration
                    </h2>
                    <p className="text-xs text-slate-600">
                      Enter your full name to register your face.
                    </p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-2.5">
                  <input
                    type="text"
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    placeholder="Enter your full name"
                    className="flex-1 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                    required
                  />
                  <button
                    type="submit"
                    disabled={registering}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-sm font-bold text-white shadow-sm hover:bg-blue-700 disabled:opacity-60 cursor-pointer shrink-0"
                  >
                    {registering && (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    )}
                    <span>Create Account</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </main>

        <Footer />
      </div>
    );
  }

  const totalClasses = subjects.reduce((s, item) => s + item.total, 0);
  const totalAttended = subjects.reduce((s, item) => s + item.attended, 0);
  const overallPct =
    totalClasses > 0 ? Math.round((totalAttended / totalClasses) * 100) : 0;

  // Authenticated Student Dashboard
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navbar
        variant="student"
        userName={student.name}
        onLogout={handleLogout}
        onStudentEnrollClick={() => setEnrollModalOpen(true)}
      />

      <main className="flex-1 mx-auto w-full max-w-6xl px-4 py-7 sm:px-6 lg:px-8 space-y-6">
        {/* Student Hero */}
        <section className="flex flex-col md:flex-row md:items-center justify-between gap-6 rounded-3xl bg-gradient-to-r from-blue-700 via-blue-600 to-sky-600 p-6 sm:p-8 text-white shadow-lg">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-blue-50">
              <Sparkles className="h-3.5 w-3.5" />
              Student Dashboard
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold">
              Hello, {student.name}
            </h1>
            <p className="text-sm text-blue-100 max-w-xl">
              Your enrolled subjects and live attendance progress are ready to
              review.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-3 w-full md:w-auto">
            <div className="rounded-2xl bg-white/15 border border-white/20 px-4 py-2.5 text-center sm:min-w-[95px]">
              <div className="text-xl font-extrabold">{subjects.length}</div>
              <div className="text-[11px] font-medium text-blue-50">
                Enrolled
              </div>
            </div>
            <div className="rounded-2xl bg-white/15 border border-white/20 px-4 py-2.5 text-center sm:min-w-[95px]">
              <div className="text-xl font-extrabold">{overallPct}%</div>
              <div className="text-[11px] font-medium text-blue-50">
                Attendance
              </div>
            </div>
          </div>
        </section>

        {/* Header Row */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-3xl border border-blue-100 bg-white p-6 shadow-xs">
          <div>
            <h2 className="text-xl font-bold text-slate-900">My Subjects</h2>
            <p className="text-sm text-slate-500">
              Track your attendance across all enrolled courses.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setEnrollModalOpen(true)}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-bold text-white shadow-sm shadow-blue-600/25 hover:bg-blue-700 cursor-pointer shrink-0"
          >
            <Plus className="h-4 w-4" />
            <span>Enroll in Class</span>
          </button>
        </div>

        {/* Subjects Grid or Empty State */}
        {loadingSubjects ? (
          <div className="flex items-center justify-center gap-2 py-12 text-sm text-slate-500">
            <Loader2 className="h-5 w-5 animate-spin text-blue-600" />
            <span>Loading subjects…</span>
          </div>
        ) : subjects.length === 0 ? (
          <div className="rounded-3xl border border-blue-100 bg-white p-10 text-center shadow-xs">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 border border-blue-100">
              <BookX className="h-8 w-8" />
            </div>
            <h3 className="mt-4 text-lg font-bold text-slate-800">
              No subjects enrolled yet
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              Click <strong>Enroll in Class</strong> and enter your subject code
              to join a class.
            </p>
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-2">
            {subjects.map((sub) => {
              const pct =
                sub.total > 0
                  ? Math.round((sub.attended / sub.total) * 100)
                  : 0;
              return (
                <SubjectCard
                  key={sub.subject_id}
                  name={sub.name}
                  code={sub.subject_code}
                  section={sub.section}
                  badge={`${pct}% Attendance`}
                  progressPercent={pct}
                  stats={[
                    { label: "Total Classes", value: sub.total },
                    { label: "Attended", value: sub.attended },
                  ]}
                  footer={
                    <button
                      type="button"
                      onClick={() => setUnenrollTarget(sub)}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2 text-xs font-bold text-rose-700 hover:bg-rose-100 transition-colors cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      <span>Unenroll</span>
                    </button>
                  }
                />
              );
            })}
          </div>
        )}
      </main>

      {/* Modal: Enroll in Class */}
      <Modal
        open={enrollModalOpen}
        onClose={() => setEnrollModalOpen(false)}
        title="Enroll in Class"
        subtitle="Enter the unique subject code shared by your teacher."
      >
        <form onSubmit={handleEnroll} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">
              Subject Code
            </label>
            <input
              type="text"
              value={enrollCode}
              onChange={(e) => setEnrollCode(e.target.value)}
              placeholder="Enter class code"
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
              required
            />
          </div>
          <button
            type="submit"
            disabled={enrolling}
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 py-2.5 text-sm font-bold text-white hover:bg-blue-700 disabled:opacity-60 cursor-pointer"
          >
            {enrolling && <Loader2 className="h-4 w-4 animate-spin" />}
            <span>Enroll Now</span>
          </button>
        </form>
      </Modal>

      {/* Modal: Confirm Unenrollment */}
      <Modal
        open={Boolean(unenrollTarget)}
        onClose={() => setUnenrollTarget(null)}
        title="Confirm Unenrollment"
      >
        <div className="space-y-5">
          <p className="text-sm text-slate-600">
            Are you sure you want to unenroll from{" "}
            <strong className="text-slate-900">{unenrollTarget?.name}</strong>?
          </p>
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={handleConfirmUnenroll}
              disabled={unenrolling}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-rose-200 bg-rose-50 py-2.5 text-sm font-bold text-rose-700 hover:bg-rose-100 disabled:opacity-60 cursor-pointer"
            >
              {unenrolling && <Loader2 className="h-4 w-4 animate-spin" />}
              <span>Confirm</span>
            </button>
            <button
              type="button"
              onClick={() => setUnenrollTarget(null)}
              className="rounded-xl bg-blue-600 py-2.5 text-sm font-bold text-white hover:bg-blue-700 cursor-pointer"
            >
              Cancel
            </button>
          </div>
        </div>
      </Modal>

      {/* Modal: Auto-Enroll via ?join-code=... */}
      <Modal
        open={Boolean(autoEnrollCode)}
        onClose={clearJoinCodeParam}
        title="Join Class"
      >
        <div className="space-y-5">
          <p className="text-sm text-slate-600 leading-relaxed">
            You have been invited to join a class.
            <br />
            Class code:{" "}
            <code className="rounded-md bg-blue-50 border border-blue-100 px-2 py-0.5 font-bold text-blue-800">
              {autoEnrollCode}
            </code>
            <br />
            <br />
            Would you like to enroll?
          </p>
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={handleAutoEnrollConfirm}
              disabled={autoEnrolling}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 py-2.5 text-sm font-bold text-white hover:bg-blue-700 disabled:opacity-60 cursor-pointer"
            >
              {autoEnrolling && <Loader2 className="h-4 w-4 animate-spin" />}
              <span>Enroll Now</span>
            </button>
            <button
              type="button"
              onClick={clearJoinCodeParam}
              className="rounded-xl border border-slate-200 bg-white py-2.5 text-sm font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              No Thanks
            </button>
          </div>
        </div>
      </Modal>

      <Footer />
    </div>
  );
}

export default function StudentPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-slate-50 text-slate-500">
          Loading Student Portal…
        </div>
      }
    >
      <StudentContent />
    </Suspense>
  );
}
