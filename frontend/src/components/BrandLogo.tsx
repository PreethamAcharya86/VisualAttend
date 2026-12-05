import React from "react";

interface BrandLogoProps {
  inverted?: boolean;
  subtitle?: string;
}

export function BrandLogo({ inverted = false, subtitle }: BrandLogoProps) {
  return (
    <div className="flex items-center gap-2.5 shrink-0 group">
      <div
        className={`flex h-9 w-9 items-center justify-center rounded-xl shadow-sm transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-3 ${
          inverted
            ? "bg-white text-blue-700 shadow-blue-950/20"
            : "bg-gradient-to-br from-blue-600 to-blue-800 text-white shadow-blue-600/25"
        }`}
      >
        <svg
          viewBox="0 0 32 32"
          fill="none"
          className="h-5 w-5"
          aria-hidden="true"
        >
          <path
            d="M6.5 7.5L14.7 25.2C15.2 26.3 16.8 26.3 17.3 25.2L25.5 7.5H20.8L16 18.4L11.2 7.5H6.5Z"
            fill="currentColor"
          />
          <circle
            cx="25.2"
            cy="7.5"
            r="2.2"
            fill={inverted ? "#3b82f6" : "#93c5fd"}
          />
        </svg>
      </div>
      <div className="flex flex-col">
        <span
          className={`text-base sm:text-lg font-extrabold tracking-tight ${
            inverted ? "text-white" : "text-slate-900"
          }`}
        >
          Visual
          <span className={inverted ? "text-blue-200" : "text-blue-600"}>
            Attend
          </span>
        </span>
        {subtitle && (
          <span
            className={`text-[10px] font-semibold uppercase tracking-wider -mt-0.5 ${
              inverted ? "text-blue-200" : "text-blue-600"
            }`}
          >
            {subtitle}
          </span>
        )}
      </div>
    </div>
  );
}
