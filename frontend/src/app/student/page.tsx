"use client";

import React, { Suspense, useCallback, useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  Camera,
  Loader2,
  Plus,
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

  // Unauthenticated Face Scan Login View
  if (!student) {
    return (
      <div className="min-h-screen flex flex-col bg-slate-50">
        <Navbar hideActions />

        <main className="flex-1 mx-auto w-full max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
          <Link
            href="/choose"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back</span>
          </Link>

          <div className="mt-6 text-center">
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 border border-blue-100">
              <Camera className="h-6 w-6" />
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Student Face Scan Login
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              Position your face clearly in the camera frame to log in.
            </p>
          </div>

          <div className="mt-8 rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm space-y-5">
            <CameraCapture
              captureLabel={scanning ? "Scanning face…" : "Scan Face to Login"}
              disabled={scanning}
              onCapture={handleFaceCapture}
            />

            {scanning && (
              <div className="flex items-center justify-center gap-2 rounded-xl bg-blue-50 border border-blue-100 py-3 text-sm font-semibold text-blue-700">
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Scanning face…</span>
              </div>
            )}

            {scanMessage && (
              <div
                className={`rounded-xl px-4 py-3 text-sm font-medium border ${
                  scanMessage.type === "warning"
                    ? "bg-amber-50 border-amber-200 text-amber-800"
                    : scanMessage.type === "error"
                    ? "bg-rose-50 border-rose-200 text-rose-700"
                    : "bg-sky-50 border-sky-200 text-sky-800"
                }`}
              >
                {scanMessage.text}
              </div>
            )}

            {showRegistration && (
              <form
                onSubmit={handleRegisterStudent}
                className="rounded-2xl border border-blue-200 bg-blue-50/40 p-6 space-y-4"
              >
                <div className="text-center">
                  <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
                    <UserPlus className="h-5 w-5" />
                  </div>
                  <h2 className="text-lg font-bold text-slate-900">
                    New Student Registration
                  </h2>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Enter your name to register your face.
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    placeholder="Enter your full name"
                    className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                    required
                  />
                </div>

                <button
                  type="submit"
                  disabled={registering}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 py-2.5 text-sm font-bold text-white shadow-sm hover:from-blue-700 hover:to-indigo-700 disabled:opacity-60 cursor-pointer"
                >
                  {registering && <Loader2 className="h-4 w-4 animate-spin" />}
                  <span>Create Account</span>
                </button>
              </form>
            )}
          </div>
        </main>

        <Footer />
      </div>
    );
  }

  // Authenticated Student Dashboard
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar
        userRole="student"
        userName={student.name}
        onLogout={handleLogout}
      />

      <main className="flex-1 mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-8 space-y-6">
        {/* Student Hero */}
        <section className="flex flex-col sm:flex-row items-center justify-between gap-6 rounded-3xl bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 p-7 text-white shadow-lg">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-cyan-200">
              <Sparkles className="h-3.5 w-3.5" />
              Student Portal
            </span>
            <h1 className="mt-3 text-2xl sm:text-3xl font-extrabold">
              Hello, {student.name}
            </h1>
            <p className="mt-1 text-sm text-slate-300 max-w-xl">
              Your enrolled subjects and live attendance progress are ready to
              review.
            </p>
          </div>
          <div className="shrink-0 rounded-2xl bg-white/10 p-3 backdrop-blur-xs border border-white/15">
            <Image
              src="/images/student_dashboard.png"
              alt="Student Dashboard"
              width={96}
              height={96}
              className="h-20 w-20 object-contain"
            />
          </div>
        </section>

        {/* Header Row */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-xs">
          <div>
            <h2 className="text-xl font-bold text-slate-900">My Subjects</h2>
            <p className="text-sm text-slate-500">
              Track your attendance across all enrolled courses.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setEnrollModalOpen(true)}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-2.5 text-sm font-bold text-white shadow-sm hover:from-blue-700 hover:to-indigo-700 cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            <span>Enroll in Class</span>
          </button>
        </div>

        {/* Subjects Grid or Empty State */}
        {loadingSubjects ? (
          <div className="flex items-center justify-center gap-2 py-12 text-sm text-slate-500">
            <Loader2 className="h-5 w-5 animate-spin" />
            <span>Loading subjects…</span>
          </div>
        ) : subjects.length === 0 ? (
          <div className="rounded-3xl border border-slate-200 bg-white p-10 text-center shadow-xs">
            <Image
              src="/images/not_found_img.png"
              alt="No enrolled subjects"
              width={240}
              height={240}
              className="mx-auto h-48 w-auto object-contain"
            />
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
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              required
            />
          </div>
          <button
            type="submit"
            disabled={enrolling}
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 py-2.5 text-sm font-bold text-white hover:from-blue-700 hover:to-indigo-700 disabled:opacity-60 cursor-pointer"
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
              className="rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 py-2.5 text-sm font-bold text-white hover:from-blue-700 hover:to-indigo-700 cursor-pointer"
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
            <code className="rounded-md bg-slate-100 px-2 py-0.5 font-bold text-slate-900">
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
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 py-2.5 text-sm font-bold text-white hover:from-blue-700 hover:to-indigo-700 disabled:opacity-60 cursor-pointer"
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
