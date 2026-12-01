"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  BookOpen,
  Camera,
  Check,
  Copy,
  Download,
  FileSpreadsheet,
  ImagePlus,
  Loader2,
  Lock,
  Plus,
  Share2,
  Sparkles,
  Trash2,
  Upload,
  UserPlus,
  ClipboardList,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Modal } from "@/components/Modal";
import { CameraCapture } from "@/components/CameraCapture";
import { SubjectCard } from "@/components/SubjectCard";
import { useToast } from "@/components/ToastContext";
import {
  AttendanceAnalysisRow,
  AttendanceLogItem,
  AttendanceSummaryRow,
  TeacherSubject,
  TeacherUser,
  analyzeAttendance,
  confirmAttendance,
  createTeacherSubject,
  downloadTeacherAttendanceExcel,
  getShareSubjectInfo,
  getTeacherAttendanceRecords,
  getTeacherSubjects,
  teacherLogin,
  teacherRegister,
} from "@/lib/api";

type TeacherTab = "take_attendance" | "manage_subjects" | "attendance_record";

interface LocalPhoto {
  file: File;
  previewUrl: string;
}

export default function TeacherPage() {
  const { showToast } = useToast();

  const [teacher, setTeacher] = useState<TeacherUser | null>(null);
  const [authMode, setAuthMode] = useState<"login" | "register">("login");

  // Auth form states
  const [loginUsername, setLoginUsername] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [regName, setRegName] = useState("");
  const [regUsername, setRegUsername] = useState("");
  const [regPassword, setRegPassword] = useState("");
  const [authError, setAuthError] = useState<string | null>(null);
  const [authLoading, setAuthLoading] = useState(false);

  // Dashboard states
  const [activeTab, setActiveTab] = useState<TeacherTab>("take_attendance");
  const [subjects, setSubjects] = useState<TeacherSubject[]>([]);
  const [subjectsLoading, setSubjectsLoading] = useState(false);

  // Take Attendance states
  const [selectedSubjectId, setSelectedSubjectId] = useState<number | "">("");
  const [photos, setPhotos] = useState<LocalPhoto[]>([]);
  const [addPhotoModalOpen, setAddPhotoModalOpen] = useState(false);
  const [photoTab, setPhotoTab] = useState<"camera" | "upload">("camera");
  const [analyzing, setAnalyzing] = useState(false);
  const [analysisModalOpen, setAnalysisModalOpen] = useState(false);
  const [analysisResults, setAnalysisResults] = useState<AttendanceAnalysisRow[]>(
    []
  );
  const [pendingLogs, setPendingLogs] = useState<AttendanceLogItem[]>([]);
  const [savingAttendance, setSavingAttendance] = useState(false);

  // Manage Subjects states
  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [newSubCode, setNewSubCode] = useState("");
  const [newSubName, setNewSubName] = useState("");
  const [newSubSection, setNewSubSection] = useState("");
  const [creatingSubject, setCreatingSubject] = useState(false);

  // Share Subject states
  const [shareModalOpen, setShareModalOpen] = useState(false);
  const [shareData, setShareData] = useState<{
    subject_name: string;
    subject_code: string;
    join_url: string;
    qr_code_base64: string;
  } | null>(null);
  const [copiedKey, setCopiedKey] = useState<"url" | "code" | null>(null);

  // Attendance Records states
  const [recordsSummary, setRecordsSummary] = useState<AttendanceSummaryRow[]>(
    []
  );
  const [recordsLoading, setRecordsLoading] = useState(false);
  const [exportSubjectId, setExportSubjectId] = useState<number | "">("");
  const [exporting, setExporting] = useState(false);

  useEffect(() => {
    try {
      const saved = sessionStorage.getItem("visualattend_teacher");
      if (saved) {
        setTeacher(JSON.parse(saved));
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const loadSubjects = useCallback(async (teacherId: number) => {
    setSubjectsLoading(true);
    try {
      const res = await getTeacherSubjects(teacherId);
      setSubjects(res.subjects || []);
      if (res.subjects?.length > 0) {
        setSelectedSubjectId((prev) =>
          prev === "" ? res.subjects[0].subject_id : prev
        );
        setExportSubjectId((prev) =>
          prev === "" ? res.subjects[0].subject_id : prev
        );
      }
    } catch (err) {
      showToast(
        err instanceof Error ? err.message : "Failed to load subjects.",
        "error"
      );
    } finally {
      setSubjectsLoading(false);
    }
  }, [showToast]);

  const loadRecords = useCallback(async (teacherId: number) => {
    setRecordsLoading(true);
    try {
      const res = await getTeacherAttendanceRecords(teacherId);
      setRecordsSummary(res.summary || []);
    } catch (err) {
      showToast(
        err instanceof Error ? err.message : "Failed to load records.",
        "error"
      );
    } finally {
      setRecordsLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    if (teacher) {
      loadSubjects(teacher.id);
    }
  }, [teacher, loadSubjects]);

  useEffect(() => {
    if (teacher && activeTab === "attendance_record") {
      loadRecords(teacher.id);
    }
  }, [teacher, activeTab, loadRecords]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setAuthLoading(true);
    try {
      const res = await teacherLogin(loginUsername, loginPassword);
      setTeacher(res.teacher);
      sessionStorage.setItem(
        "visualattend_teacher",
        JSON.stringify(res.teacher)
      );
      showToast(res.message || "Welcome back!");
    } catch (err) {
      setAuthError(
        err instanceof Error
          ? err.message
          : "Incorrect username or password. Please try again."
      );
    } finally {
      setAuthLoading(false);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setAuthLoading(true);
    try {
      const res = await teacherRegister(regName, regUsername, regPassword);
      showToast(res.message || "Successfully created!");
      setRegName("");
      setRegUsername("");
      setRegPassword("");
      setAuthMode("login");
    } catch (err) {
      setAuthError(
        err instanceof Error
          ? err.message
          : "Registration failed. Username may already be taken."
      );
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem("visualattend_teacher");
    setTeacher(null);
    setSubjects([]);
    setRecordsSummary([]);
    photos.forEach((p) => URL.revokeObjectURL(p.previewUrl));
    setPhotos([]);
  };

  const addFiles = (newFiles: File[]) => {
    const mapped = newFiles.map((file) => ({
      file,
      previewUrl: URL.createObjectURL(file),
    }));
    setPhotos((prev) => [...prev, ...mapped]);
  };

  const handleClearPhotos = () => {
    photos.forEach((p) => URL.revokeObjectURL(p.previewUrl));
    setPhotos([]);
  };

  const handleRemovePhoto = (index: number) => {
    setPhotos((prev) => {
      const target = prev[index];
      if (target) URL.revokeObjectURL(target.previewUrl);
      return prev.filter((_, i) => i !== index);
    });
  };

  const handleRunAnalyzer = async () => {
    if (!teacher || selectedSubjectId === "" || photos.length === 0) return;
    setAnalyzing(true);
    try {
      const res = await analyzeAttendance(
        teacher.id,
        Number(selectedSubjectId),
        photos.map((p) => p.file)
      );
      if (!res.has_enrolled_students) {
        showToast(res.message || "No students enrolled in this course.", "info");
        return;
      }
      setAnalysisResults(res.results);
      setPendingLogs(res.attendance_to_log);
      setAnalysisModalOpen(true);
    } catch (err) {
      showToast(
        err instanceof Error ? err.message : "Face processing failed.",
        "error"
      );
    } finally {
      setAnalyzing(false);
    }
  };

  const handleConfirmAttendance = async () => {
    setSavingAttendance(true);
    try {
      const res = await confirmAttendance(pendingLogs);
      showToast(res.message || "Attendance saved successfully!");
      setAnalysisModalOpen(false);
      handleClearPhotos();
      if (teacher) loadSubjects(teacher.id);
    } catch (err) {
      showToast(
        err instanceof Error ? err.message : "Failed to save attendance.",
        "error"
      );
    } finally {
      setSavingAttendance(false);
    }
  };

  const handleCreateSubject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!teacher) return;
    setCreatingSubject(true);
    try {
      await createTeacherSubject(teacher.id, {
        subject_code: newSubCode,
        name: newSubName,
        section: newSubSection,
      });
      showToast("Subject created successfully!");
      setNewSubCode("");
      setNewSubName("");
      setNewSubSection("");
      setCreateModalOpen(false);
      await loadSubjects(teacher.id);
    } catch (err) {
      showToast(
        err instanceof Error ? err.message : "Failed to create subject.",
        "error"
      );
    } finally {
      setCreatingSubject(false);
    }
  };

  const handleOpenShare = async (subjectCode: string) => {
    try {
      const info = await getShareSubjectInfo(subjectCode);
      setShareData(info);
      setShareModalOpen(true);
    } catch (err) {
      showToast(
        err instanceof Error ? err.message : "Unable to load share link.",
        "error"
      );
    }
  };

  const handleCopy = async (text: string, key: "url" | "code") => {
    await navigator.clipboard.writeText(text);
    setCopiedKey(key);
    showToast("Copied to clipboard!");
    setTimeout(() => setCopiedKey(null), 1500);
  };

  const handleDownloadExcel = async () => {
    if (!teacher || exportSubjectId === "") return;
    setExporting(true);
    try {
      await downloadTeacherAttendanceExcel(teacher.id, Number(exportSubjectId));
      showToast("Excel workbook downloaded!");
    } catch (err) {
      showToast(
        err instanceof Error ? err.message : "Failed to download Excel.",
        "error"
      );
    } finally {
      setExporting(false);
    }
  };

  // Unauthenticated Login / Register view
  if (!teacher) {
    return (
      <div className="min-h-screen flex flex-col bg-slate-50">
        <Navbar hideActions />

        <main className="flex-1 mx-auto w-full max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
          <Link
            href="/choose"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back</span>
          </Link>

          {authMode === "login" ? (
            <div className="mt-8 grid items-center gap-10 lg:grid-cols-2">
              <div className="hidden lg:flex items-center justify-center rounded-3xl bg-gradient-to-br from-blue-50 to-indigo-100/60 p-8 border border-blue-100">
                <Image
                  src="/images/login_image.png"
                  alt="Teacher login illustration"
                  width={420}
                  height={420}
                  className="h-auto w-full max-w-sm object-contain"
                />
              </div>

              <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
                <div className="text-center mb-6">
                  <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 border border-blue-100">
                    <Lock className="h-6 w-6" />
                  </div>
                  <h1 className="text-2xl font-extrabold text-slate-900">
                    Teacher Login
                  </h1>
                  <p className="mt-1 text-sm text-slate-500">
                    Sign in to access your teacher portal.
                  </p>
                </div>

                {authError && (
                  <div className="mb-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
                    {authError}
                  </div>
                )}

                <form onSubmit={handleLogin} className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                      Username
                    </label>
                    <input
                      type="text"
                      value={loginUsername}
                      onChange={(e) => setLoginUsername(e.target.value)}
                      placeholder="Enter your username"
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                      Password
                    </label>
                    <input
                      type="password"
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      placeholder="Enter your password"
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3 pt-2">
                    <button
                      type="submit"
                      disabled={authLoading}
                      className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-4 py-2.5 text-sm font-bold text-white shadow-sm hover:from-blue-700 hover:to-indigo-700 disabled:opacity-60 cursor-pointer"
                    >
                      {authLoading && (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      )}
                      <span>Login</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setAuthError(null);
                        setAuthMode("register");
                      }}
                      className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                    >
                      Register
                    </button>
                  </div>
                </form>
              </div>
            </div>
          ) : (
            <div className="mt-8 mx-auto max-w-md rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
              <div className="text-center mb-6">
                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600 border border-indigo-100">
                  <UserPlus className="h-6 w-6" />
                </div>
                <h1 className="text-2xl font-extrabold text-slate-900">
                  Teacher Registration
                </h1>
                <p className="mt-1 text-sm text-slate-500">
                  Create your teacher account.
                </p>
              </div>

              {authError && (
                <div className="mb-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
                  {authError}
                </div>
              )}

              <form onSubmit={handleRegister} className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={regName}
                    onChange={(e) => setRegName(e.target.value)}
                    placeholder="Enter your full name"
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                    Username
                  </label>
                  <input
                    type="text"
                    value={regUsername}
                    onChange={(e) => setRegUsername(e.target.value)}
                    placeholder="Choose a username"
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                    Password
                  </label>
                  <input
                    type="password"
                    value={regPassword}
                    onChange={(e) => setRegPassword(e.target.value)}
                    placeholder="Create a password"
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-3 pt-2">
                  <button
                    type="submit"
                    disabled={authLoading}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-4 py-2.5 text-sm font-bold text-white shadow-sm hover:from-blue-700 hover:to-indigo-700 disabled:opacity-60 cursor-pointer"
                  >
                    {authLoading && (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    )}
                    <span>Register</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setAuthError(null);
                      setAuthMode("login");
                    }}
                    className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                  >
                    Back to Login
                  </button>
                </div>
              </form>
            </div>
          )}
        </main>

        <Footer />
      </div>
    );
  }

  // Authenticated Teacher Dashboard
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar
        userRole="teacher"
        userName={teacher.name}
        onLogout={handleLogout}
      />

      <main className="flex-1 mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-8 space-y-6">
        {/* Hero Banner */}
        <section className="flex flex-col sm:flex-row items-center justify-between gap-6 rounded-3xl bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 p-7 text-white shadow-lg">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-cyan-200">
              <Sparkles className="h-3.5 w-3.5" />
              Teacher Portal
            </span>
            <h1 className="mt-3 text-2xl sm:text-3xl font-extrabold">
              Hello, {teacher.name}
            </h1>
            <p className="mt-1 text-sm text-slate-300 max-w-xl">
              Manage subjects, inspect attendance, and keep your classroom
              workflow running smoothly.
            </p>
          </div>
          <div className="shrink-0 rounded-2xl bg-white/10 p-3 backdrop-blur-xs border border-white/15">
            <Image
              src="/images/teacherIcon.png"
              alt="Teacher Portal"
              width={96}
              height={96}
              className="h-20 w-20 object-contain"
            />
          </div>
        </section>

        {/* Navigation Tabs */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <button
            onClick={() => setActiveTab("take_attendance")}
            className={`inline-flex items-center justify-center gap-2 rounded-2xl px-4 py-3 text-sm font-bold transition-all cursor-pointer ${
              activeTab === "take_attendance"
                ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md shadow-blue-600/20"
                : "bg-white border border-slate-200 text-slate-700 hover:bg-slate-100"
            }`}
          >
            <Camera className="h-4 w-4" />
            <span>Take Attendance</span>
          </button>

          <button
            onClick={() => setActiveTab("manage_subjects")}
            className={`inline-flex items-center justify-center gap-2 rounded-2xl px-4 py-3 text-sm font-bold transition-all cursor-pointer ${
              activeTab === "manage_subjects"
                ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md shadow-blue-600/20"
                : "bg-white border border-slate-200 text-slate-700 hover:bg-slate-100"
            }`}
          >
            <BookOpen className="h-4 w-4" />
            <span>Manage Subjects</span>
          </button>

          <button
            onClick={() => setActiveTab("attendance_record")}
            className={`inline-flex items-center justify-center gap-2 rounded-2xl px-4 py-3 text-sm font-bold transition-all cursor-pointer ${
              activeTab === "attendance_record"
                ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md shadow-blue-600/20"
                : "bg-white border border-slate-200 text-slate-700 hover:bg-slate-100"
            }`}
          >
            <ClipboardList className="h-4 w-4" />
            <span>Attendance Records</span>
          </button>
        </div>

        {/* Tab 1: Take Attendance */}
        {activeTab === "take_attendance" && (
          <section className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs space-y-6">
            <div>
              <h2 className="text-xl font-bold text-slate-900">
                Take Attendance
              </h2>
              <p className="text-sm text-slate-500 mt-0.5">
                Select a subject and add classroom photos to detect present
                students automatically.
              </p>
            </div>

            {subjectsLoading ? (
              <div className="flex items-center gap-2 text-sm text-slate-500 py-8 justify-center">
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Loading subjects…</span>
              </div>
            ) : subjects.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center">
                <p className="text-sm font-medium text-slate-700">
                  You haven&apos;t created any subjects. Please create one to
                  begin!
                </p>
                <button
                  onClick={() => setActiveTab("manage_subjects")}
                  className="mt-4 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 cursor-pointer"
                >
                  <Plus className="h-4 w-4" />
                  <span>Go to Manage Subjects</span>
                </button>
              </div>
            ) : (
              <>
                <div className="grid gap-4 sm:grid-cols-2 items-end">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                      Select Subject
                    </label>
                    <select
                      value={selectedSubjectId}
                      onChange={(e) =>
                        setSelectedSubjectId(Number(e.target.value))
                      }
                      className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                    >
                      {subjects.map((sub) => (
                        <option key={sub.subject_id} value={sub.subject_id}>
                          {sub.name} : {sub.subject_code}
                        </option>
                      ))}
                    </select>
                  </div>

                  <button
                    type="button"
                    onClick={() => setAddPhotoModalOpen(true)}
                    className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-dashed border-blue-300 bg-blue-50/70 px-4 py-2.5 text-sm font-bold text-blue-700 hover:bg-blue-100/80 transition-colors cursor-pointer"
                  >
                    <ImagePlus className="h-4 w-4" />
                    <span>Add photos to analyze</span>
                  </button>
                </div>

                {photos.length > 0 && (
                  <div className="space-y-3 pt-2 border-t border-slate-100">
                    <h3 className="text-sm font-bold text-slate-800">
                      Added Images ({photos.length})
                    </h3>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                      {photos.map((photo, idx) => (
                        <div
                          key={photo.previewUrl}
                          className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-100"
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={photo.previewUrl}
                            alt={`Photo ${idx + 1}`}
                            className="h-36 w-full object-cover"
                          />
                          <div className="flex items-center justify-between bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 border-t border-slate-100">
                            <span>Photo {idx + 1}</span>
                            <button
                              type="button"
                              onClick={() => handleRemovePhoto(idx)}
                              className="text-slate-400 hover:text-rose-600 cursor-pointer"
                              aria-label={`Remove Photo ${idx + 1}`}
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={handleRunAnalyzer}
                    disabled={photos.length === 0 || analyzing}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-3 text-sm font-bold text-white shadow-sm hover:from-blue-700 hover:to-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                  >
                    {analyzing ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>Deep scanning classroom images…</span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="h-4 w-4" />
                        <span>Run face analyzer</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleClearPhotos}
                    disabled={photos.length === 0 || analyzing}
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-5 py-3 text-sm font-bold text-rose-700 hover:bg-rose-100 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" />
                    <span>Clear all images</span>
                  </button>
                </div>
              </>
            )}
          </section>
        )}

        {/* Tab 2: Manage Subjects */}
        {activeTab === "manage_subjects" && (
          <section className="space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-xs">
              <div>
                <h2 className="text-xl font-bold text-slate-900">My Subjects</h2>
                <p className="text-sm text-slate-500">
                  Create subjects and share class join codes or QR codes with
                  students.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setCreateModalOpen(true)}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-2.5 text-sm font-bold text-white shadow-sm hover:from-blue-700 hover:to-indigo-700 cursor-pointer"
              >
                <Plus className="h-4 w-4" />
                <span>Create New Subject</span>
              </button>
            </div>

            {subjects.length > 0 ? (
              <div className="grid gap-5 md:grid-cols-2">
                {subjects.map((subject) => (
                  <SubjectCard
                    key={subject.subject_id}
                    name={subject.name}
                    code={subject.subject_code}
                    section={subject.section}
                    stats={[
                      { label: "Students", value: subject.total_students },
                      { label: "Classes", value: subject.total_classes },
                    ]}
                    footer={
                      <button
                        type="button"
                        onClick={() => handleOpenShare(subject.subject_code)}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-blue-200 bg-blue-50 px-3.5 py-2 text-xs font-bold text-blue-700 hover:bg-blue-100 transition-colors cursor-pointer"
                      >
                        <Share2 className="h-3.5 w-3.5" />
                        <span>Share Class Code</span>
                      </button>
                    }
                  />
                ))}
              </div>
            ) : (
              <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-10 text-center text-slate-500">
                <p className="font-semibold text-slate-700">
                  No subjects found.
                </p>
                <p className="mt-1 text-sm">
                  Click <strong>Create New Subject</strong> to get started.
                </p>
              </div>
            )}
          </section>
        )}

        {/* Tab 3: Attendance Records */}
        {activeTab === "attendance_record" && (
          <section className="space-y-6">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs">
              <h2 className="text-xl font-bold text-slate-900 mb-4">
                Attendance Records
              </h2>

              {recordsLoading ? (
                <div className="flex items-center justify-center gap-2 py-10 text-sm text-slate-500">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Loading attendance records…</span>
                </div>
              ) : recordsSummary.length === 0 ? (
                <div className="rounded-2xl bg-slate-50 border border-slate-200 p-8 text-center">
                  <p className="text-sm font-medium text-slate-600">
                    No records found! Take attendance to see session logs here.
                  </p>
                </div>
              ) : (
                <div className="overflow-x-auto rounded-2xl border border-slate-200">
                  <table className="min-w-full divide-y divide-slate-200 text-sm">
                    <thead className="bg-slate-50 text-left text-xs font-bold uppercase tracking-wider text-slate-500">
                      <tr>
                        <th className="px-4 py-3.5">Time</th>
                        <th className="px-4 py-3.5">Subject</th>
                        <th className="px-4 py-3.5">Code</th>
                        <th className="px-4 py-3.5">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 bg-white">
                      {recordsSummary.map((row) => (
                        <tr
                          key={`${row.session_timestamp}-${row.subject_id}`}
                          className="hover:bg-slate-50/80"
                        >
                          <td className="px-4 py-3 font-medium text-slate-700 whitespace-nowrap">
                            {row.date}
                          </td>
                          <td className="px-4 py-3 font-semibold text-slate-900">
                            {row.subject_name}
                          </td>
                          <td className="px-4 py-3 font-mono text-xs text-slate-600">
                            {row.subject_code}
                          </td>
                          <td className="px-4 py-3 text-slate-700 whitespace-nowrap">
                            {row.attendance_status}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            {/* Excel Export */}
            <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs">
              <div className="flex items-center gap-2.5 mb-3">
                <FileSpreadsheet className="h-5 w-5 text-emerald-600" />
                <h3 className="text-lg font-bold text-slate-900">
                  Select subject to download attendance
                </h3>
              </div>

              {subjects.length === 0 ? (
                <p className="text-sm text-slate-500">
                  Create a subject before downloading an attendance sheet.
                </p>
              ) : (
                <div className="flex flex-col sm:flex-row gap-3">
                  <select
                    value={exportSubjectId}
                    onChange={(e) => setExportSubjectId(Number(e.target.value))}
                    className="flex-1 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  >
                    {subjects.map((sub) => (
                      <option key={sub.subject_id} value={sub.subject_id}>
                        {sub.name} ({sub.subject_code})
                      </option>
                    ))}
                  </select>

                  <button
                    type="button"
                    onClick={handleDownloadExcel}
                    disabled={exporting}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 px-5 py-2.5 text-sm font-bold text-white shadow-sm hover:from-emerald-700 hover:to-teal-700 disabled:opacity-60 cursor-pointer"
                  >
                    {exporting ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <Download className="h-4 w-4" />
                    )}
                    <span>Download Excel</span>
                  </button>
                </div>
              )}
            </div>
          </section>
        )}
      </main>

      {/* Modal: Add Classroom Photos */}
      <Modal
        open={addPhotoModalOpen}
        onClose={() => setAddPhotoModalOpen(false)}
        title="Add Classroom Photos"
        subtitle="Add classroom photos for AI face scanning."
        maxWidthClass="max-w-xl"
      >
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-2 rounded-xl bg-slate-100 p-1">
            <button
              type="button"
              onClick={() => setPhotoTab("camera")}
              className={`inline-flex items-center justify-center gap-2 rounded-lg py-2 text-sm font-semibold transition-all cursor-pointer ${
                photoTab === "camera"
                  ? "bg-white text-blue-700 shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <Camera className="h-4 w-4" />
              <span>Open Camera</span>
            </button>
            <button
              type="button"
              onClick={() => setPhotoTab("upload")}
              className={`inline-flex items-center justify-center gap-2 rounded-lg py-2 text-sm font-semibold transition-all cursor-pointer ${
                photoTab === "upload"
                  ? "bg-white text-blue-700 shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <Upload className="h-4 w-4" />
              <span>Upload Photo</span>
            </button>
          </div>

          {photoTab === "camera" ? (
            <CameraCapture
              captureLabel="Capture Classroom Photo"
              onCapture={(file) => {
                addFiles([file]);
                showToast("Photo captured!");
              }}
            />
          ) : (
            <label className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 p-10 text-center hover:border-blue-400 hover:bg-blue-50/40 transition-colors cursor-pointer">
              <Upload className="h-9 w-9 text-blue-600 mb-3" />
              <span className="text-sm font-bold text-slate-800">
                Choose image files (JPG, PNG, JPEG)
              </span>
              <span className="mt-1 text-xs text-slate-500">
                You can select multiple classroom photos at once
              </span>
              <input
                type="file"
                accept="image/png,image/jpeg,image/jpg"
                multiple
                onChange={(e) => {
                  const files = Array.from(e.target.files || []);
                  if (files.length > 0) {
                    addFiles(files);
                    showToast(`${files.length} photo(s) uploaded!`);
                  }
                  e.target.value = "";
                }}
                className="hidden"
              />
            </label>
          )}

          <button
            type="button"
            onClick={() => setAddPhotoModalOpen(false)}
            className="w-full rounded-xl border border-slate-200 bg-white py-2.5 text-sm font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            Done ({photos.length} photo{photos.length === 1 ? "" : "s"} added)
          </button>
        </div>
      </Modal>

      {/* Modal: Attendance Result */}
      <Modal
        open={analysisModalOpen}
        onClose={() => setAnalysisModalOpen(false)}
        title="Attendance Result"
        subtitle="Please review attendance before confirming."
        maxWidthClass="max-w-2xl"
      >
        <div className="space-y-4">
          <div className="overflow-x-auto rounded-2xl border border-slate-200">
            <table className="min-w-full divide-y divide-slate-200 text-sm">
              <thead className="bg-slate-50 text-left text-xs font-bold uppercase tracking-wider text-slate-500">
                <tr>
                  <th className="px-4 py-3">Name</th>
                  <th className="px-4 py-3">ID</th>
                  <th className="px-4 py-3">Source</th>
                  <th className="px-4 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white">
                {analysisResults.map((row) => (
                  <tr key={row.ID}>
                    <td className="px-4 py-2.5 font-semibold text-slate-900">
                      {row.Name}
                    </td>
                    <td className="px-4 py-2.5 font-mono text-xs text-slate-600">
                      {row.ID}
                    </td>
                    <td className="px-4 py-2.5 text-slate-600">{row.Source}</td>
                    <td className="px-4 py-2.5">
                      <span
                        className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-bold ${
                          row.is_present
                            ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                            : "bg-rose-50 text-rose-700 border border-rose-200"
                        }`}
                      >
                        {row.Status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setAnalysisModalOpen(false)}
              className="rounded-xl border border-slate-200 bg-white py-2.5 text-sm font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              Discard
            </button>
            <button
              type="button"
              onClick={handleConfirmAttendance}
              disabled={savingAttendance}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 py-2.5 text-sm font-bold text-white hover:from-blue-700 hover:to-indigo-700 disabled:opacity-60 cursor-pointer"
            >
              {savingAttendance && <Loader2 className="h-4 w-4 animate-spin" />}
              <span>Confirm &amp; Save</span>
            </button>
          </div>
        </div>
      </Modal>

      {/* Modal: Create Subject */}
      <Modal
        open={createModalOpen}
        onClose={() => setCreateModalOpen(false)}
        title="Create New Subject"
        subtitle="Fill in the details for your new subject."
      >
        <form onSubmit={handleCreateSubject} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">
              Subject Code
            </label>
            <input
              type="text"
              value={newSubCode}
              onChange={(e) => setNewSubCode(e.target.value)}
              placeholder="e.g. CS101"
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">
              Subject Name
            </label>
            <input
              type="text"
              value={newSubName}
              onChange={(e) => setNewSubName(e.target.value)}
              placeholder="e.g. Computer Science"
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">
              Section
            </label>
            <input
              type="text"
              value={newSubSection}
              onChange={(e) => setNewSubSection(e.target.value)}
              placeholder="e.g. A"
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              required
            />
          </div>

          <button
            type="submit"
            disabled={creatingSubject}
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 py-2.5 text-sm font-bold text-white hover:from-blue-700 hover:to-indigo-700 disabled:opacity-60 cursor-pointer"
          >
            {creatingSubject && <Loader2 className="h-4 w-4 animate-spin" />}
            <span>Create Subject</span>
          </button>
        </form>
      </Modal>

      {/* Modal: Share Class Link */}
      <Modal
        open={shareModalOpen}
        onClose={() => setShareModalOpen(false)}
        title="Share Class Link"
        subtitle={
          shareData
            ? `Share link or QR code for ${shareData.subject_name}.`
            : undefined
        }
        maxWidthClass="max-w-xl"
      >
        {shareData && (
          <div className="grid gap-6 sm:grid-cols-2 items-center">
            <div className="space-y-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                  Copy Link
                </p>
                <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 p-2.5">
                  <code className="flex-1 truncate text-xs text-slate-700">
                    {shareData.join_url}
                  </code>
                  <button
                    type="button"
                    onClick={() => handleCopy(shareData.join_url, "url")}
                    className="rounded-lg bg-white p-1.5 text-slate-600 border border-slate-200 hover:text-blue-600 cursor-pointer"
                    aria-label="Copy join link"
                  >
                    {copiedKey === "url" ? (
                      <Check className="h-4 w-4 text-emerald-600" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                  Class Code
                </p>
                <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 p-2.5">
                  <code className="flex-1 text-sm font-bold text-slate-900">
                    {shareData.subject_code}
                  </code>
                  <button
                    type="button"
                    onClick={() => handleCopy(shareData.subject_code, "code")}
                    className="rounded-lg bg-white p-1.5 text-slate-600 border border-slate-200 hover:text-blue-600 cursor-pointer"
                    aria-label="Copy class code"
                  >
                    {copiedKey === "code" ? (
                      <Check className="h-4 w-4 text-emerald-600" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>

              <p className="rounded-xl bg-blue-50 border border-blue-100 p-3 text-xs text-blue-800">
                Share this link or code with your students to let them join.
              </p>
            </div>

            <div className="flex flex-col items-center justify-center rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                Scan to Join
              </p>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={shareData.qr_code_base64}
                alt="Class QR Code"
                className="h-44 w-44 rounded-xl bg-white p-2 border border-slate-200"
              />
            </div>
          </div>
        )}
      </Modal>

      <Footer />
    </div>
  );
}
