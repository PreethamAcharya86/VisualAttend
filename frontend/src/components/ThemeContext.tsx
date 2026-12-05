"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export type AppTheme = "blue" | "indigo" | "teal" | "dark";

export const THEME_OPTIONS: {
  id: AppTheme;
  label: string;
  swatch: string;
}[] = [
  { id: "blue", label: "Ocean Blue", swatch: "#2563eb" },
  { id: "indigo", label: "Royal Indigo", swatch: "#4f46e5" },
  { id: "teal", label: "Emerald Teal", swatch: "#0d9488" },
  { id: "dark", label: "Midnight Slate", swatch: "#0f172a" },
];

interface ThemeContextValue {
  theme: AppTheme;
  setTheme: (theme: AppTheme) => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: "blue",
  setTheme: () => {},
});

const STORAGE_KEY = "visualattend_theme";

function isValidTheme(val: string | null): val is AppTheme {
  return val === "blue" || val === "indigo" || val === "teal" || val === "dark";
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<AppTheme>("blue");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (isValidTheme(saved)) {
        setThemeState(saved);
        document.documentElement.setAttribute("data-theme", saved);
      } else {
        document.documentElement.setAttribute("data-theme", "blue");
      }
    } catch {
      document.documentElement.setAttribute("data-theme", "blue");
    }
  }, []);

  const setTheme = (nextTheme: AppTheme) => {
    setThemeState(nextTheme);
    document.documentElement.setAttribute("data-theme", nextTheme);
    try {
      window.localStorage.setItem(STORAGE_KEY, nextTheme);
    } catch {
      // ignore storage errors
    }
  };

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
