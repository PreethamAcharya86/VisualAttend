"use client";

import React, { useEffect, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";

export interface CustomSelectOption {
  value: string;
  label: string;
  dotColor?: string;
}

interface CustomSelectProps {
  value: string;
  onChange: (value: string) => void;
  options: CustomSelectOption[];
  ariaLabel?: string;
  placeholder?: string;
  icon?: React.ReactNode;
  prefixLabel?: string;
  size?: "xs" | "sm" | "md";
  inverted?: boolean;
  fullWidth?: boolean;
  className?: string;
  buttonClassName?: string;
  align?: "left" | "right";
}

export function CustomSelect({
  value,
  onChange,
  options,
  ariaLabel,
  placeholder = "Select an option",
  icon,
  prefixLabel,
  size = "md",
  inverted = false,
  fullWidth = false,
  className = "",
  buttonClassName = "",
  align = "left",
}: CustomSelectProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const selected = options.find((o) => o.value === value);

  useEffect(() => {
    if (!open) return;

    const handleClickOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  const sizeClasses =
    size === "xs"
      ? "px-2.5 py-1 text-xs rounded-lg"
      : size === "sm"
        ? "px-3 py-1.5 text-xs rounded-xl"
        : "px-3.5 py-2.5 text-sm rounded-xl";

  const surfaceClasses = inverted
    ? "border-white/20 bg-white/10 text-white hover:bg-white/20 focus:ring-white/30"
    : "border-blue-200 bg-white text-slate-900 hover:border-blue-400 hover:bg-blue-50/40 focus:border-blue-600 focus:ring-blue-600/20";

  return (
    <div
      ref={containerRef}
      className={`relative ${fullWidth ? "w-full" : "inline-block"} ${className}`}
    >
      <button
        type="button"
        aria-label={ariaLabel}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className={`flex w-full items-center justify-between gap-2 border font-semibold transition-all duration-150 focus:outline-none focus:ring-2 cursor-pointer ${sizeClasses} ${surfaceClasses} ${buttonClassName}`}
      >
        <span className="flex items-center gap-2 truncate">
          {icon && <span className="shrink-0">{icon}</span>}
          {prefixLabel && (
            <span
              className={`shrink-0 font-bold ${
                inverted ? "text-blue-200" : "text-blue-700"
              }`}
            >
              {prefixLabel}
            </span>
          )}
          {selected?.dotColor && (
            <span
              className="h-2.5 w-2.5 shrink-0 rounded-full ring-1 ring-black/10"
              style={{ backgroundColor: selected.dotColor }}
            />
          )}
          <span className="truncate">{selected ? selected.label : placeholder}</span>
        </span>
        <ChevronDown
          className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
            open ? "rotate-180" : ""
          } ${inverted ? "text-blue-200" : "text-slate-500"}`}
        />
      </button>

      {open && (
        <div
          role="listbox"
          aria-label={ariaLabel}
          className={`absolute z-50 mt-1.5 min-w-full w-max max-w-[min(20rem,90vw)] max-h-60 overflow-y-auto rounded-xl border border-blue-100 bg-white p-1.5 shadow-xl ring-1 ring-slate-900/5 animate-fade-in-up ${
            align === "right" ? "right-0" : "left-0"
          } ${fullWidth ? "w-full" : ""}`}
        >
          {options.length === 0 ? (
            <div className="px-3 py-2 text-xs text-slate-500">
              No options available
            </div>
          ) : (
            options.map((opt) => {
              const isSelected = opt.value === value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => {
                    onChange(opt.value);
                    setOpen(false);
                  }}
                  className={`flex w-full items-center justify-between gap-2.5 rounded-lg px-3 py-2 text-left transition-colors cursor-pointer ${
                    size === "xs" || size === "sm" ? "text-xs" : "text-sm"
                  } ${
                    isSelected
                      ? "bg-blue-50 text-blue-700 font-bold"
                      : "text-slate-700 font-medium hover:bg-blue-50/60 hover:text-blue-700"
                  }`}
                >
                  <span className="flex items-center gap-2 truncate">
                    {opt.dotColor && (
                      <span
                        className="h-2.5 w-2.5 shrink-0 rounded-full ring-1 ring-black/10"
                        style={{ backgroundColor: opt.dotColor }}
                      />
                    )}
                    <span className="truncate">{opt.label}</span>
                  </span>
                  {isSelected && (
                    <Check className="h-3.5 w-3.5 shrink-0 text-blue-600" />
                  )}
                </button>
              );
            })
          )}
        </div>
      )}
    </div>
  );
}
