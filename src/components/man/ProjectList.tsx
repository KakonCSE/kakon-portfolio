import Link from "next/link";
import { projects } from "@/content/projects";
import { StatusChip } from "./primitives";

/** Project index: each entry opens the project's own manual page, section 7. */
export default function ProjectList() {
  return (
    <>
      <p className="lead">
        Case studies, written as manual pages. Addresses, hostnames and other internal details are left out. Open one
        for the challenge, the solution, an architecture sketch and the outcome.
      </p>
      <ol className="proj-list">
        {projects.map((p) => (
          <li key={p.slug} className={p.featured ? "proj proj-featured" : "proj"}>
            <div className="proj-top">
              <Link href={`/projects/${p.slug}`} className="proj-slug">
                {p.slug}(7)
              </Link>
              <span className="proj-name">{p.name}</span>
            </div>
            <p className="proj-sum">{p.summary}</p>
            <div className="proj-meta">
              {p.featured ? <StatusChip kind="featured">featured</StatusChip> : null}
              {p.status.map((s) => (
                <StatusChip key={s.label} kind={s.kind}>
                  {s.label}
                </StatusChip>
              ))}
              <span className="proj-tech">{p.technologies.slice(0, 5).join(" · ")}</span>
            </div>
            <span className="proj-go" aria-hidden="true">
              →
            </span>
          </li>
        ))}
      </ol>
    </>
  );
}
