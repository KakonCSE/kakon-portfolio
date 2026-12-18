"use client";

import type { ReactNode } from "react";
import { useShell } from "./ManShell";

/** Opens the keyboard help, styled as an inline `--help` flag. */
export function HelpFlag() {
  const { openHelp } = useShell();
  return (
    <button type="button" className="flag-btn" onClick={openHelp}>
      --help
    </button>
  );
}

/** Opens the command line. */
export function CommandLineButton({ children, className }: { children: ReactNode; className?: string }) {
  const { openPalette } = useShell();
  return (
    <button type="button" className={className ?? "btn"} onClick={openPalette} aria-keyshortcuts="/ Control+K">
      {children}
    </button>
  );
}
