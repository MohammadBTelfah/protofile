"use client";

import { useSyncExternalStore } from "react";
import { Search } from "lucide-react";
import { OPEN_PALETTE } from "./CommandPalette";

// Header button that shows the shortcut and opens the command menu.
export default function PaletteButton({ label }: { label: string }) {
  // "Ctrl K" on the server, "⌘K" after hydration on Apple devices.
  const isMac = useSyncExternalStore(
    () => () => {},
    () => /Mac|iPhone|iPad/.test(navigator.platform),
    () => false
  );

  return (
    <button
      type="button"
      className="palette-button"
      onClick={() => window.dispatchEvent(new Event(OPEN_PALETTE))}
      aria-label={label}
      aria-keyshortcuts={isMac ? "Meta+K" : "Control+K"}
    >
      <Search size={15} strokeWidth={1.5} aria-hidden="true" />
      <kbd>{isMac ? "⌘K" : "Ctrl K"}</kbd>
    </button>
  );
}
