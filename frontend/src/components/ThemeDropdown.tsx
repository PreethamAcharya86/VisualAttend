"use client";

import React from "react";
import { Palette } from "lucide-react";
import { AppTheme, THEME_OPTIONS, useTheme } from "@/components/ThemeContext";
import { CustomSelect } from "@/components/CustomSelect";

interface ThemeDropdownProps {
  inverted?: boolean;
  fullWidth?: boolean;
}

export function ThemeDropdown({
  inverted = false,
  fullWidth = false,
}: ThemeDropdownProps) {
  const { theme, setTheme } = useTheme();

  return (
    <CustomSelect
      ariaLabel="Select website theme"
      value={theme}
      onChange={(val) => setTheme(val as AppTheme)}
      size="sm"
      prefixLabel="Theme:"
      inverted={inverted}
      fullWidth={fullWidth}
      align={fullWidth ? "left" : "right"}
      icon={
        <Palette
          className={`h-3.5 w-3.5 ${
            inverted ? "text-blue-200" : "text-blue-600"
          }`}
        />
      }
      buttonClassName={
        inverted ? "" : "bg-blue-50/80 hover:bg-blue-100/80 border-blue-200"
      }
      options={THEME_OPTIONS.map((opt) => ({
        value: opt.id,
        label: opt.label,
        dotColor: opt.swatch,
      }))}
    />
  );
}
