"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import type { Command, PageSection } from "@/lib/commands";
import CommandPalette from "./CommandPalette";
import HelpDialog from "./HelpDialog";
import StatusLine from "./StatusLine";

type ShellContext = {
  sections: PageSection[];
  active: string | null;
  openPalette: () => void;
  openHelp: () => void;
  goTo: (id: string, opts?: { focus?: boolean }) => void;
};

const Ctx = createContext<ShellContext | null>(null);

export function useShell(): ShellContext {
  const c = useContext(Ctx);
  if (!c) throw new Error("useShell must be used inside <ManShell>");
  return c;
}

const SHORTCUTS_KEY = "kakon_ray:shortcuts";

function prefersReducedMotion(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** Collapsed entries (SKILLS) carry their anchor id on the <details>: open one when it is the target. */
function reveal(el: Element | null) {
  if (el instanceof HTMLDetailsElement) el.open = true;
}

function scrollPadding(): number {
  const v = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop);
  return Number.isFinite(v) ? v : 64;
}

/**
 * Client shell for a man page: tracks the section in view and reading progress,
 * wires keyboard shortcuts, and hosts the command line and help dialogs.
 */
export default function ManShell({
  page,
  sections,
  commands,
  children,
}: {
  page: string;
  sections: PageSection[];
  commands: Command[];
  children: ReactNode;
}) {
  const [active, setActive] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);
  const [shortcuts, setShortcuts] = useState(true);

  const dialogsOpen = useRef(false);
  dialogsOpen.current = paletteOpen || helpOpen;
  const shortcutsRef = useRef(shortcuts);
  shortcutsRef.current = shortcuts;

  useEffect(() => {
    if (localStorage.getItem(SHORTCUTS_KEY) === "off") setShortcuts(false);
  }, []);

  const toggleShortcuts = useCallback((on: boolean) => {
    setShortcuts(on);
    try {
      localStorage.setItem(SHORTCUTS_KEY, on ? "on" : "off");
    } catch {
      /* storage unavailable: keep the in-memory setting */
    }
  }, []);

  // Open a collapsed entry named in the URL (on load and on in-page links), and print every entry expanded.
  useEffect(() => {
    const fromHash = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      if (id) reveal(document.getElementById(id));
    };
    let opened: HTMLDetailsElement[] = [];
    const beforePrint = () => {
      opened = [...document.querySelectorAll<HTMLDetailsElement>("details:not([open])")];
      opened.forEach((d) => (d.open = true));
    };
    const afterPrint = () => {
      opened.forEach((d) => (d.open = false));
      opened = [];
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    window.addEventListener("beforeprint", beforePrint);
    window.addEventListener("afterprint", afterPrint);
    return () => {
      window.removeEventListener("hashchange", fromHash);
      window.removeEventListener("beforeprint", beforePrint);
      window.removeEventListener("afterprint", afterPrint);
    };
  }, []);

  // Section in view and reading progress.
  useEffect(() => {
    let frame = 0;
    const measure = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const y = window.scrollY;
      setProgress(max > 0 ? Math.min(100, Math.max(0, Math.round((y / max) * 100))) : 100);

      // A section is "current" once its heading reaches the spot where in-page links land it,
      // so short sections such as NAME still register after a jump.
      const line = scrollPadding() + 48;
      let current: string | null = null;
      for (const s of sections) {
        const el = document.getElementById(s.id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= line) current = s.id;
        else break;
      }
      if (max > 0 && y >= max - 2) current = sections[sections.length - 1]?.id ?? current;
      setActive(current);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [sections]);

  const goTo = useCallback((id: string, opts?: { focus?: boolean }) => {
    const el = document.getElementById(id);
    if (!el) return;
    reveal(el);
    el.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" });
    history.pushState(null, "", `#${id}`);
    if (opts?.focus) {
      const target = el.querySelector<HTMLElement>("[data-focus-target]") ?? el;
      target.focus({ preventScroll: true });
    }
  }, []);

  const step = useCallback(
    (dir: 1 | -1) => {
      const pad = scrollPadding();
      const tops = sections
        .map((s) => ({ id: s.id, top: document.getElementById(s.id)?.getBoundingClientRect().top }))
        .filter((t): t is { id: string; top: number } => typeof t.top === "number");
      const target =
        dir > 0 ? tops.find((t) => t.top > pad + 8) : [...tops].reverse().find((t) => t.top < pad - 8);
      if (target) goTo(target.id);
      else if (dir < 0) window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" });
    },
    [sections, goTo],
  );

  // Keyboard shortcuts. Single-key shortcuts can be switched off in the help dialog (WCAG 2.1.4).
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.isComposing) return;
      if ((e.ctrlKey || e.metaKey) && !e.altKey && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setHelpOpen(false);
        setPaletteOpen((o) => !o);
        return;
      }
      const t = e.target as HTMLElement | null;
      if (t?.closest("input, textarea, select, [contenteditable]:not([contenteditable='false'])")) return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (dialogsOpen.current || !shortcutsRef.current) return;

      const behavior: ScrollBehavior = prefersReducedMotion() ? "auto" : "smooth";
      switch (e.key) {
        case "/":
        case ":":
          setPaletteOpen(true);
          break;
        case "?":
          setHelpOpen(true);
          break;
        case "j":
        case "n":
          step(1);
          break;
        case "k":
        case "p":
          step(-1);
          break;
        case "g":
          window.scrollTo({ top: 0, behavior });
          break;
        case "G":
          window.scrollTo({ top: document.documentElement.scrollHeight, behavior });
          break;
        default:
          return;
      }
      e.preventDefault();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [step]);

  const openPalette = useCallback(() => {
    setHelpOpen(false);
    setPaletteOpen(true);
  }, []);
  const openHelp = useCallback(() => {
    setPaletteOpen(false);
    setHelpOpen(true);
  }, []);

  const value = useMemo<ShellContext>(
    () => ({ sections, active, openPalette, openHelp, goTo }),
    [sections, active, openPalette, openHelp, goTo],
  );

  const activeHeading = sections.find((s) => s.id === active)?.heading ?? null;

  return (
    <Ctx.Provider value={value}>
      {children}
      <StatusLine page={page} heading={activeHeading} progress={progress} onCommands={openPalette} onHelp={openHelp} />
      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        commands={commands}
        onHelp={openHelp}
        goTo={goTo}
      />
      <HelpDialog
        open={helpOpen}
        onClose={() => setHelpOpen(false)}
        shortcuts={shortcuts}
        onToggleShortcuts={toggleShortcuts}
      />
    </Ctx.Provider>
  );
}
