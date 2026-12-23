import { useEffect, useRef, useState } from "react";
import { languages, type Language } from "./drafts";
let styles: Promise<void> | undefined;
function loadStyles() {
  return (styles ??= new Promise<void>((resolve, reject) => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "assets/monaco.css";
    link.onload = () => resolve();
    link.onerror = () => {
      styles = undefined;
      link.remove();
      reject(Error("Styles unavailable"));
    };
    document.head.append(link);
  }));
}

export function CodeEditor({
  lang,
  language,
  slug,
  full,
  expand,
  busy,
  code,
  edit,
  initial,
  current,

  reviewCopy,
  switchDraft,
  notify,
}: {
  lang: Language;
  language: (v: Language) => void;
  slug: string;
  full: boolean;
  expand: (v: boolean) => void;
  busy: boolean;
  code: string;
  edit: (s: string) => void;
  initial: () => string;
  current: React.MutableRefObject<string>;
  reviewCopy: boolean;
  switchDraft?: () => void;
  notify: (s: string) => void;
}) {
  const sync = useRef<((s: string) => void) | null>(null);
  const change = useRef(edit);
  change.current = edit;
  const [ready, mounted] = useState(false);
  const host = useRef<HTMLDivElement>(null);
  const download = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let active = true;
    let dispose: (() => void) | undefined;
    const path = new URL("assets/monaco.js", document.baseURI).href;
    Promise.all([
      import(/* @vite-ignore */ path),
      loadStyles(),
      document.fonts.load('15px "JetBrains Mono"').catch(() => []),
    ])
      .then(([module]) => {
        if (!active) return;
        const editor = module.mount(
          host.current,
          current.current,
          lang,
          (v: string) => change.current(v),
          () => download.current?.click(),
        );
        sync.current = editor.set;
        dispose = editor.dispose;
        mounted(true);
      })
      .catch(() => {
        if (active)
          notify("Basic editor active. Download and submit still work.");
      });
    return () => {
      active = false;
      sync.current = null;
      dispose?.();
    };
  }, []);

  const ext = languages[lang][1];
  return (
    <>
      <div className="tools editor-toolbar">
        <select
          id="lang"
          disabled={busy}
          aria-label="Programming language"
          value={lang}
          onChange={(e) => language(e.target.value as Language)}
        >
          {Object.entries(languages).map(([k, v]) => (
            <option key={k} value={k}>
              {v[0]}
            </option>
          ))}
        </select>
        {switchDraft && (
          <button className="action" disabled={busy} onClick={switchDraft}>
            {reviewCopy ? "Restore original draft" : "Open review draft"}
          </button>
        )}
        <span id="filename">solution.{ext}</span>
        <div className="icon-group">
          <button
            type="button"
            className="icon-btn"
            aria-label="Copy code"
            title="Copy code"
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(code);
                notify("Code copied.");
              } catch {
                notify("Clipboard unavailable. Copy manually.");
              }
            }}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <rect x="9" y="9" width="11" height="11" rx="2" />
              <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
            </svg>
          </button>
          <button
            type="button"
            className="icon-btn"
            aria-label="Reset to starter code"
            title="Reset code"
            onClick={() => {
              if (confirm("Replace this draft with starter code?")) {
                edit(initial());
                sync.current?.(initial());
              }
            }}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
              <path d="M3 3v5h5" />
            </svg>
          </button>
          <button
            type="button"
            className="icon-btn"
            ref={download}
            aria-label="Download solution"
            title="Download solution"
            onClick={() => {
              const a = document.createElement("a");
              a.download = slug + "." + ext;
              a.href = URL.createObjectURL(
                new Blob([code], { type: "text/plain" }),
              );
              a.click();
              setTimeout(() => URL.revokeObjectURL(a.href), 10000);
            }}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 3v12m0 0-4-4m4 4 4-4M4 19h16" />
            </svg>
          </button>
          <button
            type="button"
            className="icon-btn"
            aria-label={full ? "Exit fullscreen" : "Fullscreen editor"}
            title={full ? "Exit fullscreen" : "Fullscreen"}
            aria-pressed={full}
            onClick={() => expand(!full)}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              {full ? (
                <path d="M9 3v6H3M15 3v6h6M9 21v-6H3M15 21v-6h6" />
              ) : (
                <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />
              )}
            </svg>
          </button>
        </div>
      </div>
      <div ref={host} id="monaco" hidden={!ready} />
      <textarea
        id="source"
        hidden={ready}
        aria-label="Solution"
        spellCheck={false}
        value={code}
        maxLength={50000}
        onChange={(e) => edit(e.target.value)}
      />
    </>
  );
}
