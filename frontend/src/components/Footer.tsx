import React from "react";
import Link from "next/link";

export function Footer() {
  return (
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
          <Link href="/" className="hover:text-blue-600 transition-colors">
            Home
          </Link>
          <Link href="/choose" className="hover:text-blue-600 transition-colors">
            Portals
          </Link>
          <Link href="/teacher" className="hover:text-blue-600 transition-colors">
            Teacher
          </Link>
          <Link href="/student" className="hover:text-blue-600 transition-colors">
            Student
          </Link>
        </div>
      </div>
    </footer>
  );
}
