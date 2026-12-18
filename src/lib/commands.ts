import { domains } from "@/content/expertise";
import { projects } from "@/content/projects";
import { person, sections } from "@/content/site";
import { sentenceCase } from "./format";

/**
 * Commands for the command line (palette). These are navigation shortcuts named like CLI flags.
 * Nothing is executed: each command opens a section, a project page or an external link.
 */
export type Command = {
  id: string;
  command: string;
  label: string;
  href: string;
  group: "this page" | "sections" | "topics" | "projects" | "links" | "help";
  keywords?: string;
  external?: boolean;
  action?: "help";
  /** Only listed when the visitor is searching. */
  searchOnly?: boolean;
};

export type PageSection = { id: string; heading: string; flag: string };

export const mainSections: PageSection[] = sections.map(({ id, heading, flag }) => ({ id, heading, flag }));

/**
 * @param onHome   true on the main page, where section links are in-page fragments
 * @param exclude  project slug to leave out (the current project page)
 */
export function buildCommands({ onHome, exclude }: { onHome: boolean; exclude?: string }): Command[] {
  const base = onHome ? "" : "/";
  const out: Command[] = [];

  for (const s of sections) {
    out.push({
      id: `sec:${s.id}`,
      command: `${person.handle} ${s.flag}`,
      label: s.hint ? `${sentenceCase(s.heading)} · ${s.hint}` : sentenceCase(s.heading),
      href: `${base}#${s.id}`,
      group: "sections",
      keywords: s.hint,
    });
    // The skill groups live inside SKILLS; list each one right after it.
    if (s.id === "skills") {
      for (const d of domains) {
        out.push({
          id: `sec:${d.id}`,
          command: `${person.handle} --${d.id}`,
          label: `${d.title} · ${d.hint}`,
          href: `${base}#${d.id}`,
          group: "sections",
          keywords: d.hint,
        });
      }
    }
  }

  for (const d of domains) {
    for (const p of d.practices) {
      out.push({
        id: `topic:${p.id}`,
        command: `${person.handle} --${d.id} ${p.id}`,
        label: p.title,
        href: `${base}#${p.id}`,
        group: "topics",
        keywords: `${p.stack.join(" ")} ${p.title}`,
        searchOnly: true,
      });
    }
  }

  for (const p of projects) {
    if (p.slug === exclude) continue;
    out.push({
      id: `man:${p.slug}`,
      command: `man ${p.slug}`,
      label: p.name,
      href: `/projects/${p.slug}`,
      group: "projects",
      keywords: `${p.technologies.join(" ")} ${p.summary}`,
    });
  }

  out.push(
    {
      id: "link:linkedin",
      command: "open linkedin",
      label: "linkedin.com/in/imkakon",
      href: person.links.linkedin,
      group: "links",
      external: true,
    },
    {
      id: "link:github",
      command: "open github",
      label: "github.com/KakonCSE",
      href: person.links.github,
      group: "links",
      external: true,
    },
    {
      id: "link:email",
      command: "mail",
      label: person.email,
      href: `mailto:${person.email}`,
      group: "links",
      keywords: "email contact",
    },
    {
      id: "help",
      command: `${person.handle} --help`,
      label: "Keyboard shortcuts",
      href: "#",
      group: "help",
      action: "help",
      keywords: "keys shortcuts keyboard",
    },
  );

  return out;
}
