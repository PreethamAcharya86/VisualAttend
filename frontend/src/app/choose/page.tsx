"use client";

import React from "react";
import Link from "next/link";
import {
  Check,
  GraduationCap,
  QrCode,
  ScanFace,
  UserCheck,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function ChooseRolePage() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 bg-grid-blue">
      <Navbar variant="public" />

      <main className="flex-1 mx-auto w-full max-w-5xl px-4 py-6 sm:px-6 lg:px-8 flex flex-col justify-center">
        <div className="text-center max-w-xl mx-auto animate-fade-in-up">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-blue-700">
            <ScanFace className="h-3.5 w-3.5" />
            Portal Selection
          </span>
          <h1 className="mt-3 text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
            Choose Your Role
          </h1>
          <p className="mt-1.5 text-sm text-slate-600">
            Select your account type to continue to your personalized portal.
          </p>
        </div>

        <div className="mt-7 grid gap-5 md:grid-cols-2 animate-fade-in-up animate-delay-1">
          {/* Student Card */}
          <div className="group aesthetic-card flex flex-col justify-between rounded-2xl border border-blue-100 bg-white/95 backdrop-blur-sm p-6">
            <div>
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-md shadow-blue-600/25 group-hover:scale-105 transition-transform">
                  <GraduationCap className="h-7 w-7" />
                </div>
                <div>
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-blue-600">
                    <ScanFace className="h-3 w-3" />
                    Face Scan Access
                  </span>
                  <h2 className="text-xl font-bold text-slate-900">Student</h2>
                </div>
              </div>

              <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                Log in with live face scan, enroll in subjects, and track your
                attendance progress.
              </p>

              <ul className="mt-4 space-y-2 text-xs sm:text-sm text-slate-700">
                <li className="flex items-center gap-2">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-blue-50 text-blue-600 border border-blue-100">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  <span>Live webcam face-scan login</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-blue-50 text-blue-600 border border-blue-100">
                    <QrCode className="h-3.5 w-3.5" />
                  </span>
                  <span>Join classes via code or QR link</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-blue-50 text-blue-600 border border-blue-100">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  <span>Real-time per-subject attendance stats</span>
                </li>
              </ul>
            </div>

            <Link
              href="/student"
              className="btn-modern mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-blue-700 px-5 py-3 text-sm font-bold text-white shadow-sm shadow-blue-600/25 hover:from-blue-700 hover:to-blue-800"
            >
              <GraduationCap className="h-4 w-4" />
              <span>Continue as Student</span>
            </Link>
          </div>

          {/* Teacher Card */}
          <div className="group aesthetic-card flex flex-col justify-between rounded-2xl border border-blue-100 bg-white/95 backdrop-blur-sm p-6">
            <div>
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-blue-900 text-white shadow-md shadow-blue-900/25 group-hover:scale-105 transition-transform">
                  <UserCheck className="h-7 w-7" />
                </div>
                <div>
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-blue-800">
                    <UserCheck className="h-3 w-3" />
                    Faculty Workspace
                  </span>
                  <h2 className="text-xl font-bold text-slate-900">Teacher</h2>
                </div>
              </div>

              <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                Manage subject rosters, scan classroom photos, and generate
                attendance reports.
              </p>

              <ul className="mt-4 space-y-2 text-xs sm:text-sm text-slate-700">
                <li className="flex items-center gap-2">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-blue-50 text-blue-600 border border-blue-100">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  <span>Multi-photo AI face analyzer</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-blue-50 text-blue-600 border border-blue-100">
                    <QrCode className="h-3.5 w-3.5" />
                  </span>
                  <span>Shareable subject codes &amp; QR links</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-blue-50 text-blue-600 border border-blue-100">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  <span>Calendar view &amp; .xlsx attendance export</span>
                </li>
              </ul>
            </div>

            <Link
              href="/teacher"
              className="btn-modern mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-900 to-blue-800 px-5 py-3 text-sm font-bold text-white shadow-sm shadow-blue-900/20 hover:from-blue-800 hover:to-blue-700"
            >
              <UserCheck className="h-4 w-4" />
              <span>Continue as Teacher</span>
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
