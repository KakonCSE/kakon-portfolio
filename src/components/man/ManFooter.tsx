import { manDate } from "@/lib/format";
import { ManStrip } from "./primitives";
import { PROFILES } from "./ProfileLinks";
import pkg from "../../../package.json";

/** Man-page footer: source version, date, page name. The version is the deployed commit when Vercel provides it. */
export default function ManFooter({ page }: { page: string }) {
  const sha = process.env.VERCEL_GIT_COMMIT_SHA?.slice(0, 7);
  return (
    <footer className="man-footer-wrap" data-print="keep">
      <ManStrip
        className="man-footer"
        left={sha ? `portfolio ${pkg.version} (${sha})` : `portfolio ${pkg.version}`}
        center={manDate()}
        right={page}
      />
      <p className="colophon">
        © {new Date().getUTCFullYear()} Kakon Ray
        {PROFILES.map((p) => (
          <span key={p.id}>
            {" · "}
            <a href={p.href} rel="me noopener noreferrer" target="_blank">
              {p.name}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </span>
        ))}
        . Set in JetBrains Mono. Built with Next.js.
      </p>
    </footer>
  );
}
