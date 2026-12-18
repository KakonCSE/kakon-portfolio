import type { ReactNode } from "react";
import type { StatusKind } from "@/content/projects";

/** A man-page section: bold heading at the margin, indented body, and the flag that opens it. */
export function Section({
  id,
  heading,
  command,
  children,
}: {
  id: string;
  heading: string;
  command?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section id={id} className="sec" aria-labelledby={`${id}-h`}>
      <div className="sec-head">
        <h2 id={`${id}-h`} className="sec-title" tabIndex={-1} data-focus-target>
          <a href={`#${id}`}>{heading}</a>
        </h2>
        <span className="rule" aria-hidden="true" />
        {command ? (
          <code className="sec-cmd" aria-hidden="true">
            {command}
          </code>
        ) : null}
      </div>
      <div className="sec-body">{children}</div>
    </section>
  );
}

/** `kakon_ray --flag` with the flag highlighted. */
export function Cmd({ bin = "kakon_ray", flag }: { bin?: string; flag: string }) {
  return (
    <>
      {bin} <span className="flag">{flag}</span>
    </>
  );
}

export function Stack({ items, label = "Technologies" }: { items: readonly string[]; label?: string }) {
  return (
    <ul className="stack" aria-label={label}>
      {items.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  );
}

export function Bullets({ items }: { items: readonly string[] }) {
  return (
    <ul className="dash">
      {items.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  );
}

export function StatusChip({ kind, children }: { kind: StatusKind | "expired" | "featured"; children: ReactNode }) {
  return <span className={`chip chip-${kind}`}>{children}</span>;
}

/** Man-style header/footer strip: left, centre and right cells. */
export function ManStrip({
  as: Tag = "div",
  left,
  center,
  right,
  className,
}: {
  as?: "header" | "footer" | "div";
  left: ReactNode;
  center: ReactNode;
  right: ReactNode;
  className: string;
}) {
  return (
    <Tag className={className}>
      <span className="strip-l">{left}</span>
      <span className="strip-c">{center}</span>
      <span className="strip-r">{right}</span>
    </Tag>
  );
}
