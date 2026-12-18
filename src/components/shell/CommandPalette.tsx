"use client";

import { useCallback, useEffect, useId, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { usePathname, useRouter } from "next/navigation";
import type { Command } from "@/lib/commands";

const HISTORY_KEY = "kakon_ray:history";
const HISTORY_MAX = 5;

const GROUP_ORDER: Command["group"][] = ["this page", "sections", "topics", "projects", "links", "help"];

function readHistory(): string[] {
  try {
    const v = JSON.parse(localStorage.getItem(HISTORY_KEY) ?? "[]");
    return Array.isArray(v) ? v.filter((x): x is string => typeof x === "string") : [];
  } catch {
    return [];
  }
}

function writeHistory(ids: string[]) {
  try {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(ids.slice(0, HISTORY_MAX)));
  } catch {
    /* storage unavailable */
  }
}

/** Strip a leading "kakon_ray", "man" or "open" and leading dashes, so "--devops" and "devops" both match. */
function tokens(query: string): string[] {
  return query
    .toLowerCase()
    .replace(/^\s*(kakon_ray|man|open)\b/, "")
    .split(/\s+/)
    .map((t) => t.replace(/^-+/, ""))
    .filter(Boolean);
}

type Row = { key: string; cmd: Command; group: string };

export default function CommandPalette({
  open,
  onClose,
  commands,
  onHelp,
  goTo,
}: {
  open: boolean;
  onClose: () => void;
  commands: Command[];
  onHelp: () => void;
  goTo: (id: string, opts?: { focus?: boolean }) => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);
  const [history, setHistory] = useState<string[]>([]);
  const router = useRouter();
  const pathname = usePathname();
  const uid = useId();

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (open && !d.open) {
      setQuery("");
      setSelected(0);
      setHistory(readHistory());
      d.showModal();
      inputRef.current?.focus();
    } else if (!open && d.open) {
      d.close();
    }
  }, [open]);

  const rows = useMemo<Row[]>(() => {
    const t = tokens(query);
    if (t.length === 0) {
      const recent = history
        .map((id) => commands.find((c) => c.id === id))
        .filter((c): c is Command => Boolean(c))
        .map((cmd) => ({ key: `recent:${cmd.id}`, cmd, group: "recent" }));
      const recentIds = new Set(recent.map((r) => r.cmd.id));
      const rest = GROUP_ORDER.flatMap((g) =>
        commands
          .filter((c) => c.group === g && !c.searchOnly && !recentIds.has(c.id))
          .map((cmd) => ({ key: cmd.id, cmd, group: g as string })),
      );
      return [...recent, ...rest];
    }
    const scored = commands
      .map((cmd) => {
        const hay = `${cmd.command} ${cmd.label} ${cmd.keywords ?? ""}`.toLowerCase();
        if (!t.every((x) => hay.includes(x))) return null;
        const bare = cmd.command.toLowerCase().replace(/^(kakon_ray|man|open)\s+/, "").replace(/^-+/, "");
        const first = t[0] ?? "";
        const score = bare.startsWith(first) ? 0 : cmd.label.toLowerCase().includes(first) ? 1 : 2;
        return { cmd, score };
      })
      .filter((x): x is { cmd: Command; score: number } => x !== null)
      .sort((a, b) => a.score - b.score || GROUP_ORDER.indexOf(a.cmd.group) - GROUP_ORDER.indexOf(b.cmd.group));
    return scored.map(({ cmd }) => ({ key: cmd.id, cmd, group: "matches" }));
  }, [query, commands, history]);

  useEffect(() => {
    setSelected(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    document.getElementById(`${uid}-opt-${selected}`)?.scrollIntoView({ block: "nearest" });
  }, [selected, open, uid]);

  const run = useCallback(
    (cmd: Command) => {
      const next = [cmd.id, ...readHistory().filter((id) => id !== cmd.id)];
      writeHistory(next);
      onClose();

      if (cmd.action === "help") {
        onHelp();
        return;
      }
      if (cmd.external) {
        window.open(cmd.href, "_blank", "noopener,noreferrer");
        return;
      }
      if (cmd.href.startsWith("mailto:")) {
        window.location.href = cmd.href;
        return;
      }
      const [path = "", hash] = cmd.href.split("#");
      if (hash && (path === "" || path === pathname)) {
        // Wait for the dialog to hand focus back before moving it to the section.
        requestAnimationFrame(() => goTo(hash, { focus: true }));
        return;
      }
      router.push(cmd.href);
    },
    [onClose, onHelp, goTo, pathname, router],
  );

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelected((s) => (rows.length ? (s + 1) % rows.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelected((s) => (rows.length ? (s - 1 + rows.length) % rows.length : 0));
    } else if (e.key === "Home" && e.ctrlKey) {
      setSelected(0);
    } else if (e.key === "End" && e.ctrlKey) {
      setSelected(Math.max(0, rows.length - 1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      const row = rows[selected];
      if (row) run(row.cmd);
    }
  };

  // Group consecutive rows for rendering, keeping a flat index for keyboard selection.
  const groups: { name: string; items: { row: Row; index: number }[] }[] = [];
  rows.forEach((row, index) => {
    const last = groups[groups.length - 1];
    if (last && last.name === row.group) last.items.push({ row, index });
    else groups.push({ name: row.group, items: [{ row, index }] });
  });

  const listId = `${uid}-list`;

  return (
    <dialog
      ref={dialogRef}
      className="palette"
      aria-label="Command line"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
    >
      <div className="pal-input-row">
        <label htmlFor={`${uid}-input`} className="pal-ps">
          kakon_ray
        </label>
        <input
          ref={inputRef}
          id={`${uid}-input`}
          className="pal-input"
          type="text"
          role="combobox"
          aria-expanded="true"
          aria-controls={listId}
          aria-autocomplete="list"
          aria-activedescendant={rows.length ? `${uid}-opt-${selected}` : undefined}
          aria-describedby={`${uid}-help`}
          placeholder="--section, topic or project"
          autoComplete="off"
          autoCapitalize="off"
          autoCorrect="off"
          spellCheck={false}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={onKeyDown}
        />
        <button type="button" className="pal-close" onClick={onClose} aria-label="Close command line">
          esc
        </button>
      </div>

      <div className="pal-scroll">
        <ul id={listId} role="listbox" aria-label="Commands" className="pal-list">
          {groups.map((g) => (
            <li key={g.name} role="presentation">
              <div className="pal-group" id={`${uid}-g-${g.name.replace(/\s+/g, "-")}`} role="presentation">
                {g.name}
              </div>
              <ul role="group" aria-labelledby={`${uid}-g-${g.name.replace(/\s+/g, "-")}`} className="pal-sub">
                {g.items.map(({ row, index }) => (
                  <li
                    key={row.key}
                    id={`${uid}-opt-${index}`}
                    role="option"
                    aria-selected={index === selected}
                    className="pal-item"
                    onMouseMove={() => index !== selected && setSelected(index)}
                    onClick={() => run(row.cmd)}
                  >
                    <span className="pal-cmd">{row.cmd.command}</span>
                    <span className="pal-label">{row.cmd.label}</span>
                    {row.cmd.external ? (
                      <span className="pal-ext" aria-hidden="true">
                        ↗
                      </span>
                    ) : null}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
        {rows.length === 0 ? <p className="pal-empty">No section, topic or project matches “{query.trim()}”.</p> : null}
      </div>

      <p className="sr-only" aria-live="polite">
        {rows.length === 1 ? "1 result" : `${rows.length} results`}
      </p>

      <div className="pal-foot" id={`${uid}-help`}>
        <span>
          <kbd>↑</kbd> <kbd>↓</kbd> select
        </span>
        <span>
          <kbd>enter</kbd> open
        </span>
        <span>
          <kbd>esc</kbd> close
        </span>
        <span className="pal-foot-r">recent commands are kept in this browser only</span>
      </div>
    </dialog>
  );
}
