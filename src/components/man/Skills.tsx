import { domains } from "@/content/expertise";
import { Bullets, StatusChip } from "./primitives";

/**
 * SKILLS: the five practice groups in one section. Each practice is a one-line entry (flag, title,
 * tools) that expands to its description, so the section stays short until a reader asks for more.
 */
export default function Skills() {
  return (
    <>
      <p className="lead">Five areas, each with the tools I use. Open an entry for what I have done with it.</p>
      {domains.map((d) => (
        <div key={d.id} id={d.id} className="dom">
          <h3 className="dom-term">
            <a href={`#${d.id}`} className="flag">
              --{d.id}
            </a>
            <span className="dom-title">{d.title}</span>
          </h3>
          <p className="dom-lead">{d.lead}</p>
          {d.practices.map((p) => (
            <details key={p.id} id={p.id} className="opt">
              <summary data-focus-target>
                <span className="opt-term">
                  <span className="flag">--{p.id}</span>
                  <span className="opt-title">{p.title}</span>
                  {p.note ? <StatusChip kind="planned">{p.note}</StatusChip> : null}
                </span>
                <span className="opt-stack">{p.stack.join(" · ")}</span>
              </summary>
              <div className="opt-desc">
                <p>{p.lead}</p>
                <Bullets items={p.points} />
              </div>
            </details>
          ))}
        </div>
      ))}
    </>
  );
}
