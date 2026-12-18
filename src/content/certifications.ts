/**
 * Licenses, certifications and courses.
 *
 * `kind: "certification"` is for credentials issued by the vendor or certifying body after an exam.
 * `kind: "course"` is for training-provider completion certificates. Keep the two apart.
 *
 * Never invent a name, date, credential ID or URL. Leave a field out when it is not known;
 * the UI omits empty fields. To import from a LinkedIn data export, run:
 *   npm run certs:linkedin -- path/to/Certifications.csv
 */

import { isPast } from "@/lib/format";

export type Credential = {
  id: string;
  /** Short code shown large, e.g. "RHCSA". */
  code: string;
  /** Full credential name. */
  name: string;
  issuer: string;
  /** Two-letter monogram used in place of a logo. */
  mark: string;
  kind: "certification" | "course";
  /** ISO date: YYYY-MM-DD or YYYY-MM. */
  issued?: string;
  expires?: string;
  credentialId?: { label: string; value: string };
  verify?: {
    url: string;
    /** Host shown in the link text. */
    host: string;
    /** True when the page is a lookup form rather than a direct credential page. */
    lookup?: boolean;
  };
};

export const credentials: Credential[] = [
  {
    id: "rhcsa",
    code: "RHCSA",
    name: "Red Hat Certified System Administrator",
    issuer: "Red Hat",
    mark: "RH",
    kind: "certification",
    issued: "2026-03-04",
    credentialId: { label: "Certification ID", value: "260-027-966" },
    verify: { url: "https://www.credly.com/badges/24d78260-5d06-4f72-955b-1d3456824f14", host: "credly.com" },
  },
  {
    id: "jncia-junos",
    code: "JNCIA-Junos",
    name: "Juniper Networks Certified Associate, Junos",
    issuer: "Juniper Networks",
    mark: "JN",
    kind: "certification",
    issued: "2024-11-29",
    credentialId: { label: "Verification code", value: "95215fb047794453b6a62566edb6fc89" },
    verify: { url: "https://cp.certmetrics.com/juniper/en/public/verify/credential", host: "certmetrics.com", lookup: true },
  },
  {
    id: "mtcre",
    code: "MTCRE",
    name: "MikroTik Certified Routing Engineer",
    issuer: "MikroTik",
    mark: "MT",
    kind: "certification",
    issued: "2023-09-23",
    expires: "2026-09-23",
    credentialId: { label: "Certificate no.", value: "2309RE3363" },
    verify: { url: "https://mikrotik.com/certificates", host: "mikrotik.com", lookup: true },
  },
  {
    id: "cnpilot",
    code: "cnPilot",
    name: "cnPilot Certified",
    issuer: "Cambium Networks",
    mark: "CN",
    kind: "certification",
    issued: "2023-07-09",
    expires: "2025-07-09",
    credentialId: { label: "Certificate no.", value: "C28895" },
  },
  {
    id: "mtcna",
    code: "MTCNA",
    name: "MikroTik Certified Network Associate",
    issuer: "MikroTik",
    mark: "MT",
    kind: "certification",
    // Not on the certificate itself: the number's YYMM prefix (2302) dates it to February 2023, the same pattern as
    // MTCRE (2309 = 2023-09), and MikroTik certificates are valid for three years, as MTCRE's recorded expiry shows.
    expires: "2026-02",
    credentialId: { label: "Certificate no.", value: "2302NA3589" },
    verify: { url: "https://mikrotik.com/certificates", host: "mikrotik.com", lookup: true },
  },

  // Courses and training (completion certificates from training providers).
  {
    // KodeKloud course-completion certificate. This is not the CNCF CKA exam credential.
    id: "kodekloud-cka-course",
    code: "CKA course",
    name: "Certified Kubernetes Administrator (CKA) course",
    issuer: "KodeKloud",
    mark: "KK",
    kind: "course",
    issued: "2026-02-12",
    credentialId: { label: "Certificate ID", value: "eed8f348-0b94-48c8-aded-be9d77276e53" },
  },
  {
    id: "apisec-fundamentals",
    code: "API Security",
    name: "API Security Fundamentals '25",
    issuer: "APIsec University",
    mark: "AU",
    kind: "course",
    issued: "2025-04-06",
    verify: { url: "https://www.credly.com/badges/1438a07a-b3b4-4ebe-b239-c712c9e08006", host: "credly.com" },
  },
  {
    id: "poridhi-aws-devops",
    code: "AWS & DevOps",
    name: "Mastering AWS and DevOps",
    issuer: "Poridhi.io",
    mark: "PO",
    kind: "course",
  },
  {
    id: "seip-sacm",
    code: "SACM",
    name: "Server Administration and Cloud Management",
    issuer: "SEIP · BITM",
    mark: "BI",
    kind: "course",
    credentialId: { label: "Certificate no.", value: "1/SACM/DHK-1/0014" },
  },
  {
    id: "ccnp-encor-course",
    code: "CCNP ENCOR",
    name: "CCNP Enterprise (350-401 ENCOR) course",
    issuer: "Network Jagat",
    mark: "NJ",
    kind: "course",
  },
  {
    id: "ccna-course",
    code: "CCNA",
    name: "CCNA (200-301) course",
    issuer: "mnLab",
    mark: "ML",
    kind: "course",
  },
  {
    id: "rhce-course",
    code: "RHCE",
    name: "RHCE course",
    issuer: "Linux Pathshala",
    mark: "LP",
    kind: "course",
  },
];

/** Sort: dated entries newest first, undated entries last in their original order. */
function byIssuedDesc(a: Credential, b: Credential): number {
  if (a.issued && b.issued) return b.issued.localeCompare(a.issued);
  if (a.issued) return -1;
  if (b.issued) return 1;
  return 0;
}

/** Expired credentials stay in the data for the record but are not shown. Checked at build time, so redeploy to refresh. */
const current = (c: Credential) => !(c.expires && isPast(c.expires));

export const certifications = credentials.filter((c) => c.kind === "certification" && current(c)).sort(byIssuedDesc);
export const courses = credentials.filter((c) => c.kind === "course" && current(c)).sort(byIssuedDesc);
