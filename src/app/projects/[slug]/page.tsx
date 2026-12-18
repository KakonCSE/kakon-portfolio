import type { Metadata } from "next";
import { Fragment, type ReactNode } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  diagramArt,
  getProject,
  projects,
  type CaseStudy,
  type CaseStudyDiagram,
  type CaseStudyProject,
  type Project,
  type StandardProject,
} from "@/content/projects";
import { SITE_URL, person } from "@/content/site";
import { buildCommands, type PageSection } from "@/lib/commands";
import DcDrDiagram from "@/components/man/DcDrDiagram";
import OnboardingDiagram from "@/components/man/OnboardingDiagram";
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
  const name = p.metaTitle ?? p.name;
  return {
    title: `${name} · ${p.slug}(7)`,
    description: p.summary,
    keywords: p.technologies,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: `${name} · ${person.name}`,
      description: p.summary,
      images: [{ url: "/og.png", width: 1200, height: 630, alt: `${p.slug}(7): ${p.name}` }],
    },
    twitter: { card: "summary_large_image", title: `${name} · ${person.name}`, description: p.summary },
  };
}

const STANDARD_SECTIONS: PageSection[] = [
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

/** Optional case-study sections, in page order. `key` is the CaseStudy field that holds the bullets. */
const OPTIONAL_LISTS = [
  { id: "requirements", key: "requirements", heading: "INFRASTRUCTURE REQUIREMENTS" },
  { id: "challenges", key: "challenges", heading: "CHALLENGES" },
  { id: "primary-dc", key: "primary", heading: "PRIMARY DC" },
  { id: "dr", key: "dr", heading: "DISASTER RECOVERY" },
  { id: "security", key: "security", heading: "SECURITY AND FIREWALL" },
  { id: "ha", key: "ha", heading: "HIGH AVAILABILITY" },
] as const;

type OptionalId = (typeof OPTIONAL_LISTS)[number]["id"];

const DIAGRAMS: Record<CaseStudyDiagram, () => ReactNode> = {
  "dc-dr": DcDrDiagram,
  onboarding: OnboardingDiagram,
};

function isCaseStudy(p: Project): p is CaseStudyProject {
  return p.caseStudy !== undefined;
}

/** Case-study sections: the optional ones appear only when the case study has them. */
function caseStudySections(c: CaseStudy): PageSection[] {
  const opt = (id: OptionalId): PageSection[] => {
    const o = OPTIONAL_LISTS.find((x) => x.id === id)!;
    return c[o.key]?.length ? [{ id: o.id, heading: o.heading, flag: `--${o.id}` }] : [];
  };
  return [
    { id: "name", heading: "NAME", flag: "--name" },
    { id: "overview", heading: "OVERVIEW", flag: "--overview" },
    { id: "context", heading: "BUSINESS CONTEXT", flag: "--context" },
    ...opt("requirements"),
    ...opt("challenges"),
    { id: "architecture", heading: "ARCHITECTURE", flag: "--architecture" },
    ...opt("primary-dc"),
    ...opt("dr"),
    { id: "network", heading: c.security ? "NETWORK" : "NETWORK AND SECURITY", flag: "--network" },
    ...opt("security"),
    { id: "compute", heading: "SERVERS AND VIRTUALIZATION", flag: "--compute" },
    ...opt("ha"),
    { id: "role", heading: "MY ROLE", flag: "--role" },
    { id: "stack", heading: "TECHNICAL STACK", flag: "--stack" },
    { id: "outcomes", heading: "OUTCOMES", flag: "--outcomes" },
    { id: "see-also", heading: "SEE ALSO", flag: "--see-also" },
  ];
}

function sectionsFor(p: Project): PageSection[] {
  return isCaseStudy(p) ? caseStudySections(p.caseStudy) : STANDARD_SECTIONS;
}

function jsonLd(p: Project) {
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: p.metaTitle ?? p.name,
    name: p.name,
    description: p.summary,
    keywords: p.technologies.join(", "),
    url: `${SITE_URL}/projects/${p.slug}`,
    author: { "@type": "Person", name: person.name, url: `${SITE_URL}/` },
  }).replace(/</g, "\\u003c");
}

type SecFn = (id: string) => { id: string; heading: string; command: ReactNode };

function StandardBody({ p, sec }: { p: StandardProject; sec: SecFn }) {
  return (
    <>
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
    </>
  );
}

/** Long-form case study: business context, a drawn diagram, and a role section that separates my work from the team's and the wider project's. */
function CaseStudyBody({ p, sec }: { p: CaseStudyProject; sec: SecFn }) {
  const c = p.caseStudy;
  const Diagram = DIAGRAMS[c.diagram];
  const list = (id: OptionalId) => {
    const items = c[OPTIONAL_LISTS.find((x) => x.id === id)!.key];
    return items?.length ? (
      <Section {...sec(id)}>
        <Bullets items={items} />
      </Section>
    ) : null;
  };
  return (
    <>
      <Section {...sec("overview")}>
        <p>{p.overview}</p>
      </Section>

      <Section {...sec("context")}>
        {c.context.map((t) => (
          <p key={t}>{t}</p>
        ))}
      </Section>

      {list("requirements")}
      {list("challenges")}

      <Section {...sec("architecture")}>
        <Bullets items={c.architecture} />
        <Diagram />
      </Section>

      {list("primary-dc")}
      {list("dr")}

      <Section {...sec("network")}>
        <Bullets items={c.network} />
      </Section>

      {list("security")}

      <Section {...sec("compute")}>
        <Bullets items={c.compute} />
      </Section>

      {list("ha")}

      <Section {...sec("role")}>
        <div className="role">
          <div className="role-part role-mine">
            <h3 className="role-h">What I did</h3>
            <Bullets items={c.role.mine} />
          </div>
          {c.role.team?.length ? (
            <div className="role-part role-team">
              <h3 className="role-h">With the team</h3>
              {c.role.team.map((t) => (
                <p key={t}>{t}</p>
              ))}
            </div>
          ) : null}
          <div className="role-part">
            <h3 className="role-h">Outside my role</h3>
            {c.role.beyond.map((t) => (
              <p key={t}>{t}</p>
            ))}
          </div>
        </div>
      </Section>

      <Section {...sec("stack")}>
        <dl className="kv stack-groups">
          {c.stack.map((g) => (
            <Fragment key={g.group}>
              <dt>{g.group}</dt>
              <dd>
                <Stack items={g.items} label={g.group} />
              </dd>
            </Fragment>
          ))}
        </dl>
      </Section>

      <Section {...sec("outcomes")}>
        <Bullets items={c.outcomes} />
      </Section>
    </>
  );
}

export default async function ProjectPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();

  const idx = projects.findIndex((x) => x.slug === p.slug);
  const prev = projects[(idx - 1 + projects.length) % projects.length];
  const next = projects[(idx + 1) % projects.length];
  const upper = `${p.slug.toUpperCase()}(7)`;
  const SECTIONS = sectionsFor(p);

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
              {p.featured ? <StatusChip kind="featured">featured case study</StatusChip> : null}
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

          {isCaseStudy(p) ? <CaseStudyBody p={p} sec={sec} /> : <StandardBody p={p} sec={sec} />}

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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(p) }} />
    </ManShell>
  );
}
