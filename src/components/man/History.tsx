import { experience } from "@/content/experience";
import { monthYear } from "@/lib/format";
import { Bullets } from "./primitives";

export default function History() {
  return (
    <ol className="jobs">
      {experience.map((j) => (
        <li key={j.org + j.start} className={`job${j.end === null ? " job-current" : ""}`}>
          <div className="job-head">
            <h3 className="job-role">
              {j.role} <span className="dim">—</span> <span className="job-org">{j.org}</span>
            </h3>
            <span className="job-period">
              <time dateTime={j.start}>{monthYear(j.start)}</time>
              {" – "}
              {j.end ? <time dateTime={j.end}>{monthYear(j.end)}</time> : "present"}
            </span>
          </div>
          {j.summary ? <p className="job-sum">{j.summary}</p> : null}
          <Bullets items={j.points} />
        </li>
      ))}
    </ol>
  );
}
