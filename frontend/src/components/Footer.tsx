import React from "react";
import Link from "next/link";

export function Footer() {
  return (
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
            href="/"
            className="rounded-lg px-2.5 py-1.5 hover:bg-blue-50 hover:text-blue-600 transition-colors"
          >
            Home
          </Link>
          <Link
            href="/choose"
            className="rounded-lg px-2.5 py-1.5 hover:bg-blue-50 hover:text-blue-600 transition-colors"
          >
            Portals
          </Link>
          <Link
            href="/teacher"
            className="rounded-lg px-2.5 py-1.5 hover:bg-blue-50 hover:text-blue-600 transition-colors"
          >
            Teacher
          </Link>
          <Link
            href="/student"
            className="rounded-lg px-2.5 py-1.5 hover:bg-blue-50 hover:text-blue-600 transition-colors"
          >
            Student
          </Link>
        </nav>
      </div>
    </footer>
  );
}
