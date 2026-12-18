import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { diagramArt, getProject, projects } from "@/content/projects";
import { SITE_URL, person } from "@/content/site";
import { buildCommands, type PageSection } from "@/lib/commands";
import ManFooter from "@/components/man/ManFooter";
import { Bullets, ManStrip, Section, Stack, StatusChip } from "@/components/man/primitives";
import ManShell from "@/components/shell/ManShell";
import SideIndex from "@/components/shell/SideIndex";

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  const url = `/projects/${p.slug}`;
  return {
    title: `${p.name} · ${p.slug}(7)`,
    description: p.summary,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: `${p.name} · ${person.name}`,
      description: p.summary,
      images: [{ url: "/og.png", width: 1200, height: 630, alt: `${p.slug}(7): ${p.name}` }],
    },
    twitter: { card: "summary_large_image", title: `${p.name} · ${person.name}`, description: p.summary },
  };
}

const SECTIONS: PageSection[] = [
  { id: "name", heading: "NAME", flag: "--name" },
  { id: "overview", heading: "OVERVIEW", flag: "--overview" },
  { id: "challenge", heading: "CHALLENGE", flag: "--challenge" },
  { id: "solution", heading: "SOLUTION", flag: "--solution" },
  { id: "architecture", heading: "ARCHITECTURE", flag: "--architecture" },
  { id: "technologies", heading: "TECHNOLOGIES", flag: "--technologies" },
  { id: "contribution", heading: "MY CONTRIBUTION", flag: "--contribution" },
  { id: "outcome", heading: "OUTCOME", flag: "--outcome" },
  { id: "see-also", heading: "SEE ALSO", flag: "--see-also" },
];

function jsonLd(slug: string, name: string, summary: string) {
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: name,
    description: summary,
    url: `${SITE_URL}/projects/${slug}`,
    author: { "@type": "Person", name: person.name, url: `${SITE_URL}/` },
  }).replace(/</g, "\\u003c");
}

export default async function ProjectPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();

  const idx = projects.findIndex((x) => x.slug === p.slug);
  const prev = projects[(idx - 1 + projects.length) % projects.length];
  const next = projects[(idx + 1) % projects.length];
  const upper = `${p.slug.toUpperCase()}(7)`;

  const commands = [
    ...SECTIONS.map((s) => ({
      id: `page:${s.id}`,
      command: `man ${p.slug} ${s.flag}`,
      label: s.heading.charAt(0) + s.heading.slice(1).toLowerCase(),
      href: `#${s.id}`,
      group: "this page" as const,
    })),
    ...buildCommands({ onHome: false, exclude: p.slug }),
  ];

  const cmd = (flag: string) => (
    <>
      man {p.slug} <span className="flag">{flag}</span>
    </>
  );
  const sec = (id: string) => {
    const s = SECTIONS.find((x) => x.id === id)!;
    return { id: s.id, heading: s.heading, command: cmd(s.flag) };
  };

  return (
    <ManShell page={`${p.slug}(7)`} sections={SECTIONS} commands={commands}>
      <ManStrip as="header" className="man-header" left={upper} center="Project Documentation" right={upper} />

      <div className="layout">
        <SideIndex title={`${p.slug}(7)`} />

        <main id="main" className="man doc" tabIndex={-1}>
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/">kakon_ray(8)</Link>
            <span className="dim"> / </span>
            <Link href="/#projects">projects</Link>
            <span className="dim"> / </span>
            <span aria-current="page">{p.slug}(7)</span>
          </nav>

          <header className="doc-head">
            <h1 className="doc-title">{p.name}</h1>
            <p className="doc-meta">
              {p.status.map((s) => (
                <StatusChip key={s.label} kind={s.kind}>
                  {s.label}
                </StatusChip>
              ))}
              <span>
                {p.org} <span className="dim">·</span> {p.period}
              </span>
            </p>
          </header>

          <Section {...sec("name")}>
            <p>
              <b>{p.slug}</b> — {p.summary}
            </p>
          </Section>

          <Section {...sec("overview")}>
            <p>{p.overview}</p>
          </Section>

          <Section {...sec("challenge")}>
            <p>{p.challenge}</p>
          </Section>

          <Section {...sec("solution")}>
            <Bullets items={p.solution} />
          </Section>

          <Section {...sec("architecture")}>
            <figure className="diagram">
              <pre role="img" aria-label={p.diagram.description} tabIndex={0}>
                {diagramArt(p)}
              </pre>
              <figcaption>{p.diagram.caption}</figcaption>
            </figure>
          </Section>

          <Section {...sec("technologies")}>
            <Stack items={p.technologies} />
          </Section>

          <Section {...sec("contribution")}>
            <Bullets items={p.contribution} />
          </Section>

          <Section {...sec("outcome")}>
            <Bullets items={p.outcome} />
          </Section>

          <Section {...sec("see-also")}>
            <p className="see-also">
              <Link href="/">
                <b>kakon_ray</b>(8)
              </Link>
              {projects
                .filter((x) => x.slug !== p.slug)
                .map((x) => (
                  <span key={x.slug}>
                    {", "}
                    <Link href={`/projects/${x.slug}`}>
                      <b>{x.slug}</b>(7)
                    </Link>
                  </span>
                ))}
            </p>
            <nav className="pager" aria-label="Other projects">
              {prev ? (
                <Link href={`/projects/${prev.slug}`} className="pager-link" rel="prev">
                  <span className="dim">← previous</span>
                  <span>{prev.name}</span>
                </Link>
              ) : null}
              {next ? (
                <Link href={`/projects/${next.slug}`} className="pager-link pager-next" rel="next">
                  <span className="dim">next →</span>
                  <span>{next.name}</span>
                </Link>
              ) : null}
            </nav>
          </Section>
        </main>
      </div>

      <ManFooter page={upper} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(p.slug, p.name, p.summary) }} />
    </ManShell>
  );
}
