"use client";

import { useEffect, useId, useRef } from "react";

const KEYS: { keys: string[]; sep?: string; what: string; always?: boolean }[] = [
  { keys: ["/", ":"], sep: "or", what: "open the command line" },
  { keys: ["Ctrl", "K"], sep: "+", what: "open the command line (always on)", always: true },
  { keys: ["j", "k"], sep: "/", what: "next / previous section" },
  { keys: ["g", "G"], sep: "/", what: "top / bottom of the page" },
  { keys: ["?"], what: "this help" },
  { keys: ["Esc"], what: "close a dialog", always: true },
];

export default function HelpDialog({
  open,
  onClose,
  shortcuts,
  onToggleShortcuts,
}: {
  open: boolean;
  onClose: () => void;
  shortcuts: boolean;
  onToggleShortcuts: (on: boolean) => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const uid = useId();

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    else if (!open && d.open) d.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      className="palette help"
      aria-labelledby={`${uid}-title`}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === ref.current) onClose();
      }}
    >
      <div className="help-body">
        <h2 id={`${uid}-title`} className="help-title">
          KEYBOARD
        </h2>
        <dl className="keys">
          {KEYS.map((k) => (
            <div key={k.what + k.keys.join()} className={!k.always && !shortcuts ? "keys-off" : undefined}>
              <dt>
                {k.keys.map((key, i) => (
                  <span key={key}>
                    {i > 0 ? <span className="dim"> {k.sep} </span> : null}
                    <kbd>{key}</kbd>
                  </span>
                ))}
              </dt>
              <dd>{k.what}</dd>
            </div>
          ))}
        </dl>
        <label className="toggle">
          <input type="checkbox" checked={shortcuts} onChange={(e) => onToggleShortcuts(e.target.checked)} />
          <span>single-key shortcuts</span>
        </label>
        <p className="help-note">
          Turn single-key shortcuts off if they get in the way of a screen reader or speech input. <kbd>Ctrl</kbd>+
          <kbd>K</kbd> keeps working.
        </p>
        <div className="help-actions">
          <button type="button" className="btn" onClick={onClose} autoFocus>
            close
          </button>
        </div>
      </div>
    </dialog>
  );
}
