import React from "react";
import { BookOpen } from "lucide-react";

interface StatItem {
  label: string;
  value: number | string;
  tone?: "blue" | "emerald" | "indigo";
}

interface SubjectCardProps {
  name: string;
  code: string;
  section: string;
  stats: StatItem[];
  badge?: string;
  footer?: React.ReactNode;
}

export function SubjectCard({
  name,
  code,
  section,
  stats,
  badge,
  footer,
}: SubjectCardProps) {
  return (
    <div className="group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs hover:shadow-md hover:border-blue-200 transition-all">
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 border border-blue-100">
              <BookOpen className="h-5 w-5" />
            </div>
            <div>
              <h4 className="text-base font-bold text-slate-900 leading-snug">
                {name}
              </h4>
              <div className="mt-1 flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
                <span className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-slate-700">
                  {code}
                </span>
                <span>Section {section}</span>
              </div>
            </div>
          </div>
          {badge && (
            <span className="rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-xs font-bold text-emerald-700">
              {badge}
            </span>
          )}
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2.5">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl bg-slate-50/90 border border-slate-100 px-3 py-2.5"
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
        <div className="mt-4 pt-3.5 border-t border-slate-100 flex items-center justify-end">
          {footer}
        </div>
      )}
    </div>
  );
}
