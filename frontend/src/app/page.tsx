"use client";

import React, { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  Calendar,
  Camera,
  Check,
  CheckCircle2,
  Cloud,
  Cpu,
  Database,
  FileSpreadsheet,
  GraduationCap,
  Menu,
  QrCode,
  ScanFace,
  ShieldCheck,
  Sparkles,
  UserCheck,
  Users,
  X,
  Zap,
} from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { ThemeDropdown } from "@/components/ThemeDropdown";

const STEPS = [
  {
    num: "01",
    title: "Create Subject & Share Join Code",
    desc: "Teachers create a class in seconds and share a unique subject code or scannable QR code with students.",
    icon: QrCode,
    highlights: ["Unique Subject Code", "Instant QR Generation", "One-Click Join Link"],
  },
  {
    num: "02",
    title: "Students Enroll with Face Scan",
    desc: "Students verify live face movement via webcam, register once, and enroll in classes.",
    icon: ScanFace,
    highlights: ["Live Movement Check", "128D Facial Embedding", "No Passwords Needed"],
  },
  {
    num: "03",
    title: "Capture or Upload Classroom Photos",
    desc: "Teachers take live classroom photos or upload multiple images at once for instant multi-face AI scanning.",
    icon: Camera,
    highlights: ["Multi-Photo Batching", "Multi-Face Detection", "Manual Edit & Approval"],
  },
  {
    num: "04",
    title: "Review Calendar & Export Excel",
    desc: "Inspect monthly calendar records by clicking any date and download formatted Excel attendance sheets.",
    icon: Calendar,
    highlights: ["Interactive Calendar", "Per-Student Status", ".xlsx Sheet Export"],
  },
];

const CAPABILITIES = [
  {
    icon: ScanFace,
    title: "Biometric Face Login",
    subtitle: "Liveness-verified student access",
  },
  {
    icon: Camera,
    title: "Batch Photo Scanner",
    subtitle: "Analyze entire classrooms at once",
  },
  {
    icon: QrCode,
    title: "QR Class Enrollment",
    subtitle: "Scan or enter code to join",
  },
  {
    icon: Calendar,
    title: "Monthly Calendar View",
    subtitle: "Click any day for student logs",
  },
  {
    icon: ShieldCheck,
    title: "Teacher Approval Edit",
    subtitle: "Override Present/Absent anytime",
  },
  {
    icon: FileSpreadsheet,
    title: "Excel Matrix Export",
    subtitle: "Download clean .xlsx reports",
  },
];

function HomeContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const joinCode = searchParams.get("join-code");

  const [activeStep, setActiveStep] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (joinCode) {
      router.replace(`/student?join-code=${encodeURIComponent(joinCode)}`);
    }
  }, [joinCode, router]);

  const ActiveStepIcon = STEPS[activeStep].icon;

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* ===================== NAVBAR ===================== */}
      <header className="sticky top-0 z-40 w-full border-b border-blue-100/80 bg-white/85 backdrop-blur-xl shadow-xs">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
          <Link href="/" className="focus:outline-none">
            <BrandLogo />
          </Link>

          <nav className="hidden md:flex items-center gap-7 text-sm font-semibold text-slate-600">
            <a
              href="#features"
              className="nav-link-animated hover:text-blue-600 transition-colors"
            >
              Features
            </a>
            <a
              href="#how-it-works"
              className="nav-link-animated hover:text-blue-600 transition-colors"
            >
              How it Works
            </a>
            <a
              href="#modules"
              className="nav-link-animated hover:text-blue-600 transition-colors"
            >
              Capabilities
            </a>
            <a
              href="#roles"
              className="nav-link-animated hover:text-blue-600 transition-colors"
            >
              Roles
            </a>
          </nav>

          <div className="flex items-center gap-2.5">
            <div className="hidden sm:block">
              <ThemeDropdown />
            </div>
            <Link
              href="/choose"
              className="btn-modern hidden md:inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-blue-600 to-blue-700 px-4 py-2 text-sm font-bold text-white shadow-sm shadow-blue-600/25"
            >
              <span>Get Started</span>
              <ArrowRight className="h-4 w-4" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((p) => !p)}
              className="md:hidden inline-flex items-center justify-center rounded-xl border border-blue-200 bg-blue-50 p-2 text-blue-700 hover:bg-blue-100 transition-colors cursor-pointer"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        {/* Overlay Animated Hamburger Drawer */}
        <div
          className={`md:hidden absolute left-0 right-0 top-full z-50 border-t border-blue-100 bg-white/95 backdrop-blur-xl px-4 py-3 space-y-1.5 shadow-xl transition-all duration-200 ease-out origin-top ${
            mobileMenuOpen
              ? "opacity-100 translate-y-0 scale-y-100 pointer-events-auto"
              : "opacity-0 -translate-y-2 scale-y-95 pointer-events-none"
          }`}
        >
          <a
            href="#features"
            onClick={() => setMobileMenuOpen(false)}
            className="block rounded-xl px-3.5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-blue-50"
          >
            Features
          </a>
          <a
            href="#how-it-works"
            onClick={() => setMobileMenuOpen(false)}
            className="block rounded-xl px-3.5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-blue-50"
          >
            How it Works
          </a>
          <a
            href="#modules"
            onClick={() => setMobileMenuOpen(false)}
            className="block rounded-xl px-3.5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-blue-50"
          >
            Capabilities
          </a>
          <a
            href="#roles"
            onClick={() => setMobileMenuOpen(false)}
            className="block rounded-xl px-3.5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-blue-50"
          >
            Roles
          </a>
          <Link
            href="/choose"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center justify-center gap-1.5 rounded-xl bg-blue-600 px-3.5 py-2.5 text-sm font-bold text-white"
          >
            <span>Get Started</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
          <div className="pt-2 border-t border-blue-100">
            <ThemeDropdown fullWidth />
          </div>
        </div>
      </header>

      {/* ===================== HERO ===================== */}
      <section className="relative overflow-hidden bg-gradient-to-b from-blue-50/90 via-white to-slate-50 border-b border-blue-100 bg-grid-blue">
        {/* Ambient drifting blue aura blobs */}
        <div className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-blue-400/20 blur-3xl animate-blob" />
        <div className="pointer-events-none absolute -bottom-24 right-0 h-96 w-96 rounded-full bg-sky-400/20 blur-3xl animate-blob-delayed" />

        <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div className="space-y-6 text-center lg:text-left">
              <div className="animate-fade-in-up inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/90 backdrop-blur-sm px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-blue-700 shadow-xs">
                <Sparkles className="h-3.5 w-3.5 text-blue-600" />
                <span>AI-Powered Attendance</span>
              </div>

              <h1 className="animate-fade-in-up animate-delay-1 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-[3.25rem] leading-[1.12]">
                Attendance,
                <br />
                Reimagined with{" "}
                <span className="bg-gradient-to-r from-blue-700 via-blue-600 to-sky-500 bg-clip-text text-transparent">
                  AI &amp; Face Recognition
                </span>
              </h1>

              <p className="animate-fade-in-up animate-delay-2 mx-auto max-w-xl text-sm sm:text-lg text-slate-600 lg:mx-0 leading-relaxed">
                VisualAttend is a fast, modern classroom attendance system built
                for schools and colleges. Teachers scan classroom photos in
                seconds — AI handles the rest instantly.
              </p>

              <div className="animate-fade-in-up animate-delay-3 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-1">
                <Link
                  href="/choose"
                  className="btn-modern inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-3.5 text-sm sm:text-base font-bold text-white shadow-md shadow-blue-600/25"
                >
                  <span>Start Managing Attendance Now</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href="#how-it-works"
                  className="btn-modern inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl border border-blue-200 bg-white/90 backdrop-blur-sm px-6 py-3.5 text-sm sm:text-base font-bold text-blue-700 hover:bg-blue-50"
                >
                  <span>See How It Works</span>
                </a>
              </div>

              <div className="animate-fade-in-up animate-delay-3 flex flex-wrap items-center justify-center lg:justify-start gap-x-5 gap-y-2 pt-2 text-xs font-semibold text-slate-600">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-blue-600" />
                  Multi-face recognition
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-blue-600" />
                  Live liveness check
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-blue-600" />
                  Calendar &amp; Excel export
                </span>
              </div>
            </div>

            {/* Animated AI Vision Engine Card */}
            <div className="relative flex items-center justify-center animate-fade-in-up animate-delay-2">
              <div className="relative w-full max-w-lg rounded-3xl border border-blue-200/90 bg-white/90 backdrop-blur-xl p-5 sm:p-6 shadow-2xl shadow-blue-900/10 animate-float-slow overflow-hidden">
                {/* Animated scanning laser sweep */}
                <div className="pointer-events-none absolute left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-blue-500 to-transparent shadow-[0_0_12px_2px_rgba(37,99,235,0.45)] animate-scan-line z-10" />

                <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                  <div className="flex items-center gap-3">
                    <div className="relative flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-blue-700 text-white shadow-md shadow-blue-600/25">
                      <span className="absolute inset-0 rounded-xl border-2 border-blue-400 animate-pulse-ring" />
                      <ScanFace className="h-5 w-5 relative z-10" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-900">
                        AI Vision Engine
                      </p>
                      <p className="text-[11px] text-slate-500">
                        128D Facial Embedding Pipeline
                      </p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-1 text-[11px] font-bold text-emerald-700">
                    <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                    Live
                  </span>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-3">
                  <div className="group rounded-2xl border border-blue-100 bg-blue-50/60 p-4 hover:bg-blue-600 hover:border-blue-600 transition-all duration-300 cursor-default">
                    <Camera className="h-6 w-6 text-blue-600 group-hover:text-white group-hover:scale-110 transition-all mb-2" />
                    <p className="text-sm font-bold text-slate-900 group-hover:text-white transition-colors">
                      Classroom Scan
                    </p>
                    <p className="text-xs text-slate-600 group-hover:text-blue-100 mt-0.5 transition-colors">
                      Batch multi-face detection
                    </p>
                  </div>

                  <div className="group rounded-2xl border border-blue-100 bg-blue-50/60 p-4 hover:bg-blue-600 hover:border-blue-600 transition-all duration-300 cursor-default">
                    <Users className="h-6 w-6 text-blue-700 group-hover:text-white group-hover:scale-110 transition-all mb-2" />
                    <p className="text-sm font-bold text-slate-900 group-hover:text-white transition-colors">
                      Roster Sync
                    </p>
                    <p className="text-xs text-slate-600 group-hover:text-blue-100 mt-0.5 transition-colors">
                      Instant Present / Absent
                    </p>
                  </div>

                  <div className="group rounded-2xl border border-blue-100 bg-blue-50/60 p-4 hover:bg-blue-600 hover:border-blue-600 transition-all duration-300 cursor-default">
                    <Calendar className="h-6 w-6 text-blue-800 group-hover:text-white group-hover:scale-110 transition-all mb-2" />
                    <p className="text-sm font-bold text-slate-900 group-hover:text-white transition-colors">
                      Calendar Logs
                    </p>
                    <p className="text-xs text-slate-600 group-hover:text-blue-100 mt-0.5 transition-colors">
                      Click dates for student lists
                    </p>
                  </div>

                  <div className="group rounded-2xl border border-blue-100 bg-blue-50/60 p-4 hover:bg-blue-600 hover:border-blue-600 transition-all duration-300 cursor-default">
                    <FileSpreadsheet className="h-6 w-6 text-blue-600 group-hover:text-white group-hover:scale-110 transition-all mb-2" />
                    <p className="text-sm font-bold text-slate-900 group-hover:text-white transition-colors">
                      Excel Export
                    </p>
                    <p className="text-xs text-slate-600 group-hover:text-blue-100 mt-0.5 transition-colors">
                      Subject-wise .xlsx sheets
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================== TECH STACK ===================== */}
      <div className="border-b border-blue-100 bg-white py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-center text-xs font-bold uppercase tracking-widest text-slate-400 mb-6">
            Built with modern, production-ready technologies
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3 sm:gap-4">
            {[
              { icon: <Zap className="h-4 w-4" />, name: "Next.js" },
              { icon: <Cpu className="h-4 w-4" />, name: "FastAPI" },
              { icon: <ScanFace className="h-4 w-4" />, name: "dlib & SVM" },
              { icon: <BarChart3 className="h-4 w-4" />, name: "NumPy" },
              { icon: <Database className="h-4 w-4" />, name: "Supabase" },
              { icon: <FileSpreadsheet className="h-4 w-4" />, name: "XlsxWriter" },
            ].map((tech) => (
              <div
                key={tech.name}
                className="aesthetic-card flex items-center justify-center gap-2 rounded-xl border border-blue-100 bg-blue-50/40 px-3 py-2.5 text-xs font-bold text-blue-900"
              >
                <span className="text-blue-600">{tech.icon}</span>
                <span>{tech.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ===================== FEATURES ===================== */}
      <section className="py-14 sm:py-20 bg-slate-50" id="features">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
            <span className="inline-flex items-center rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-blue-700">
              Features
            </span>
            <h2 className="mt-3 text-2xl sm:text-3xl font-extrabold text-slate-900">
              Everything you need for smart attendance
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600">
              Designed for speed and accuracy, VisualAttend automates every step
              from classroom capture to spreadsheet export.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: <Camera className="h-6 w-6" />,
                title: "Multi-Face Recognition",
                desc: "Detect and recognize multiple students from one or more classroom photos using 128D facial embeddings and SVM classification.",
              },
              {
                icon: <ScanFace className="h-6 w-6" />,
                title: "Live Liveness Student Login",
                desc: "Students verify live face movement via webcam before logging in — preventing static photo spoofing.",
              },
              {
                icon: <QrCode className="h-6 w-6" />,
                title: "QR & Code Enrollment",
                desc: "Generate shareable join links and QR codes for every subject so students enroll in one click.",
              },
              {
                icon: <Calendar className="h-6 w-6" />,
                title: "Interactive Calendar Records",
                desc: "Browse attendance by month, hover for session summaries, and click any day to inspect per-student attendance.",
              },
              {
                icon: <FileSpreadsheet className="h-6 w-6" />,
                title: "Subject Excel Export",
                desc: "Download formatted .xlsx workbooks with enrolled rosters, session timestamps, and Present/Absent status cells.",
              },
              {
                icon: <Cloud className="h-6 w-6" />,
                title: "Cloud-Synced & Editable",
                desc: "Powered by Supabase with manual teacher approval controls to edit Present/Absent status before saving.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="group aesthetic-card rounded-2xl border border-blue-100 bg-white p-6"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600 border border-blue-100 transition-all duration-300 group-hover:scale-110 group-hover:rotate-3 group-hover:bg-blue-600 group-hover:text-white group-hover:shadow-md group-hover:shadow-blue-600/25">
                  {item.icon}
                </div>
                <h3 className="mt-4 text-lg font-bold text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===================== HOW IT WORKS ===================== */}
      <section
        className="py-14 sm:py-20 bg-white border-y border-blue-100"
        id="how-it-works"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
            <span className="inline-flex items-center rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-blue-700">
              Workflow
            </span>
            <h2 className="mt-3 text-2xl sm:text-3xl font-extrabold text-slate-900">
              How VisualAttend Works
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600">
              Four simple steps from class setup to automated attendance
              reports.
            </p>
          </div>

          <div className="grid items-center gap-8 lg:grid-cols-2">
            <div className="space-y-3">
              {STEPS.map((step, idx) => (
                <button
                  key={step.num}
                  type="button"
                  onClick={() => setActiveStep(idx)}
                  className={`w-full text-left flex items-start gap-4 rounded-2xl border p-4 transition-all duration-200 cursor-pointer ${
                    activeStep === idx
                      ? "border-blue-400 bg-blue-50/90 shadow-md shadow-blue-600/10 translate-x-1"
                      : "border-slate-200 bg-white hover:border-blue-200 hover:bg-slate-50"
                  }`}
                >
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-xs font-extrabold transition-colors ${
                      activeStep === idx
                        ? "bg-blue-600 text-white shadow-sm"
                        : "bg-blue-50 text-blue-700 border border-blue-100"
                    }`}
                  >
                    {step.num}
                  </span>
                  <div>
                    <h3 className="text-base font-bold text-slate-900">
                      {step.title}
                    </h3>
                    <p className="mt-1 text-sm text-slate-600 leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                </button>
              ))}
            </div>

            <div className="relative overflow-hidden rounded-3xl border border-blue-200 bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 p-7 sm:p-9 text-white shadow-xl">
              <div className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-sky-400/20 blur-2xl" />
              <div className="flex items-center justify-between relative z-10">
                <span className="rounded-full bg-white/15 border border-white/20 px-3 py-1 text-xs font-bold">
                  Step {STEPS[activeStep].num}
                </span>
                <BookOpen className="h-5 w-5 text-blue-200" />
              </div>

              <div className="mt-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-blue-700 shadow-lg relative z-10 transition-transform duration-300">
                <ActiveStepIcon className="h-8 w-8" />
              </div>

              <h3 className="mt-5 text-2xl font-extrabold relative z-10">
                {STEPS[activeStep].title}
              </h3>
              <p className="mt-2 text-sm text-blue-100 leading-relaxed relative z-10">
                {STEPS[activeStep].desc}
              </p>

              <div className="mt-6 grid gap-2.5 sm:grid-cols-3 relative z-10">
                {STEPS[activeStep].highlights.map((hl) => (
                  <div
                    key={hl}
                    className="rounded-xl bg-white/10 border border-white/15 px-3 py-2.5 text-xs font-semibold text-white backdrop-blur-xs"
                  >
                    {hl}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================== CAPABILITIES (ICON SHOWCASE) ===================== */}
      <section className="py-14 sm:py-20 bg-slate-50" id="modules">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="inline-flex items-center rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-blue-700">
              Platform Modules
            </span>
            <h2 className="mt-3 text-2xl sm:text-3xl font-extrabold text-slate-900">
              Inside VisualAttend
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600">
              Purpose-built tools for teachers and students to run attendance
              effortlessly.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {CAPABILITIES.map((cap) => {
              const IconComp = cap.icon;
              return (
                <div
                  key={cap.title}
                  className="group aesthetic-card flex items-center gap-4 rounded-2xl border border-blue-100 bg-white p-5"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-blue-700 text-white shadow-sm shadow-blue-600/20 transition-all duration-300 group-hover:scale-110 group-hover:rotate-3">
                    <IconComp className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-slate-900">
                      {cap.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                      {cap.subtitle}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===================== ROLES SECTION ===================== */}
      <section
        className="py-14 sm:py-20 bg-white border-t border-blue-100"
        id="roles"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
            <span className="inline-flex items-center rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-blue-700">
              Portals
            </span>
            <h2 className="mt-3 text-2xl sm:text-3xl font-extrabold text-slate-900">
              Built for Teachers &amp; Students
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600">
              Choose your portal to start taking AI attendance or tracking your
              subject progress.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="group aesthetic-card flex flex-col justify-between rounded-3xl border border-blue-100 bg-slate-50/70 p-7 sm:p-8">
              <div>
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-blue-700 text-white shadow-sm shadow-blue-600/25 transition-transform duration-300 group-hover:scale-110">
                  <GraduationCap className="h-7 w-7" />
                </div>
                <h3 className="mt-5 text-2xl font-bold text-slate-900">
                  Student Portal
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  Log in with a live face scan, join subjects via code or QR
                  link, and view live attendance statistics.
                </p>
                <ul className="mt-5 space-y-2.5 text-sm text-slate-700">
                  <li className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-blue-600 shrink-0" />
                    <span>Face-scan login with liveness check</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-blue-600 shrink-0" />
                    <span>One-click enrollment via class code or QR</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-blue-600 shrink-0" />
                    <span>Real-time attendance counts per subject</span>
                  </li>
                </ul>
              </div>
              <Link
                href="/student"
                className="btn-modern mt-7 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-blue-700 px-5 py-3 text-sm font-bold text-white shadow-sm shadow-blue-600/25"
              >
                <span>Continue as Student</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="group aesthetic-card flex flex-col justify-between rounded-3xl border border-blue-100 bg-slate-50/70 p-7 sm:p-8">
              <div>
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-900 to-blue-700 text-white shadow-sm shadow-blue-900/25 transition-transform duration-300 group-hover:scale-110">
                  <UserCheck className="h-7 w-7" />
                </div>
                <h3 className="mt-5 text-2xl font-bold text-slate-900">
                  Teacher Portal
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  Manage subjects, scan classroom photos with AI, edit/approve
                  results, and export Excel attendance sheets.
                </p>
                <ul className="mt-5 space-y-2.5 text-sm text-slate-700">
                  <li className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-blue-600 shrink-0" />
                    <span>Multi-photo classroom face analyzer</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-blue-600 shrink-0" />
                    <span>Interactive monthly calendar records</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-blue-600 shrink-0" />
                    <span>Formatted .xlsx attendance export</span>
                  </li>
                </ul>
              </div>
              <Link
                href="/teacher"
                className="btn-modern mt-7 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-900 to-blue-800 px-5 py-3 text-sm font-bold text-white shadow-sm shadow-blue-900/20"
              >
                <span>Continue as Teacher</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ===================== CTA SECTION ===================== */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-slate-50">
        <div className="relative overflow-hidden mx-auto max-w-4xl rounded-3xl bg-gradient-to-r from-blue-900 via-blue-800 to-blue-700 p-7 sm:p-12 text-center text-white shadow-xl">
          <div className="pointer-events-none absolute -top-20 -right-20 h-64 w-64 rounded-full bg-sky-400/20 blur-3xl" />
          <h2 className="relative z-10 text-2xl sm:text-3xl font-extrabold">
            Ready to automate classroom attendance?
          </h2>
          <p className="relative z-10 mt-2.5 text-sm sm:text-base text-blue-100 max-w-xl mx-auto">
            Launch the VisualAttend portal and experience fast, AI-powered
            attendance tracking today.
          </p>
          <div className="relative z-10 mt-7 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <Link
              href="/choose"
              className="btn-modern inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-bold text-blue-900 hover:bg-blue-50"
            >
              <span>Choose Your Role</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/teacher"
              className="btn-modern inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 py-3 text-sm font-bold text-white hover:bg-white/20"
            >
              <span>Teacher Login</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ===================== FOOTER ===================== */}
      <footer className="mt-auto border-t border-blue-100 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-6 text-center text-sm text-slate-500 sm:flex-row sm:px-6 sm:text-left lg:px-8">
          <div className="flex flex-col items-center gap-1 sm:flex-row sm:gap-2">
            <span className="font-bold text-slate-900">
              Visual<span className="text-blue-600">Attend</span>
            </span>
            <span className="hidden sm:inline text-slate-300">·</span>
            <span className="text-xs sm:text-sm">
              AI-Powered Classroom Attendance
            </span>
          </div>
          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-xs sm:text-sm font-medium sm:justify-end"
          >
            <Link
              href="/choose"
              className="rounded-lg px-2.5 py-1.5 hover:bg-blue-50 hover:text-blue-600 transition-colors"
            >
              Choose Role
            </Link>
            <Link
              href="/teacher"
              className="rounded-lg px-2.5 py-1.5 hover:bg-blue-50 hover:text-blue-600 transition-colors"
            >
              Teacher Portal
            </Link>
            <Link
              href="/student"
              className="rounded-lg px-2.5 py-1.5 hover:bg-blue-50 hover:text-blue-600 transition-colors"
            >
              Student Portal
            </Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}

export default function HomePage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-slate-50 text-slate-500">
          Loading VisualAttend…
        </div>
      }
    >
      <HomeContent />
    </Suspense>
  );
}
