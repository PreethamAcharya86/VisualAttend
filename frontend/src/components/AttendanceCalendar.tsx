"use client";

import React, { useMemo, useState } from "react";
import {
  Calendar as CalendarIcon,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Users,
  XCircle,
} from "lucide-react";
import { AttendanceSummaryRow } from "@/lib/api";
import { Modal } from "@/components/Modal";

interface AttendanceCalendarProps {
  records: AttendanceSummaryRow[];
}

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export function AttendanceCalendar({ records }: AttendanceCalendarProps) {
  const initialDate = useMemo(() => {
    if (records.length > 0 && records[0].session_timestamp) {
      const parsed = new Date(records[0].session_timestamp);
      if (!Number.isNaN(parsed.getTime())) {
        return new Date(parsed.getFullYear(), parsed.getMonth(), 1);
      }
    }
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), 1);
  }, [records]);

  const [currentMonth, setCurrentMonth] = useState<Date>(initialDate);
  const [selectedDayKey, setSelectedDayKey] = useState<string | null>(null);

  const recordsByDate = useMemo(() => {
    const map: Record<string, AttendanceSummaryRow[]> = {};
    for (const row of records) {
      const datePart = row.session_timestamp?.split("T")[0];
      if (!datePart) continue;
      if (!map[datePart]) map[datePart] = [];
      map[datePart].push(row);
    }
    return map;
  }, [records]);

  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth();
  const firstDayOfWeek = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const monthLabel = currentMonth.toLocaleString("en-US", {
    month: "long",
    year: "numeric",
  });

  const handlePrevMonth = () => {
    setCurrentMonth(new Date(year, month - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentMonth(new Date(year, month + 1, 1));
  };

  const formatDateKey = (day: number) => {
    const m = String(month + 1).padStart(2, "0");
    const d = String(day).padStart(2, "0");
    return `${year}-${m}-${d}`;
  };

  const selectedSessions = selectedDayKey
    ? recordsByDate[selectedDayKey] || []
    : [];

  return (
    <div className="space-y-4">
      {/* Calendar Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-blue-100 bg-blue-50/60 px-4 py-3">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 text-white">
            <CalendarIcon className="h-4 w-4" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-900">{monthLabel}</h3>
            <p className="text-xs text-slate-500">
              Hover or click any date number to open student attendance records
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handlePrevMonth}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-blue-200 bg-white text-slate-700 hover:bg-blue-50 hover:text-blue-700 cursor-pointer"
            aria-label="Previous month"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => {
              const now = new Date();
              setCurrentMonth(new Date(now.getFullYear(), now.getMonth(), 1));
            }}
            className="rounded-xl border border-blue-200 bg-white px-3 py-1.5 text-xs font-bold text-blue-700 hover:bg-blue-50 cursor-pointer"
          >
            Today
          </button>
          <button
            type="button"
            onClick={handleNextMonth}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-blue-200 bg-white text-slate-700 hover:bg-blue-50 hover:text-blue-700 cursor-pointer"
            aria-label="Next month"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Calendar Grid */}
      <div className="rounded-2xl border border-blue-100 bg-white overflow-hidden">
        <div className="grid grid-cols-7 border-b border-blue-100 bg-blue-50/50">
          {WEEKDAYS.map((day) => (
            <div
              key={day}
              className="py-2.5 text-center text-[11px] font-bold uppercase tracking-wider text-blue-900"
            >
              {day}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-7">
          {Array.from({ length: firstDayOfWeek }).map((_, idx) => (
            <div
              key={`empty-${idx}`}
              className="min-h-[54px] sm:min-h-[88px] border-b border-r border-slate-100 bg-slate-50/40"
            />
          ))}

          {Array.from({ length: daysInMonth }).map((_, idx) => {
            const day = idx + 1;
            const dateKey = formatDateKey(day);
            const daySessions = recordsByDate[dateKey] || [];
            const hasRecords = daySessions.length > 0;

            return (
              <button
                key={dateKey}
                type="button"
                onClick={() => setSelectedDayKey(dateKey)}
                className={`group relative min-h-[54px] sm:min-h-[88px] border-b border-r border-slate-100 p-1 sm:p-2 text-left transition-all cursor-pointer flex flex-col justify-between ${
                  hasRecords
                    ? "bg-blue-50/40 hover:bg-blue-100/70 hover:ring-2 hover:ring-inset hover:ring-blue-500"
                    : "bg-white hover:bg-slate-50 hover:ring-1 hover:ring-inset hover:ring-blue-200"
                }`}
              >
                <div className="flex items-center justify-between w-full">
                  <span
                    className={`inline-flex h-6 w-6 sm:h-7 sm:w-7 items-center justify-center rounded-lg text-[11px] sm:text-sm font-bold transition-colors ${
                      hasRecords
                        ? "bg-blue-600 text-white shadow-xs"
                        : "text-slate-700 group-hover:bg-blue-100 group-hover:text-blue-800"
                    }`}
                  >
                    {day}
                  </span>

                  {hasRecords && (
                    <span className="hidden sm:inline-flex rounded-full bg-blue-100 px-1.5 py-0.5 text-[10px] font-bold text-blue-800">
                      {daySessions.length}
                    </span>
                  )}
                </div>

                {hasRecords ? (
                  <>
                    <div className="sm:hidden flex items-center gap-0.5 mt-1 pl-0.5">
                      <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />
                      <span className="text-[9px] font-bold text-blue-700">
                        {daySessions.length}
                      </span>
                    </div>
                    <div className="hidden sm:block mt-1 space-y-0.5 w-full overflow-hidden">
                      {daySessions.slice(0, 2).map((s) => (
                        <div
                          key={`${s.session_timestamp}-${s.subject_id}`}
                          className="truncate rounded bg-white/90 border border-blue-200/70 px-1.5 py-0.5 text-[10px] font-semibold text-blue-900"
                        >
                          {s.subject_code} ({s.present_count}/{s.total_count})
                        </div>
                      ))}
                      {daySessions.length > 2 && (
                        <div className="text-[10px] font-bold text-blue-700 pl-0.5">
                          +{daySessions.length - 2} more
                        </div>
                      )}
                    </div>
                  </>
                ) : (
                  <span className="hidden sm:inline text-[10px] text-slate-300 opacity-0 group-hover:opacity-100 transition-opacity">
                    View
                  </span>
                )}

                {/* Hovering Indicator Tooltip */}
                <div className="pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 mb-1.5 z-20 hidden sm:group-hover:block whitespace-nowrap rounded-lg bg-slate-900 px-2.5 py-1 text-[11px] font-semibold text-white shadow-lg">
                  {hasRecords
                    ? `${daySessions.length} class session(s) — Click to open student records`
                    : "No records — Click to inspect"}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Modal: Student Records for Selected Date */}
      <Modal
        open={Boolean(selectedDayKey)}
        onClose={() => setSelectedDayKey(null)}
        title={`Attendance Records — ${selectedDayKey || ""}`}
        subtitle={
          selectedSessions.length > 0
            ? `${selectedSessions.length} recorded class session(s) on this date`
            : "No attendance sessions recorded on this date"
        }
        maxWidthClass="max-w-2xl"
      >
        {selectedSessions.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-blue-200 bg-blue-50/40 p-8 text-center text-sm text-slate-600">
            No classes were recorded on <strong>{selectedDayKey}</strong>.
          </div>
        ) : (
          <div className="space-y-5">
            {selectedSessions.map((session) => (
              <div
                key={`${session.session_timestamp}-${session.subject_id}`}
                className="rounded-2xl border border-blue-100 bg-white overflow-hidden"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 bg-blue-50/70 px-4 py-3 border-b border-blue-100">
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">
                      {session.subject_name}{" "}
                      <span className="font-mono text-xs text-blue-700">
                        ({session.subject_code})
                      </span>
                    </h4>
                    <div className="mt-0.5 flex items-center gap-1.5 text-xs text-slate-500">
                      <Clock className="h-3.5 w-3.5 text-blue-600" />
                      <span>{session.date}</span>
                    </div>
                  </div>
                  <div className="inline-flex items-center gap-1.5 rounded-full bg-white border border-blue-200 px-3 py-1 text-xs font-bold text-blue-900">
                    <Users className="h-3.5 w-3.5 text-blue-600" />
                    <span>
                      {session.present_count} / {session.total_count} Present
                    </span>
                  </div>
                </div>

                {session.students && session.students.length > 0 ? (
                  <div className="divide-y divide-slate-100 max-h-60 overflow-y-auto">
                    {session.students.map((st) => (
                      <div
                        key={st.student_id}
                        className="flex items-center justify-between px-4 py-2.5 text-sm"
                      >
                        <div>
                          <span className="font-semibold text-slate-900">
                            {st.name}
                          </span>
                          <span className="ml-2 font-mono text-xs text-slate-400">
                            #{st.student_id}
                          </span>
                        </div>
                        {st.is_present ? (
                          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-xs font-bold text-emerald-700">
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            Present
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 rounded-full bg-rose-50 border border-rose-200 px-2.5 py-0.5 text-xs font-bold text-rose-700">
                            <XCircle className="h-3.5 w-3.5" />
                            Absent
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="p-4 text-xs text-slate-500">
                    {session.attendance_status}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </Modal>
    </div>
  );
}
