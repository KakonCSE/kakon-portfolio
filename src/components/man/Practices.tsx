import type { Domain } from "@/content/expertise";
import { Bullets, Stack, StatusChip } from "./primitives";

/** Renders a domain's practice areas the way a man page renders OPTIONS: flag, then indented description. */
export default function Practices({ domain }: { domain: Domain }) {
  return (
    <>
      <p className="lead">{domain.lead}</p>
      {domain.practices.map((p) => (
        <article key={p.id} id={p.id} className="opt" aria-labelledby={`${p.id}-t`}>
          <h3 id={`${p.id}-t`} className="opt-term">
            <a href={`#${p.id}`} className="flag">
              --{p.id}
            </a>
            <span className="opt-title">{p.title}</span>
            {p.note ? <StatusChip kind="planned">{p.note}</StatusChip> : null}
          </h3>
          <div className="opt-desc">
            <p>{p.lead}</p>
            <Bullets items={p.points} />
            <Stack items={p.stack} />
          </div>
        </article>
      ))}
    </>
  );
}
