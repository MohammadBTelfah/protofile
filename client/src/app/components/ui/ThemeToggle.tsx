"use client";

import { Moon, Sun } from "lucide-react";
import { toggleTheme } from "../../lib/theme";

// Both icons render; CSS shows the right one from <html data-theme>,
// so there is no flash or hydration mismatch.
export default function ThemeToggle({ label }: { label: string }) {
  return (
    <button type="button" className="theme-toggle" onClick={toggleTheme} aria-label={label}>
      <Moon size={16} strokeWidth={1.5} className="theme-moon" aria-hidden="true" />
      <Sun size={16} strokeWidth={1.5} className="theme-sun" aria-hidden="true" />
    </button>
  );
}
