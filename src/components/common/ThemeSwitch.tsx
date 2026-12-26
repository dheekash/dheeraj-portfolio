"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/components/providers/ThemeProvider";

/**
 * Light/dark toggle: a moon when the page is light, a sun when it is dark. The two icons
 * swap in CSS (".t-icon-swap" in globals.css), keyed on the page theme class.
 * A real switch for assistive tech (role="switch", aria-checked = dark).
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
      className="icon-btn"
      onClick={toggle}
    >
      <span className="t-icon-swap" aria-hidden="true">
        <span className="t-icon" data-icon="moon"><Moon size={18} strokeWidth={1.8} /></span>
        <span className="t-icon" data-icon="sun"><Sun size={18} strokeWidth={1.8} /></span>
      </span>
    </button>
  );
}
