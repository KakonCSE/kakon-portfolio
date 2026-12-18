#!/usr/bin/env node
/**
 * Compare a LinkedIn data export's Certifications.csv with src/content/certifications.ts.
 *
 *   npm run certs:linkedin -- ~/Downloads/Basic_LinkedInDataExport/Certifications.csv
 *
 * LinkedIn columns: Name, Url, Authority, Started On, Finished On, License Number.
 * The script only reads and reports. It prints:
 *   - LinkedIn entries that match an entry on the site (by name or code), with any differences
 *   - LinkedIn entries missing from the site, as ready-to-review TypeScript objects
 *   - site entries that are not on LinkedIn
 * Decide by hand whether each new entry is a vendor certification or a training course.
 */
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const csvPath = process.argv[2];
if (!csvPath) {
  console.error("usage: npm run certs:linkedin -- path/to/Certifications.csv");
  process.exit(2);
}

/** RFC 4180-ish CSV parser: quoted fields, escaped quotes, commas and newlines inside quotes. */
function parseCsv(text) {
  const rows = [];
  let row = [];
  let field = "";
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') {
        field += '"';
        i++;
      } else if (c === '"') quoted = false;
      else field += c;
    } else if (c === '"') quoted = true;
    else if (c === ",") {
      row.push(field);
      field = "";
    } else if (c === "\n" || c === "\r") {
      if (c === "\r" && text[i + 1] === "\n") i++;
      row.push(field);
      rows.push(row);
      row = [];
      field = "";
    } else field += c;
  }
  if (field || row.length) {
    row.push(field);
    rows.push(row);
  }
  return rows.filter((r) => r.some((f) => f.trim() !== ""));
}

const MONTHS = { jan: 1, feb: 2, mar: 3, apr: 4, may: 5, jun: 6, jul: 7, aug: 8, sep: 9, oct: 10, nov: 11, dec: 12 };

/** "Mar 2026" -> "2026-03"; "2026-03-04" stays; anything else is returned as-is for review. */
function isoMonth(s) {
  const v = (s ?? "").trim();
  if (!v) return undefined;
  if (/^\d{4}-\d{2}(-\d{2})?$/.test(v)) return v;
  const m = v.match(/^([A-Za-z]{3})[a-z]*\s+(\d{4})$/);
  if (m && MONTHS[m[1].toLowerCase()]) return `${m[2]}-${String(MONTHS[m[1].toLowerCase()]).padStart(2, "0")}`;
  return v;
}

const norm = (s) => (s ?? "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();

// Site entries: read names and codes from the TypeScript source without executing it.
const here = path.dirname(fileURLToPath(import.meta.url));
const src = readFileSync(path.join(here, "../src/content/certifications.ts"), "utf8");
const site = [...src.matchAll(/id:\s*"([^"]+)",\s*code:\s*"([^"]+)",\s*name:\s*"([^"]+)",\s*issuer:\s*"([^"]+)"/g)].map(
  (m) => ({ id: m[1], code: m[2], name: m[3], issuer: m[4] }),
);

const rows = parseCsv(readFileSync(csvPath, "utf8"));
const headerAt = rows.findIndex((r) => r.map(norm).includes("name") && r.map(norm).includes("authority"));
if (headerAt < 0) {
  console.error("Could not find the header row (expected columns Name, Authority, ...).");
  process.exit(1);
}
const header = rows[headerAt].map(norm);
const col = (r, name) => r[header.indexOf(norm(name))]?.trim() || undefined;
const linkedin = rows.slice(headerAt + 1).map((r) => ({
  name: col(r, "Name"),
  url: col(r, "Url"),
  issuer: col(r, "Authority"),
  issued: isoMonth(col(r, "Started On")),
  expires: isoMonth(col(r, "Finished On")),
  license: col(r, "License Number"),
}));

const matched = new Set();
const fresh = [];
console.log(`\nLinkedIn: ${linkedin.length} entries · site: ${site.length} entries\n`);

for (const l of linkedin) {
  const n = norm(l.name);
  const hit = site.find((s) => n === norm(s.name) || n.includes(norm(s.code)) || norm(s.name).includes(n));
  if (hit) {
    matched.add(hit.id);
    console.log(`[match] ${hit.code.padEnd(14)} <- ${l.name}`);
    console.log(`        issuer ${l.issuer ?? "-"} | issued ${l.issued ?? "-"} | expires ${l.expires ?? "-"} | id ${l.license ?? "-"} | url ${l.url ?? "-"}`);
  } else fresh.push(l);
}

if (fresh.length) {
  console.log(`\n[new] ${fresh.length} LinkedIn entries are not on the site. Review each one, then add it to certifications.ts:\n`);
  for (const l of fresh) {
    const obj = {
      id: norm(l.name).replace(/ /g, "-").slice(0, 40),
      code: l.name,
      name: l.name,
      issuer: l.issuer,
      mark: (l.issuer ?? "??").replace(/[^A-Za-z]/g, "").slice(0, 2).toUpperCase(),
      kind: "certification",
      ...(l.issued ? { issued: l.issued } : {}),
      ...(l.expires ? { expires: l.expires } : {}),
      ...(l.license ? { credentialId: { label: "Credential ID", value: l.license } } : {}),
      ...(l.url ? { verify: { url: l.url, host: new URL(l.url).hostname.replace(/^www\./, "") } } : {}),
    };
    console.log(`  // TODO: "certification" (vendor exam) or "course" (training provider)?`);
    console.log(`  ${JSON.stringify(obj, null, 2).replace(/\n/g, "\n  ").replace(/"([a-zA-Z]+)":/g, "$1:")},`);
  }
}

const missing = site.filter((s) => !matched.has(s.id));
if (missing.length) {
  console.log(`\n[site only] ${missing.length} site entries were not found on LinkedIn:`);
  for (const s of missing) console.log(`  ${s.code} (${s.issuer})`);
}
console.log("");
