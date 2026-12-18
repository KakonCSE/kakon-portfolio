/**
 * Identity, contact details and the man-page section map.
 *
 * Every value here is public on the site. Keep it to verified facts only
 * (see the content-verification report kept outside this repository).
 */

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://kakonray.vercel.app").replace(/\/$/, "");

export const person = {
  name: "Kakon Ray",
  handle: "kakon_ray",
  manSection: 8,
  title: "DevOps Engineer III",
  employer: "Polygon Technology",
  positioning: [
    "Infrastructure Engineering",
    "Platform Engineering",
    "Cloud-Native Systems",
    "Network Engineering",
    "Automation",
  ],
  tagline: "Engineering Reliable Infrastructure. Automating Complexity. Building Resilient Platforms.",
  intro:
    "I work across network engineering, Linux infrastructure, DevOps automation, Kubernetes platforms, and production fintech infrastructure.",
  location: "Bangladesh",
  timezone: "GMT+6",
  email: "kakondevops@gmail.com",
  links: {
    linkedin: "https://www.linkedin.com/in/imkakon/",
    github: "https://github.com/KakonCSE",
  },
} as const;

export const description =
  "Kakon Ray, DevOps Engineer III. Infrastructure as code, Kubernetes, DC/DR, observability and core networking (BGP/OSPF) for production fintech infrastructure.";

export type SectionDef = {
  /** DOM id and URL fragment. */
  id: string;
  /** Man-page style heading. */
  heading: string;
  /** CLI flag that navigates to it. */
  flag: string;
  /** Short hint shown in SYNOPSIS and the command palette. */
  hint?: string;
};

export const sections: SectionDef[] = [
  { id: "name", heading: "NAME", flag: "--name" },
  { id: "synopsis", heading: "SYNOPSIS", flag: "--synopsis" },
  { id: "description", heading: "DESCRIPTION", flag: "--description", hint: "about" },
  { id: "devops", heading: "DEVOPS", flag: "--devops", hint: "devsecops, ci/cd, observability, fintech" },
  { id: "networking", heading: "NETWORKING", flag: "--networking", hint: "bgp, ospf, firewalls, vpn" },
  { id: "platform", heading: "PLATFORM ENGINEERING", flag: "--platform", hint: "kubernetes, rke2, gpu" },
  { id: "sysadmin", heading: "SYSTEM ADMINISTRATION", flag: "--sysadmin", hint: "linux, esxi, systemd" },
  { id: "automation", heading: "AUTOMATION", flag: "--automation", hint: "terraform, packer, ansible" },
  { id: "projects", heading: "PROJECTS", flag: "--projects", hint: "case studies" },
  { id: "history", heading: "HISTORY", flag: "--history", hint: "experience" },
  { id: "certifications", heading: "CERTIFICATIONS", flag: "--certifications", hint: "licenses, courses" },
  { id: "education", heading: "EDUCATION", flag: "--education" },
  { id: "contact", heading: "CONTACT", flag: "--contact" },
  { id: "see-also", heading: "SEE ALSO", flag: "--see-also" },
];

export function sectionById(id: string): SectionDef {
  const s = sections.find((x) => x.id === id);
  if (!s) throw new Error(`Unknown section: ${id}`);
  return s;
}
