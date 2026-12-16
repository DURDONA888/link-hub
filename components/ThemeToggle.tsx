"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "./ThemeProvider";

export function ThemeToggle() {
  const { theme, toggleTheme, mounted } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Yorug' rejimga o'tish" : "Qorong'i rejimga o'tish"}
      title={isDark ? "Yorug' rejim" : "Qorong'i rejim"}
      className="glass-pill group inline-flex h-10 items-center gap-2 rounded-full px-3.5 text-xs font-medium text-slate-700 transition-all duration-200 hover:scale-105 hover:bg-white/90 active:scale-95 dark:text-slate-200 dark:hover:bg-white/15"
    >
      <span className="relative flex h-4 w-4 items-center justify-center">
        {mounted ? (
          isDark ? (
            <Sun className="h-4 w-4 text-amber-400 transition-transform duration-300 group-hover:rotate-45" />
          ) : (
            <Moon className="h-4 w-4 text-indigo-600 transition-transform duration-300 group-hover:-rotate-12" />
          )
        ) : (
          <Sun className="h-4 w-4 opacity-0" />
        )}
      </span>
      <span className="hidden sm:inline">
        {mounted ? (isDark ? "Yorug'" : "Qorong'i") : "Mavzu"}
      </span>
    </button>
  );
}
