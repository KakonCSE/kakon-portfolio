import { certifications, courses, type Credential } from "@/content/certifications";
import { isPast, monthYear } from "@/lib/format";
import { StatusChip } from "./primitives";

function VerifyLink({ c }: { c: Credential }) {
  if (!c.verify) return null;
  return (
    <a href={c.verify.url} target="_blank" rel="noopener noreferrer" className="verify">
      {c.verify.lookup ? `verify at ${c.verify.host}` : "verify credential"}
      <span aria-hidden="true"> ↗</span>
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

function CertCard({ c }: { c: Credential }) {
  const expired = c.expires ? isPast(c.expires) : false;
  const title = c.verify ? (
    <a href={c.verify.url} target="_blank" rel="noopener noreferrer">
      {c.code}
      <span className="sr-only"> (verify, opens in a new tab)</span>
    </a>
  ) : (
    c.code
  );
  return (
    <li className="cert">
      <div className="cert-top">
        <span className="mark" aria-hidden="true">
          {c.mark}
        </span>
        <div className="cert-titles">
          <h4 className="cert-code">{title}</h4>
          <p className="cert-name">{c.name}</p>
        </div>
        {expired && c.expires ? <StatusChip kind="expired">expired</StatusChip> : null}
      </div>
      <dl className="cert-dl">
        <dt>issuer</dt>
        <dd>{c.issuer}</dd>
        {c.issued ? (
          <>
            <dt>issued</dt>
            <dd>
              <time dateTime={c.issued}>{monthYear(c.issued)}</time>
            </dd>
          </>
        ) : null}
        {c.expires ? (
          <>
            <dt>{expired ? "expired" : "expires"}</dt>
            <dd>
              <time dateTime={c.expires}>{monthYear(c.expires)}</time>
            </dd>
          </>
        ) : null}
        {c.credentialId ? (
          <>
            <dt>{c.credentialId.label.toLowerCase()}</dt>
            <dd className="mono-id">{c.credentialId.value}</dd>
          </>
        ) : null}
      </dl>
      {c.verify ? (
        <div className="cert-foot">
          <VerifyLink c={c} />
          {c.verify.lookup ? <span className="dim">lookup by {c.credentialId?.label.toLowerCase() ?? "id"}</span> : null}
        </div>
      ) : null}
    </li>
  );
}

function CourseRow({ c }: { c: Credential }) {
  return (
    <li className="course">
      <span className="mark mark-sm" aria-hidden="true">
        {c.mark}
      </span>
      <div className="course-main">
        <span className="course-name">{c.name}</span>
        <span className="course-meta">
          {c.issuer}
          {c.issued ? (
            <>
              {" · "}
              <time dateTime={c.issued}>{monthYear(c.issued)}</time>
            </>
          ) : null}
          {c.credentialId ? (
            <>
              {" · "}
              {c.credentialId.label.toLowerCase()} <span className="mono-id">{c.credentialId.value}</span>
            </>
          ) : null}
        </span>
      </div>
      <span className="course-verify">
        <VerifyLink c={c} />
      </span>
    </li>
  );
}

export default function Credentials() {
  return (
    <>
      <p className="lead">
        Vendor certifications, with the issuer&apos;s own verification link where one exists. Training-provider courses
        are listed separately below.
      </p>
      <h3 className="ss" id="licenses">
        LICENSES &amp; CERTIFICATIONS
      </h3>
      <ul className="cert-grid" aria-labelledby="licenses">
        {certifications.map((c) => (
          <CertCard key={c.id} c={c} />
        ))}
      </ul>
      <h3 className="ss" id="courses">
        COURSES &amp; TRAINING
      </h3>
      <p className="ss-note">Completion certificates from training providers. These are not vendor certifications.</p>
      <ul className="course-list" aria-labelledby="courses">
        {courses.map((c) => (
          <CourseRow key={c.id} c={c} />
        ))}
      </ul>
    </>
  );
}
