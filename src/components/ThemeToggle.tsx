"use client";

import { Moon, Sun } from "lucide-react";

export function ThemeToggle() {
  const toggleTheme = () => {
    const isDark = document.documentElement.classList.toggle("dark");
    try {
      localStorage.setItem("theme", isDark ? "dark" : "light");
    } catch {
      // Ignore storage errors in restricted environments
    }
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Toggle color theme"
      className="inline-flex h-11 w-11 items-center justify-center border border-hairline bg-surface text-muted transition-colors hover:border-ink hover:text-ink cursor-pointer md:h-9 md:w-9"
    >
      <Sun className="hidden h-4 w-4 dark:block" strokeWidth={1.6} />
      <Moon className="block h-4 w-4 dark:hidden" strokeWidth={1.6} />
    </button>
  );
}
