"use client";

/**
 * A pager-style status line, like the prompt at the bottom of less(1):
 * the page name in reverse video, the section in view, and how far through the page you are.
 */
export default function StatusLine({
  page,
  heading,
  progress,
  onCommands,
  onHelp,
}: {
  page: string;
  heading: string | null;
  progress: number;
  onCommands: () => void;
  onHelp: () => void;
}) {
  return (
    <div className="status" data-print="hide">
      <span className="status-bar" style={{ width: `${progress}%` }} aria-hidden="true" />
      <span className="status-page">
        <span className="hide-sm">Manual page{"\u00a0"}</span>
        {page}
      </span>
      <span className="status-sec" aria-hidden="true">
        {heading ?? "top"}
      </span>
      <span className="status-pct" aria-hidden="true">
        {progress}%
      </span>
      <button type="button" className="status-btn" onClick={onCommands} aria-keyshortcuts="/ Control+K">
        <kbd aria-hidden="true">/</kbd>
        <span className="hide-sm"> commands</span>
        <span className="sr-only"> Open the command line</span>
      </button>
      <button type="button" className="status-btn" onClick={onHelp} aria-keyshortcuts="?">
        <kbd aria-hidden="true">?</kbd>
        <span className="hide-sm"> keys</span>
        <span className="sr-only"> Keyboard shortcuts</span>
      </button>
    </div>
  );
}
