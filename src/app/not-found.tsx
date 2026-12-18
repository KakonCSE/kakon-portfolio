import Link from "next/link";

export const metadata = { title: "No manual entry", robots: { index: false } };

export default function NotFound() {
  return (
    <main id="main" className="nf">
      <p className="prompt" aria-hidden="true">
        <span className="ps">$</span> man <span className="dim">&lt;this page&gt;</span>
      </p>
      <h1 className="nf-title">No manual entry for this page.</h1>
      <p>
        The page you asked for does not exist. Try <Link href="/"><b>kakon_ray</b>(8)</Link> or the{" "}
        <Link href="/#projects">project index</Link>.
      </p>
    </main>
  );
}
