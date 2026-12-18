import Link from "next/link";
import { certifications } from "@/content/certifications";
import { education } from "@/content/education";
import { domains } from "@/content/expertise";
import { projects } from "@/content/projects";
import { SITE_URL, description, person, sectionById } from "@/content/site";
import { buildCommands, mainSections } from "@/lib/commands";
import Credentials from "@/components/man/Credentials";
import Hero from "@/components/man/Hero";
import History from "@/components/man/History";
import ManFooter from "@/components/man/ManFooter";
import ProjectList from "@/components/man/ProjectList";
import Skills from "@/components/man/Skills";
import { Cmd, ManStrip, Section } from "@/components/man/primitives";
import ManShell from "@/components/shell/ManShell";
import { HelpFlag } from "@/components/shell/ShellButtons";
import SideIndex from "@/components/shell/SideIndex";

const PAGE = `${person.handle}(${person.manSection})`;

/** Joins facts with " · ", gluing each dot to the item before it so a wrapped line never starts with one. */
function facts(items: string[]): string {
  return items.join("\u00a0· ");
}

function S({ id, children }: { id: string; children: React.ReactNode }) {
  const s = sectionById(id);
  return (
    <Section id={s.id} heading={s.heading} command={<Cmd flag={s.flag} />}>
      {children}
    </Section>
  );
}

function SynopsisLine({ flags, hint }: { flags: { flag: string; id: string }[]; hint?: string }) {
  return (
    <p>
      <b>{person.handle}</b>{" "}
      {flags.map((f, i) => (
        <span key={f.id}>
          {i > 0 ? <span className="dim"> | </span> : null}
          <a href={`#${f.id}`} className="flag">
            {f.flag}
          </a>
        </span>
      ))}
      {hint ? <span className="dim"> [{hint} ...]</span> : null}
    </p>
  );
}

function jsonLd() {
  const ld = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: `${SITE_URL}/`,
    name: `${person.name} · ${person.title}`,
    description,
    mainEntity: {
      "@type": "Person",
      name: person.name,
      jobTitle: person.title,
      worksFor: { "@type": "Organization", name: person.employer },
      address: { "@type": "PostalAddress", addressCountry: "BD" },
      email: `mailto:${person.email}`,
      url: `${SITE_URL}/`,
      sameAs: [person.links.linkedin, person.links.github],
      alumniOf: education.map((e) => ({ "@type": "EducationalOrganization", name: e.institution })),
      knowsAbout: ["Kubernetes", "Terraform", "Ansible", "Infrastructure as Code", "BGP", "OSPF", "Linux", "Observability", "Disaster recovery"],
      hasCredential: certifications.map((c) => ({
        "@type": "EducationalOccupationalCredential",
        name: c.name,
        credentialCategory: "certification",
        recognizedBy: { "@type": "Organization", name: c.issuer },
        ...(c.issued ? { dateCreated: c.issued } : {}),
        ...(c.expires ? { expires: c.expires } : {}),
        ...(c.verify && !c.verify.lookup ? { url: c.verify.url } : {}),
      })),
    },
  };
  return JSON.stringify(ld).replace(/</g, "\\u003c");
}

export default function Home() {
  return (
    <ManShell page={PAGE} sections={mainSections} commands={buildCommands({ onHome: true })}>
      <ManStrip as="header" className="man-header" left="KAKON_RAY(8)" center="System Manager's Manual" right="KAKON_RAY(8)" />

      <div className="layout">
        <SideIndex title="INDEX" />

        <main id="main" className="man" tabIndex={-1}>
          <Hero />

          <S id="name">
            <p>
              <b>{person.handle}</b> — {person.name}, {person.title}. Infrastructure, platform and network engineering,
              based in {person.location}.
            </p>
          </S>

          <S id="synopsis">
            <div className="synopsis">
              <SynopsisLine
                flags={[
                  { flag: "--projects", id: "projects" },
                  { flag: "--history", id: "history" },
                ]}
              />
              {domains.map((d) => (
                <SynopsisLine key={d.id} flags={[{ flag: `--${d.id}`, id: d.id }]} hint={d.hint} />
              ))}
              <SynopsisLine
                flags={[
                  { flag: "--certifications", id: "certifications" },
                  { flag: "--education", id: "education" },
                ]}
              />
              <p>
                <b>{person.handle}</b>{" "}
                <a href="#contact" className="flag">
                  --contact
                </a>
                <span className="dim"> | </span>
                <a href="#see-also" className="flag">
                  --see-also
                </a>{" "}
                <span className="dim">[</span>
                <HelpFlag />
                <span className="dim">]</span>
              </p>
            </div>
            <p className="hint">
              Every flag is a link. Press <kbd>/</kbd> to open the command line, or <kbd>?</kbd> for keyboard shortcuts.
            </p>
          </S>

          <S id="description">
            <p>
              I build and operate production infrastructure with a focus on DevOps, automation, and platform
              reliability.
            </p>
            <p>
              Currently a <em>{person.title}</em> at <em>{person.employer}</em>, I work across Kubernetes, Infrastructure
              as Code, CI/CD, Linux systems, observability, and security, supporting production fintech workloads and
              enterprise infrastructure across Data Center and Disaster Recovery environments.
            </p>
            <p>
              My engineering experience spans the full infrastructure stack—from network architecture and security to
              server provisioning, container orchestration, deployment automation, and operational monitoring. Having
              worked extensively in ISP and IIG network operations, I bring a strong understanding of how systems
              communicate, how infrastructure fails, and how to restore services under pressure.
            </p>
            <p>
              I focus on building infrastructure that is automated, observable, secure, resilient, and
              repeatable—systems that teams can confidently deploy, operate, and maintain.
            </p>
            <dl className="kv kv-facts">
              <dt>role</dt>
              <dd>{facts([person.title, person.employer])}</dd>
              <dt>experience</dt>
              <dd>8+ years of combined experience across infrastructure engineering and operations</dd>
              <dt>focus</dt>
              <dd>
                {facts([
                  "DevOps",
                  "Platform Engineering",
                  "Kubernetes",
                  "Infrastructure as Code",
                  "CI/CD",
                  "Automation",
                  "Observability",
                ])}
              </dd>
              <dt>expertise</dt>
              <dd>{facts(["Production Infrastructure", "Linux", "DC/DR", "High Availability", "Network Security"])}</dd>
              <dt>foundation</dt>
              <dd>{facts(["Core Networking", "Routing", "Switching", "Infrastructure Operations"])}</dd>
              <dt>location</dt>
              <dd>
                {person.location} ({person.timezone})
              </dd>
            </dl>
          </S>

          <S id="projects">
            <ProjectList />
          </S>

          <S id="history">
            <History />
          </S>

          <S id="skills">
            <Skills />
          </S>

          <S id="certifications">
            <Credentials />
          </S>

          <S id="education">
            <ol className="edu">
              {education.map((e) => (
                <li key={e.degree}>
                  <div className="job-head">
                    <h3 className="job-role">{e.degree}</h3>
                    <span className="job-period">{e.year}</span>
                  </div>
                  <p className="edu-meta">
                    <span className="job-org">{e.institution}</span> <span className="dim">·</span> {e.result}
                  </p>
                </li>
              ))}
            </ol>
          </S>

          <S id="contact">
            <dl className="kv">
              <dt>location</dt>
              <dd>
                {person.location} ({person.timezone})
              </dd>
              <dt>email</dt>
              <dd>
                <a href={`mailto:${person.email}`}>{person.email}</a>
              </dd>
              <dt>linkedin</dt>
              <dd>
                <a href={person.links.linkedin} rel="me noopener noreferrer" target="_blank">
                  linkedin.com/in/imkakon<span className="sr-only"> (opens in a new tab)</span>
                </a>
              </dd>
              <dt>github</dt>
              <dd>
                <a href={person.links.github} rel="me noopener noreferrer" target="_blank">
                  github.com/KakonCSE<span className="sr-only"> (opens in a new tab)</span>
                </a>
              </dd>
            </dl>
          </S>

          <S id="see-also">
            <p className="see-also">
              {projects.map((p, i) => (
                <span key={p.slug}>
                  {i > 0 ? ", " : null}
                  <Link href={`/projects/${p.slug}`}>
                    <b>{p.slug}</b>(7)
                  </Link>
                </span>
              ))}
              ,{" "}
              <a href={person.links.linkedin} rel="me noopener noreferrer" target="_blank">
                <b>linkedin</b>(1)
              </a>
              ,{" "}
              <a href={person.links.github} rel="me noopener noreferrer" target="_blank">
                <b>github</b>(1)
              </a>
            </p>
          </S>
        </main>
      </div>

      <ManFooter page="KAKON_RAY(8)" />

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd() }} />
    </ManShell>
  );
}
