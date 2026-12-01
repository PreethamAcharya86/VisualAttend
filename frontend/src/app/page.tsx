"use client";

import React, { Suspense, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ScanFace,
  BarChart3,
  QrCode,
  ArrowRight,
  Sparkles,
  CheckCircle2,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

function HomeContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const joinCode = searchParams.get("join-code");

  useEffect(() => {
    if (joinCode) {
      router.replace(`/student?join-code=${encodeURIComponent(joinCode)}`);
    }
  }, [joinCode, router]);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />

      <main className="flex-1">
        {/* Hero Banner */}
        <section className="relative overflow-hidden bg-gradient-to-b from-blue-950 via-indigo-950 to-slate-900 text-white">
          <div className="pointer-events-none absolute inset-0 opacity-30">
            <div className="absolute -top-24 left-1/4 h-96 w-96 rounded-full bg-blue-500 blur-3xl" />
            <div className="absolute bottom-0 right-1/4 h-80 w-80 rounded-full bg-cyan-400 blur-3xl" />
          </div>

          <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
            <div className="grid items-center gap-12 lg:grid-cols-2">
              <div className="space-y-6 text-center lg:text-left">
                <div className="inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-500/15 px-4 py-1.5 text-xs font-semibold tracking-wide text-blue-200 backdrop-blur-sm">
                  <Sparkles className="h-3.5 w-3.5 text-cyan-300" />
                  <span>AI-POWERED CLASSROOM ATTENDANCE</span>
                </div>

                <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl leading-tight">
                  Smarter Attendance.{" "}
                  <span className="bg-gradient-to-r from-cyan-300 via-sky-300 to-blue-300 bg-clip-text text-transparent">
                    More Time for Learning.
                  </span>
                </h1>

                <p className="mx-auto max-w-xl text-base text-slate-300 sm:text-lg lg:mx-0">
                  Welcome to <strong className="text-white">VisualAttend</strong>{" "}
                  — eliminate manual roll-call. Teachers scan classroom photos in
                  seconds, and students gain instant visibility into their
                  attendance performance.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
                  <Link
                    href="/choose"
                    className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-blue-500 to-cyan-500 px-7 py-3.5 text-base font-bold text-white shadow-lg shadow-blue-500/30 hover:from-blue-600 hover:to-cyan-600 transition-all"
                  >
                    <span>Start Managing Attendance Now</span>
                    <ArrowRight className="h-5 w-5" />
                  </Link>
                </div>

                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2 pt-2 text-xs font-medium text-slate-300">
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                    Multi-face recognition
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                    Live insights &amp; Excel export
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                    QR class enrollment
                  </span>
                </div>
              </div>

              <div className="relative flex items-center justify-center">
                <div className="relative w-full max-w-md rounded-3xl border border-white/15 bg-white/10 p-6 backdrop-blur-md shadow-2xl animate-float-slow">
                  <div className="overflow-hidden rounded-2xl bg-white/95 p-4">
                    <Image
                      src="/images/Project_icon.png"
                      alt="VisualAttend AI Classroom Attendance"
                      width={460}
                      height={360}
                      className="mx-auto h-auto w-full object-contain"
                      priority
                    />
                  </div>
                  <div className="mt-4 flex items-center justify-between rounded-xl bg-slate-900/70 px-4 py-3 text-xs text-slate-200 border border-white/10">
                    <div>
                      <p className="font-bold text-white">
                        Built for modern classrooms
                      </p>
                      <p className="text-slate-300 mt-0.5">
                        128D facial embeddings · Instant roster sync
                      </p>
                    </div>
                    <span className="rounded-lg bg-emerald-500/20 border border-emerald-400/30 px-2.5 py-1 font-semibold text-emerald-300">
                      Live AI
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Feature Cards */}
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Everything you need for effortless attendance
            </h2>
            <p className="mt-2 text-slate-600">
              From instant face-based sign-in to cleaner attendance insights and
              one-click Excel reports.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-xs hover:shadow-md hover:border-blue-200 transition-all">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600 border border-blue-100">
                <ScanFace className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-lg font-bold text-slate-900">
                AI Face Recognition
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Detect and mark student attendance automatically from classroom
                photos using dlib &amp; SVM computer vision.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-xs hover:shadow-md hover:border-indigo-200 transition-all">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 border border-indigo-100">
                <BarChart3 className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-lg font-bold text-slate-900">
                Instant Insights
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Track real-time subject stats, attendance percentages, detailed
                session logs, and export subject-specific Excel sheets.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-xs hover:shadow-md hover:border-cyan-200 transition-all">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-50 text-cyan-600 border border-cyan-100">
                <QrCode className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-lg font-bold text-slate-900">
                Easy Class Enrollment
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Students join classes instantly via unique subject codes or
                shareable QR code links.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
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
