"use client";

import { useShell } from "./ManShell";

/** Wide-screen section index. The entry for the section in view is highlighted. */
export default function SideIndex({ title }: { title: string }) {
  const { sections, active } = useShell();
  return (
    <nav className="index" aria-label="Sections" data-print="hide">
      <p className="index-title">{title}</p>
      <ol>
        {sections.map((s) => (
          <li key={s.id}>
            <a href={`#${s.id}`} aria-current={active === s.id ? "location" : undefined} title={s.heading}>
              {s.flag}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
