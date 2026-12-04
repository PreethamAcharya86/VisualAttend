"use client";

import React, { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ArrowRight,
  BarChart3,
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
  Sparkles,
  UserCheck,
  X,
  Zap,
} from "lucide-react";

const STEPS = [
  {
    num: "01",
    title: "Create Subject & Share Join Code",
    desc: "Teachers create a class in seconds and share a unique subject code or scannable QR code with students.",
    image: "/images/Screenshot-1.png",
    alt: "Create subject and share class link",
  },
  {
    num: "02",
    title: "Students Enroll with Face Scan",
    desc: "Students scan their face once using the webcam with liveness verification and enroll in classes.",
    image: "/images/Screenshot-2.png",
    alt: "Student face scan login and dashboard",
  },
  {
    num: "03",
    title: "Capture or Upload Classroom Photos",
    desc: "Teachers take live classroom photos or upload multiple images at once for instant multi-face AI scanning.",
    image: "/images/Screenshot-3.png",
    alt: "Take attendance with classroom photos",
  },
  {
    num: "04",
    title: "Review, Calendar & Excel Reports",
    desc: "Edit or approve recognized students, inspect monthly calendar records, and export formatted Excel sheets.",
    image: "/images/Screenshot-4.png",
    alt: "Attendance records and Excel export",
  },
];

const GALLERY_ITEMS = [
  { src: "/images/Screenshot1.png", label: "VisualAttend Overview" },
  { src: "/images/Screenshot-1.png", label: "Role & Portal Selection" },
  { src: "/images/Screenshot-2.png", label: "Student Face Scan & Dashboard" },
  { src: "/images/Screenshot-3.png", label: "AI Classroom Photo Analyzer" },
  { src: "/images/Screenshot-4.png", label: "Attendance Records & Excel Export" },
  { src: "/images/Screenshot-5.png", label: "Subject Management & QR Sharing" },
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

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* ===================== NAVBAR ===================== */}
      <header className="sticky top-0 z-40 w-full border-b border-blue-100 bg-white/95 backdrop-blur-md shadow-xs">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-2.5 shrink-0">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 p-1.5 shadow-sm shadow-blue-600/25">
              <Image
                src="/images/icon.png"
                alt="VisualAttend"
                width={24}
                height={24}
                className="object-contain"
              />
            </div>
            <span className="text-lg font-extrabold tracking-tight text-slate-900">
              Visual<span className="text-blue-600">Attend</span>
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-7 text-sm font-semibold text-slate-600">
            <a
              href="#features"
              className="hover:text-blue-600 transition-colors"
            >
              Features
            </a>
            <a
              href="#how-it-works"
              className="hover:text-blue-600 transition-colors"
            >
              How it Works
            </a>
            <a
              href="#screenshots"
              className="hover:text-blue-600 transition-colors"
            >
              Gallery
            </a>
            <a href="#roles" className="hover:text-blue-600 transition-colors">
              Roles
            </a>
          </nav>

          <div className="flex items-center gap-2.5">
            <Link
              href="/choose"
              className="hidden md:inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-sm font-bold text-white shadow-sm shadow-blue-600/25 hover:bg-blue-700 transition-colors"
            >
              <span>Get Started</span>
              <ArrowRight className="h-4 w-4" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((p) => !p)}
              className="md:hidden inline-flex items-center justify-center rounded-xl border border-blue-200 bg-blue-50 p-2 text-blue-700 hover:bg-blue-100 cursor-pointer"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden border-t border-blue-100 bg-white px-4 py-3 space-y-1.5 shadow-lg">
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
              href="#screenshots"
              onClick={() => setMobileMenuOpen(false)}
              className="block rounded-xl px-3.5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-blue-50"
            >
              Gallery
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
          </div>
        )}
      </header>

      {/* ===================== HERO ===================== */}
      <section className="relative overflow-hidden bg-gradient-to-b from-blue-50/90 via-white to-slate-50 border-b border-blue-100">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div className="space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-blue-700 shadow-xs">
                <Sparkles className="h-3.5 w-3.5 text-blue-600" />
                <span>AI-Powered Attendance</span>
              </div>

              <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl leading-[1.12]">
                Attendance,
                <br />
                Reimagined with{" "}
                <span className="text-blue-600">AI &amp; Face Recognition</span>
              </h1>

              <p className="mx-auto max-w-xl text-base text-slate-600 sm:text-lg lg:mx-0 leading-relaxed">
                VisualAttend is a fast, modern classroom attendance system built
                for schools and colleges. Teachers scan classroom photos in
                seconds — AI handles the rest instantly.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-1">
                <Link
                  href="/choose"
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm sm:text-base font-bold text-white shadow-md shadow-blue-600/25 hover:bg-blue-700 transition-all"
                >
                  <span>Start Managing Attendance Now</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href="#how-it-works"
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl border border-blue-200 bg-white px-6 py-3.5 text-sm sm:text-base font-bold text-blue-700 hover:bg-blue-50 transition-all"
                >
                  <span>See How It Works</span>
                </a>
              </div>

              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2 pt-2 text-xs font-semibold text-slate-600">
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

            <div className="relative flex items-center justify-center">
              <div className="relative w-full max-w-xl rounded-3xl border border-blue-200 bg-white p-3.5 shadow-xl shadow-blue-900/10">
                <div className="flex items-center justify-between px-2 pb-2.5 border-b border-slate-100">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                  </div>
                  <span className="rounded-md bg-blue-50 border border-blue-100 px-2.5 py-0.5 text-[11px] font-mono font-semibold text-blue-700">
                    visualattend.app
                  </span>
                </div>

                <div className="mt-2.5 overflow-hidden rounded-2xl border border-slate-200 bg-slate-900">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/Screenshot1.png"
                    alt="VisualAttend AI Classroom Attendance Dashboard"
                    className="w-full h-auto object-cover"
                  />
                </div>

                <div className="mt-3 grid grid-cols-2 gap-2.5">
                  <div className="flex items-center gap-2.5 rounded-xl border border-blue-100 bg-blue-50/70 px-3 py-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-white shrink-0">
                      <CheckCircle2 className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-slate-900 truncate">
                        Attendance Marked
                      </p>
                      <p className="text-[11px] text-slate-500 truncate">
                        Instant roster sync
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 rounded-xl border border-blue-100 bg-blue-50/70 px-3 py-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-900 text-white shrink-0">
                      <ScanFace className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-slate-900 truncate">
                        AI Face Engine
                      </p>
                      <p className="text-[11px] text-slate-500 truncate">
                        128D embeddings
                      </p>
                    </div>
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
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
            {[
              { icon: <Zap className="h-5 w-5" />, name: "Next.js" },
              { icon: <Cpu className="h-5 w-5" />, name: "FastAPI" },
              { icon: <ScanFace className="h-5 w-5" />, name: "dlib & SVM" },
              { icon: <BarChart3 className="h-5 w-5" />, name: "NumPy" },
              { icon: <Database className="h-5 w-5" />, name: "Supabase" },
              { icon: <FileSpreadsheet className="h-5 w-5" />, name: "XlsxWriter" },
            ].map((tech) => (
              <div
                key={tech.name}
                className="flex items-center justify-center gap-2 rounded-xl border border-blue-100 bg-blue-50/40 px-3 py-2.5 text-xs font-bold text-blue-900"
              >
                <span className="text-blue-600">{tech.icon}</span>
                <span>{tech.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ===================== FEATURES ===================== */}
      <section className="py-16 sm:py-20 bg-slate-50" id="features">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-flex items-center rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-blue-700">
              Features
            </span>
            <h2 className="mt-3 text-3xl font-extrabold text-slate-900">
              Everything you need for smart attendance
            </h2>
            <p className="mt-2 text-slate-600">
              Designed for speed and accuracy, VisualAttend automates every step
              from classroom capture to spreadsheet export.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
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
                icon: <BarChart3 className="h-6 w-6" />,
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
                className="rounded-2xl border border-blue-100 bg-white p-6 shadow-xs hover:shadow-md hover:border-blue-300 transition-all"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600 border border-blue-100">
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
        className="py-16 sm:py-20 bg-white border-y border-blue-100"
        id="how-it-works"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-flex items-center rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-blue-700">
              Workflow
            </span>
            <h2 className="mt-3 text-3xl font-extrabold text-slate-900">
              How VisualAttend Works
            </h2>
            <p className="mt-2 text-slate-600">
              Four simple steps from class setup to automated attendance
              reports.
            </p>
          </div>

          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div className="space-y-3">
              {STEPS.map((step, idx) => (
                <button
                  key={step.num}
                  type="button"
                  onClick={() => setActiveStep(idx)}
                  className={`w-full text-left flex items-start gap-4 rounded-2xl border p-4 transition-all cursor-pointer ${
                    activeStep === idx
                      ? "border-blue-300 bg-blue-50/80 shadow-xs"
                      : "border-slate-200 bg-white hover:border-blue-200 hover:bg-slate-50"
                  }`}
                >
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-xs font-extrabold ${
                      activeStep === idx
                        ? "bg-blue-600 text-white"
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

            <div className="rounded-3xl border border-blue-100 bg-blue-50/40 p-3 shadow-lg">
              <div className="overflow-hidden rounded-2xl border border-blue-100 bg-slate-900">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={STEPS[activeStep].image}
                  alt={STEPS[activeStep].alt}
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================== SCREENSHOTS GALLERY ===================== */}
      <section className="py-16 sm:py-20 bg-slate-50" id="screenshots">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="inline-flex items-center rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-blue-700">
              Gallery
            </span>
            <h2 className="mt-3 text-3xl font-extrabold text-slate-900">
              Inside VisualAttend
            </h2>
            <p className="mt-2 text-slate-600">
              Explore the teacher and student portals built for fast daily
              classroom workflows.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {GALLERY_ITEMS.map((item) => (
              <div
                key={item.label}
                className="overflow-hidden rounded-2xl border border-blue-100 bg-white shadow-xs hover:shadow-md hover:border-blue-300 transition-all"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.src}
                  alt={item.label}
                  className="h-48 w-full object-cover border-b border-slate-100"
                />
                <div className="px-4 py-3 text-sm font-bold text-slate-800">
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===================== ROLES SECTION ===================== */}
      <section className="py-16 sm:py-20 bg-white border-t border-blue-100" id="roles">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-flex items-center rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-blue-700">
              Portals
            </span>
            <h2 className="mt-3 text-3xl font-extrabold text-slate-900">
              Built for Teachers &amp; Students
            </h2>
            <p className="mt-2 text-slate-600">
              Choose your portal to start taking AI attendance or tracking your
              subject progress.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="flex flex-col justify-between rounded-3xl border border-blue-100 bg-slate-50/70 p-8 hover:border-blue-300 transition-all">
              <div>
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-sm shadow-blue-600/25">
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
                className="mt-7 inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white hover:bg-blue-700 transition-colors"
              >
                <span>Continue as Student</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="flex flex-col justify-between rounded-3xl border border-blue-100 bg-slate-50/70 p-8 hover:border-blue-300 transition-all">
              <div>
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-900 text-white shadow-sm shadow-blue-900/25">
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
                className="mt-7 inline-flex items-center justify-center gap-2 rounded-xl bg-blue-900 px-5 py-3 text-sm font-bold text-white hover:bg-blue-800 transition-colors"
              >
                <span>Continue as Teacher</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ===================== CTA SECTION ===================== */}
      <section className="py-14 px-4 sm:px-6 lg:px-8 bg-slate-50">
        <div className="mx-auto max-w-4xl rounded-3xl bg-gradient-to-r from-blue-900 via-blue-800 to-blue-700 p-8 sm:p-12 text-center text-white shadow-xl">
          <h2 className="text-2xl sm:text-3xl font-extrabold">
            Ready to automate classroom attendance?
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-blue-100 max-w-xl mx-auto">
            Launch the VisualAttend portal and experience fast, AI-powered
            attendance tracking today.
          </p>
          <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <Link
              href="/choose"
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-bold text-blue-900 hover:bg-blue-50 transition-colors"
            >
              <span>Choose Your Role</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/teacher"
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 py-3 text-sm font-bold text-white hover:bg-white/20 transition-colors"
            >
              <span>Teacher Login</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ===================== FOOTER ===================== */}
      <footer className="mt-auto border-t border-blue-100 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-6 text-sm text-slate-500 sm:flex-row sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <span className="font-bold text-slate-900">
              Visual<span className="text-blue-600">Attend</span>
            </span>
            <span className="text-slate-300">·</span>
            <span>AI-Powered Classroom Attendance</span>
          </div>
          <div className="flex items-center gap-6 text-xs sm:text-sm font-medium">
            <Link href="/choose" className="hover:text-blue-600">
              Choose Role
            </Link>
            <Link href="/teacher" className="hover:text-blue-600">
              Teacher Portal
            </Link>
            <Link href="/student" className="hover:text-blue-600">
              Student Portal
            </Link>
          </div>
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
