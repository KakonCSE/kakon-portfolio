import Link from "next/link";
import { certifications } from "@/content/certifications";
import { education } from "@/content/education";
import { domainFor } from "@/content/expertise";
import { projects } from "@/content/projects";
import { SITE_URL, description, person, sectionById } from "@/content/site";
import { buildCommands, mainSections } from "@/lib/commands";
import { monthYear, yearsSince } from "@/lib/format";
import Credentials from "@/components/man/Credentials";
import Hero from "@/components/man/Hero";
import History from "@/components/man/History";
import ManFooter from "@/components/man/ManFooter";
import Practices from "@/components/man/Practices";
import ProjectList from "@/components/man/ProjectList";
import { Cmd, ManStrip, Section } from "@/components/man/primitives";
import ManShell from "@/components/shell/ManShell";
import { HelpFlag } from "@/components/shell/ShellButtons";
import SideIndex from "@/components/shell/SideIndex";

const PAGE = `${person.handle}(${person.manSection})`;
const CAREER_START = "2018-08";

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
  const years = yearsSince(CAREER_START);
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
              <SynopsisLine flags={[{ flag: "--devops", id: "devops" }]} hint="devsecops, ci/cd, observability, fintech" />
              <SynopsisLine flags={[{ flag: "--networking", id: "networking" }]} hint="bgp, ospf, firewalls, vpn" />
              <SynopsisLine flags={[{ flag: "--platform", id: "platform" }]} hint="kubernetes, rke2, gpu" />
              <SynopsisLine flags={[{ flag: "--sysadmin", id: "sysadmin" }]} hint="linux, esxi, systemd" />
              <SynopsisLine flags={[{ flag: "--automation", id: "automation" }]} hint="terraform, packer, ansible" />
              <SynopsisLine
                flags={[
                  { flag: "--projects", id: "projects" },
                  { flag: "--history", id: "history" },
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
              I began my career in the network operations rooms of Bangladeshi ISPs and IIGs. Seven years of BGP and
              OSPF on Juniper, Cisco and MikroTik, DDoS and RTBH handling, and leading an NMC team taught me how
              production networks fail and how to restore them under pressure.
            </p>
            <p>
              Today I am a <em>{person.title}</em> at <em>{person.employer}</em>, working on production fintech
              infrastructure for banking clients: infrastructure as code, Kubernetes, DC and DR environments,
              observability and network security.
            </p>
            <p>
              I like automation that is repeatable, runbooks that someone else can follow at 3 a.m., and changes with a
              tested rollback. Because I come from networking, I can follow a problem from the application down to the
              packet path.
            </p>
            <dl className="kv kv-facts">
              <dt>role</dt>
              <dd>
                {person.title}, {person.employer}
              </dd>
              <dt>experience</dt>
              <dd>
                {years}+ years in infrastructure, since {monthYear(CAREER_START)}; seven of them in core networking
              </dd>
              <dt>focus</dt>
              <dd>IaC · Kubernetes · DC/DR · observability · network security</dd>
              <dt>location</dt>
              <dd>
                {person.location} ({person.timezone})
              </dd>
            </dl>
          </S>

          <S id="devops">
            <Practices domain={domainFor("devops")} />
          </S>
          <S id="networking">
            <Practices domain={domainFor("networking")} />
          </S>
          <S id="platform">
            <Practices domain={domainFor("platform")} />
          </S>
          <S id="sysadmin">
            <Practices domain={domainFor("sysadmin")} />
          </S>
          <S id="automation">
            <Practices domain={domainFor("automation")} />
          </S>

          <S id="projects">
            <ProjectList />
          </S>

          <S id="history">
            <History />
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
