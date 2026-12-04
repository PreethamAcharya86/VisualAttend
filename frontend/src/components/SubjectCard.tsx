import React from "react";
import { BookOpen } from "lucide-react";

interface StatItem {
  label: string;
  value: number | string;
}

interface SubjectCardProps {
  name: string;
  code: string;
  section: string;
  stats: StatItem[];
  badge?: string;
  progressPercent?: number;
  footer?: React.ReactNode;
}

export function SubjectCard({
  name,
  code,
  section,
  stats,
  badge,
  progressPercent,
  footer,
}: SubjectCardProps) {
  return (
    <div className="group flex flex-col justify-between rounded-2xl border border-blue-100 bg-white p-5 shadow-xs hover:shadow-md hover:border-blue-300 transition-all">
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3.5 min-w-0">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 border border-blue-100">
              <BookOpen className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <h4 className="text-base font-bold text-slate-900 leading-snug truncate">
                {name}
              </h4>
              <div className="mt-1 flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
                <span className="rounded-md bg-blue-50 border border-blue-100 px-2 py-0.5 font-mono text-blue-700">
                  {code}
                </span>
                <span>Section {section}</span>
              </div>
            </div>
          </div>
          {badge && (
            <span className="shrink-0 rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-xs font-bold text-emerald-700">
              {badge}
            </span>
          )}
        </div>

        {typeof progressPercent === "number" && (
          <div className="mt-4">
            <div className="h-2 w-full overflow-hidden rounded-full bg-blue-50 border border-blue-100">
              <div
                className="h-full rounded-full bg-gradient-to-r from-blue-600 to-sky-500 transition-all duration-500"
                style={{ width: `${Math.min(100, Math.max(0, progressPercent))}%` }}
              />
            </div>
          </div>
        )}

        <div className="mt-4 grid grid-cols-2 gap-3">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl bg-slate-50 border border-slate-100 px-3.5 py-2.5"
            >
              <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                {stat.label}
              </div>
              <div className="mt-0.5 text-lg font-extrabold text-slate-900">
                {stat.value}
              </div>
            </div>
          ))}
        </div>
      </div>

      {footer && (
        <div className="mt-4 pt-3.5 border-t border-slate-100 flex items-center justify-end gap-2">
          {footer}
        </div>
      )}
    </div>
  );
}
