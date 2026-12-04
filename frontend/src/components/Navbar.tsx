"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  BookOpen,
  Camera,
  ClipboardList,
  GraduationCap,
  Home,
  LogOut,
  Menu,
  Plus,
  UserCheck,
  X,
} from "lucide-react";

export type TeacherNavTab =
  | "take_attendance"
  | "manage_subjects"
  | "attendance_record";

interface NavbarProps {
  variant?: "public" | "teacher" | "student";
  userName?: string;
  onLogout?: () => void;
  // Teacher-specific nav controls
  teacherTab?: TeacherNavTab;
  onTeacherTabChange?: (tab: TeacherNavTab) => void;
  // Student-specific nav controls
  onStudentEnrollClick?: () => void;
}

export function Navbar({
  variant = "public",
  userName,
  onLogout,
  teacherTab,
  onTeacherTabChange,
  onStudentEnrollClick,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  // Teacher Navigation Bar (Royal Blue & White)
  if (variant === "teacher") {
    const teacherLinks: {
      id: TeacherNavTab;
      label: string;
      icon: React.ReactNode;
    }[] = [
      {
        id: "take_attendance",
        label: "Take Attendance",
        icon: <Camera className="h-4 w-4" />,
      },
      {
        id: "manage_subjects",
        label: "Manage Subjects",
        icon: <BookOpen className="h-4 w-4" />,
      },
      {
        id: "attendance_record",
        label: "Attendance Records",
        icon: <ClipboardList className="h-4 w-4" />,
      },
    ];

    return (
      <header className="sticky top-0 z-40 w-full border-b border-blue-800/30 bg-blue-900 text-white shadow-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex items-center gap-6">
            <Link href="/" className="flex items-center gap-2.5 shrink-0">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white p-1.5 shadow-sm">
                <Image
                  src="/images/icon.png"
                  alt="VisualAttend"
                  width={24}
                  height={24}
                  className="object-contain"
                />
              </div>
              <div className="flex flex-col">
                <span className="text-base font-extrabold tracking-tight text-white">
                  VisualAttend
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-wider text-blue-200 -mt-0.5">
                  Teacher Workspace
                </span>
              </div>
            </Link>

            {userName && onTeacherTabChange ? (
              <nav className="hidden md:flex items-center gap-1 rounded-xl bg-blue-950/60 p-1 border border-blue-700/50">
                {teacherLinks.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onTeacherTabChange(item.id)}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-bold transition-all cursor-pointer ${
                      teacherTab === item.id
                        ? "bg-white text-blue-900 shadow-sm"
                        : "text-blue-100 hover:bg-blue-800/70 hover:text-white"
                    }`}
                  >
                    {item.icon}
                    <span>{item.label}</span>
                  </button>
                ))}
              </nav>
            ) : (
              <nav className="hidden md:flex items-center gap-2">
                <Link
                  href="/"
                  className="inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold text-blue-100 hover:bg-blue-800/60 hover:text-white transition-colors"
                >
                  <Home className="h-3.5 w-3.5" />
                  <span>Home</span>
                </Link>
                <Link
                  href="/choose"
                  className="inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold text-blue-100 hover:bg-blue-800/60 hover:text-white transition-colors"
                >
                  <span>Roles</span>
                </Link>
                <Link
                  href="/student"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 border border-white/15 px-3.5 py-2 text-xs font-semibold text-white hover:bg-white/20 transition-colors"
                >
                  <GraduationCap className="h-3.5 w-3.5" />
                  <span>Student Portal</span>
                </Link>
              </nav>
            )}
          </div>

          <div className="flex items-center gap-2.5">
            {userName && (
              <>
                <span className="hidden sm:inline-flex items-center gap-2 rounded-full bg-blue-800/80 border border-blue-600/60 px-3 py-1 text-xs font-semibold text-blue-50">
                  <UserCheck className="h-3.5 w-3.5 text-blue-200" />
                  <span>{userName}</span>
                </span>
                {onLogout && (
                  <button
                    type="button"
                    onClick={onLogout}
                    className="hidden md:inline-flex items-center gap-1.5 rounded-xl bg-white/10 border border-white/15 px-3.5 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-rose-600 hover:border-rose-500 transition-colors cursor-pointer"
                  >
                    <LogOut className="h-4 w-4" />
                    <span>Logout</span>
                  </button>
                )}
              </>
            )}

            <button
              type="button"
              onClick={() => setMobileOpen((p) => !p)}
              className="md:hidden inline-flex items-center justify-center rounded-xl border border-white/20 bg-white/10 p-2 text-white hover:bg-white/20 cursor-pointer"
              aria-label="Toggle teacher navigation"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="md:hidden border-t border-blue-800 bg-blue-950/95 px-4 py-3 space-y-1.5">
            {userName && onTeacherTabChange ? (
              <>
                {teacherLinks.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      onTeacherTabChange(item.id);
                      setMobileOpen(false);
                    }}
                    className={`flex w-full items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-bold transition-colors cursor-pointer ${
                      teacherTab === item.id
                        ? "bg-white text-blue-900"
                        : "text-blue-100 hover:bg-blue-800/60"
                    }`}
                  >
                    {item.icon}
                    <span>{item.label}</span>
                  </button>
                ))}
                {onLogout && (
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      onLogout();
                    }}
                    className="flex w-full items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-rose-200 hover:bg-rose-600/30 cursor-pointer"
                  >
                    <LogOut className="h-4 w-4" />
                    <span>Logout</span>
                  </button>
                )}
              </>
            ) : (
              <>
                <Link
                  href="/"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-blue-100 hover:bg-blue-800/60"
                >
                  <Home className="h-4 w-4" />
                  <span>Home</span>
                </Link>
                <Link
                  href="/choose"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-blue-100 hover:bg-blue-800/60"
                >
                  <span>Choose Role</span>
                </Link>
                <Link
                  href="/student"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-white bg-white/10"
                >
                  <GraduationCap className="h-4 w-4" />
                  <span>Student Portal</span>
                </Link>
              </>
            )}
          </div>
        )}
      </header>
    );
  }

  // Student Navigation Bar (White & Bright Blue Accent)
  if (variant === "student") {
    return (
      <header className="sticky top-0 z-40 w-full border-b border-blue-100 bg-white/95 backdrop-blur-md shadow-xs">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex items-center gap-5">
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
              <div className="flex flex-col">
                <span className="text-base font-extrabold tracking-tight text-slate-900">
                  Visual<span className="text-blue-600">Attend</span>
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-wider text-blue-600 -mt-0.5">
                  Student Portal
                </span>
              </div>
            </Link>

            {userName ? (
              <nav className="hidden md:flex items-center gap-2 rounded-xl bg-slate-100 p-1 border border-slate-200/80">
                <span className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-1.5 text-xs font-bold text-white shadow-sm shadow-blue-600/25">
                  <BookOpen className="h-3.5 w-3.5" />
                  <span>My Subjects</span>
                </span>
                {onStudentEnrollClick && (
                  <button
                    type="button"
                    onClick={onStudentEnrollClick}
                    className="inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-bold text-slate-700 hover:bg-white hover:text-blue-700 transition-colors cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>Enroll in Class</span>
                  </button>
                )}
              </nav>
            ) : (
              <nav className="hidden md:flex items-center gap-2">
                <Link
                  href="/"
                  className="inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors"
                >
                  <Home className="h-3.5 w-3.5" />
                  <span>Home</span>
                </Link>
                <Link
                  href="/choose"
                  className="inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors"
                >
                  <span>Roles</span>
                </Link>
                <Link
                  href="/teacher"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-blue-200 bg-blue-50 px-3.5 py-2 text-xs font-semibold text-blue-700 hover:bg-blue-100 transition-colors"
                >
                  <UserCheck className="h-3.5 w-3.5" />
                  <span>Teacher Portal</span>
                </Link>
              </nav>
            )}
          </div>

          <div className="flex items-center gap-2.5">
            {userName && (
              <>
                <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-blue-50 border border-blue-200 px-3 py-1 text-xs font-semibold text-blue-800">
                  <GraduationCap className="h-3.5 w-3.5 text-blue-600" />
                  <span>{userName}</span>
                </span>
                {onLogout && (
                  <button
                    type="button"
                    onClick={onLogout}
                    className="hidden md:inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs sm:text-sm font-semibold text-slate-700 hover:bg-rose-50 hover:text-rose-700 hover:border-rose-200 transition-colors cursor-pointer"
                  >
                    <LogOut className="h-4 w-4" />
                    <span>Logout</span>
                  </button>
                )}
              </>
            )}

            <button
              type="button"
              onClick={() => setMobileOpen((p) => !p)}
              className="md:hidden inline-flex items-center justify-center rounded-xl border border-blue-200 bg-blue-50 p-2 text-blue-700 hover:bg-blue-100 cursor-pointer"
              aria-label="Toggle student navigation"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="md:hidden border-t border-blue-100 bg-white px-4 py-3 space-y-1.5 shadow-lg">
            {userName ? (
              <>
                <div className="flex items-center gap-2.5 rounded-xl bg-blue-600 px-3.5 py-2.5 text-sm font-bold text-white">
                  <BookOpen className="h-4 w-4" />
                  <span>My Subjects</span>
                </div>
                {onStudentEnrollClick && (
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      onStudentEnrollClick();
                    }}
                    className="flex w-full items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-blue-50 cursor-pointer"
                  >
                    <Plus className="h-4 w-4 text-blue-600" />
                    <span>Enroll in Class</span>
                  </button>
                )}
                {onLogout && (
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      onLogout();
                    }}
                    className="flex w-full items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-rose-600 hover:bg-rose-50 cursor-pointer"
                  >
                    <LogOut className="h-4 w-4" />
                    <span>Logout</span>
                  </button>
                )}
              </>
            ) : (
              <>
                <Link
                  href="/"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-100"
                >
                  <Home className="h-4 w-4" />
                  <span>Home</span>
                </Link>
                <Link
                  href="/choose"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-100"
                >
                  <span>Choose Role</span>
                </Link>
                <Link
                  href="/teacher"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-blue-700 bg-blue-50"
                >
                  <UserCheck className="h-4 w-4" />
                  <span>Teacher Portal</span>
                </Link>
              </>
            )}
          </div>
        )}
      </header>
    );
  }

  // Public Navigation Bar (for /choose)
  return (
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

        <nav className="hidden md:flex items-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors"
          >
            <Home className="h-4 w-4" />
            <span>Home</span>
          </Link>
          <Link
            href="/student"
            className="inline-flex items-center gap-1.5 rounded-xl border border-blue-200 bg-blue-50 px-3.5 py-2 text-sm font-semibold text-blue-700 hover:bg-blue-100 transition-colors"
          >
            <GraduationCap className="h-4 w-4" />
            <span>Student</span>
          </Link>
          <Link
            href="/teacher"
            className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-3.5 py-2 text-sm font-semibold text-white shadow-sm shadow-blue-600/20 hover:bg-blue-700 transition-colors"
          >
            <UserCheck className="h-4 w-4" />
            <span>Teacher</span>
          </Link>
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen((p) => !p)}
          className="md:hidden inline-flex items-center justify-center rounded-xl border border-blue-200 bg-blue-50 p-2 text-blue-700 hover:bg-blue-100 cursor-pointer"
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" />
          ) : (
            <Menu className="h-5 w-5" />
          )}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-blue-100 bg-white px-4 py-3 space-y-1.5 shadow-lg">
          <Link
            href="/"
            onClick={() => setMobileOpen(false)}
            className="flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-100"
          >
            <Home className="h-4 w-4" />
            <span>Home</span>
          </Link>
          <Link
            href="/student"
            onClick={() => setMobileOpen(false)}
            className="flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-blue-700 bg-blue-50"
          >
            <GraduationCap className="h-4 w-4" />
            <span>Student Portal</span>
          </Link>
          <Link
            href="/teacher"
            onClick={() => setMobileOpen(false)}
            className="flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-white bg-blue-600"
          >
            <UserCheck className="h-4 w-4" />
            <span>Teacher Portal</span>
          </Link>
        </div>
      )}
    </header>
  );
}
