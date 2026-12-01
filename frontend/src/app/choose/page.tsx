"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, GraduationCap, UserCheck } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function ChooseRolePage() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar hideActions />

      <main className="flex-1 mx-auto w-full max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back</span>
        </Link>

        <div className="mt-8 text-center">
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Choose Your Role
          </h1>
          <p className="mt-2 text-slate-600">
            Select your account type to continue to your portal.
          </p>
        </div>

        <div className="mt-10 grid gap-8 md:grid-cols-2">
          {/* Student Card */}
          <div className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-8 shadow-sm hover:shadow-xl hover:border-blue-300 transition-all">
            <div className="text-center">
              <div className="mx-auto flex h-44 w-44 items-center justify-center rounded-2xl bg-blue-50/70 p-4">
                <Image
                  src="/images/studentIcon.png"
                  alt="Student Portal"
                  width={150}
                  height={150}
                  className="h-full w-full object-contain"
                />
              </div>
              <h2 className="mt-6 text-2xl font-bold text-slate-900">
                Student
              </h2>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Log in with face scan, enroll in subjects, and track your
                attendance progress.
              </p>
            </div>

            <Link
              href="/student"
              className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-3.5 text-sm font-bold text-white shadow-sm shadow-blue-600/25 hover:from-blue-700 hover:to-indigo-700 transition-all"
            >
              <GraduationCap className="h-5 w-5" />
              <span>Continue as Student</span>
            </Link>
          </div>

          {/* Teacher Card */}
          <div className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-8 shadow-sm hover:shadow-xl hover:border-indigo-300 transition-all">
            <div className="text-center">
              <div className="mx-auto flex h-44 w-44 items-center justify-center rounded-2xl bg-indigo-50/70 p-4">
                <Image
                  src="/images/teacherIcon.png"
                  alt="Teacher Portal"
                  width={150}
                  height={150}
                  className="h-full w-full object-contain"
                />
              </div>
              <h2 className="mt-6 text-2xl font-bold text-slate-900">
                Teacher
              </h2>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Manage subject rosters, scan classroom photos, and generate
                attendance reports.
              </p>
            </div>

            <Link
              href="/teacher"
              className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 px-5 py-3.5 text-sm font-bold text-white shadow-sm shadow-indigo-600/25 hover:from-indigo-700 hover:to-blue-700 transition-all"
            >
              <UserCheck className="h-5 w-5" />
              <span>Continue as Teacher</span>
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
