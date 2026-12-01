"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { LogOut, ArrowRight } from "lucide-react";

interface NavbarProps {
  hideActions?: boolean;
  userRole?: "teacher" | "student" | null;
  userName?: string;
  onLogout?: () => void;
}

export function Navbar({
  hideActions = false,
  userRole = null,
  userName,
  onLogout,
}: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200/80 bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-3 group focus:outline-none"
        >
          <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 p-1.5 shadow-sm shadow-blue-600/20 transition-transform group-hover:scale-105">
            <Image
              src="/images/icon.png"
              alt="VisualAttend Logo"
              width={28}
              height={28}
              className="object-contain"
            />
          </div>
          <div className="flex flex-col">
            <span className="text-lg font-extrabold tracking-tight text-slate-900">
              Visual<span className="text-blue-600">Attend</span>
            </span>
            <span className="text-[11px] font-medium text-slate-500 -mt-1 hidden sm:block">
              AI-Powered Attendance
            </span>
          </div>
        </Link>

        <div className="flex items-center gap-3">
          {userName && onLogout && (
            <div className="flex items-center gap-3">
              <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-blue-50 border border-blue-200/70 px-3 py-1 text-xs font-semibold text-blue-800">
                <span className="h-2 w-2 rounded-full bg-blue-600" />
                {userRole === "teacher" ? "Teacher" : "Student"}: {userName}
              </span>
              <button
                onClick={onLogout}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-semibold text-slate-700 shadow-xs hover:bg-rose-50 hover:text-rose-700 hover:border-rose-200 transition-colors cursor-pointer"
              >
                <LogOut className="h-4 w-4" />
                <span>Logout</span>
              </button>
            </div>
          )}

          {!hideActions && !onLogout && (
            <Link
              href="/choose"
              className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm shadow-blue-600/25 hover:from-blue-700 hover:to-indigo-700 transition-all"
            >
              <span>Get Started</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
