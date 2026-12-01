"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/components/providers/ThemeProvider";

/**
 * Light/dark toggle: a plain line icon in a quiet bordered circle (a sun
 * when the page is dark, a moon when it is light). A real switch for
 * assistive tech (role="switch", aria-checked = dark).
 */
export function ThemeSwitch() {
  const { theme, toggle } = useTheme();
  const dark = theme === "dark";
  return (
    <button
      type="button"
      role="switch"
      aria-checked={dark}
      aria-label="Dark theme"
      title={dark ? "Switch to light theme" : "Switch to dark theme"}
      className="tsw"
      onClick={toggle}
    >
      {dark ? <Sun size={18} strokeWidth={1.8} aria-hidden /> : <Moon size={18} strokeWidth={1.8} aria-hidden />}
    </button>
  );
}
