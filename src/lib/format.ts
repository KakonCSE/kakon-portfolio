const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const MONTHS_LONG = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

/** Build time. Pages are statically generated, so "now" is the moment of the last deploy. */
export const BUILD_DATE = new Date();

function parts(iso: string): { y: number; m: number; d?: number } {
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m) throw new Error(`Bad ISO date: ${iso}`);
  return { y, m, d };
}

/** "2026-03-04" or "2026-03" -> "Mar 2026" */
export function monthYear(iso: string): string {
  const { y, m } = parts(iso);
  return `${MONTHS[m - 1]} ${y}`;
}

/** "December 2026", as in a man page footer. */
export function manDate(d: Date = BUILD_DATE): string {
  return `${MONTHS_LONG[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
}

/** True when an ISO date is strictly before the build date. */
export function isPast(iso: string, now: Date = BUILD_DATE): boolean {
  const { y, m, d } = parts(iso);
  const t = Date.UTC(y, m - 1, d ?? 1);
  return t < now.getTime();
}

/** Whole years since a YYYY-MM date, as of the build date. */
export function yearsSince(iso: string, now: Date = BUILD_DATE): number {
  const { y, m } = parts(iso);
  const months = (now.getUTCFullYear() - y) * 12 + (now.getUTCMonth() + 1 - m);
  return Math.floor(months / 12);
}

/** "MANUAL" -> "Manual", "SEE ALSO" -> "See also" */
export function sentenceCase(s: string): string {
  const lower = s.toLowerCase();
  return lower.charAt(0).toUpperCase() + lower.slice(1);
}
