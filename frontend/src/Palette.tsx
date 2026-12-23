import { createPortal } from "react-dom";
import { useRef, useState, useEffect } from "react";
import * as server from "../js/api.js";
import * as guest from "../js/guest.js";
import type { Problem } from "./Practice";
const pages = [
  ["Practice", "#problems"],
  ["CodeKar Metro", "#metro"],
  ["Battles", "#battles"],
  ["Tournaments", "#tournaments"],
  ["Progress · Wrapped & Dojo", "#dashboard"],
  ["Submissions", "#history"],
  ["Profile", "#profile"],
  ["Home", "#home"],
];
export function Palette({ account }: { account: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [query, search] = useState("");
  const [catalog, set] = useState<Problem[]>([]);
  const [active, select] = useState(0);
  const [opened, show] = useState(false);
  const [error, fail] = useState(false);
  useEffect(() => {
    function shortcut(e: KeyboardEvent) {
      if (
        !(e.ctrlKey || e.metaKey) ||
        e.key.toLowerCase() !== "k" ||
        e.altKey ||
        e.shiftKey
      )
        return;
      if (document.querySelector("dialog[open]") && !dialog.current?.open)
        return;
      e.preventDefault();
      e.stopPropagation();
      if (!e.repeat) show((v) => !v);
    }
    function close() {
      show(false);
    }
    window.addEventListener("keydown", shortcut, true);
    window.addEventListener("hashchange", close);
    return () => {
      window.removeEventListener("keydown", shortcut, true);
      window.removeEventListener("hashchange", close);
    };
  }, []);
  useEffect(() => {
    const el = dialog.current!;
    if (!opened) {
      el.close();
      return;
    }
    let live = true;
    search("");
    select(0);
    set([]);
    fail(false);
    el.showModal();
    el.querySelector("input")?.focus();
    (account ? server : guest)
      .listProblems()
      .then((list: Problem[]) => {
        if (live) set(list);
      })
      .catch(() => {
        if (live) fail(true);
      });
    return () => {
      live = false;
    };
  }, [opened, account]);
  const results = [
    ...pages,
    ...catalog.map((p) => [p.title, "#problem/" + p.slug]),
  ].filter(([label]) =>
    label.toLowerCase().includes(query.trim().toLowerCase()),
  );
  useEffect(() => {
    dialog.current
      ?.querySelector('[aria-selected="true"]')
      ?.scrollIntoView({ block: "nearest" });
  }, [active, query]);
  function go(href: string) {
    show(false);
    location.hash = href;
  }
  return (
    <>
      <button
        className="nav-icon"
        title="Search (Ctrl / ⌘ K)"
        aria-label="Command palette"
        onClick={() => show(true)}
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          stroke="currentColor"
          fill="none"
          strokeWidth="2"
        >
          <circle cx="10" cy="10" r="7" />
          <path d="m15 15 6 6" />
        </svg>
      </button>
      {createPortal(
        <dialog
          ref={dialog}
          className="ck-dialog"
          aria-label="Command palette"
          onClose={() => show(false)}
        >
          <div className="flex gap-2">
            <input
              className="min-w-0 flex-1"
              role="combobox"
              aria-expanded="true"
              aria-controls="matches"
              aria-activedescendant={
                results.length ? "match-" + active : undefined
              }
              aria-label="Search pages and problems"
              placeholder="Find a page or problem"
              value={query}
              onChange={(e) => {
                search(e.target.value);
                select(0);
              }}
              onKeyDown={(e) => {
                if (!results.length || e.nativeEvent.isComposing) return;
                if (e.key === "Enter") {
                  e.preventDefault();
                  go(results[active][1]);
                }
                if (["ArrowUp", "ArrowDown"].includes(e.key)) {
                  e.preventDefault();
                  select(
                    (active + (e.key === "ArrowUp" ? -1 : 1) + results.length) %
                      results.length,
                  );
                }
              }}
            />
            <button className="action" onClick={() => show(false)}>
              Esc
            </button>
          </div>
          <div id="matches" role="listbox" aria-label="Destinations">
            {results.map(([label, href], i) => (
              <button
                type="button"
                key={href}
                role="option"
                id={"match-" + i}
                tabIndex={-1}
                aria-selected={i === active}
                onClick={() => go(href)}
              >
                {label}
                <small>
                  {href.startsWith("#problem/") ? "Problem" : "Page"}
                </small>
              </button>
            ))}
          </div>
          {!results.length && <p role="status">No matches</p>}
          {error && <p>Problem search unavailable.</p>}
          <small>↑ ↓ Navigate · Enter to open · Ctrl / ⌘ K</small>
        </dialog>,
        document.body,
      )}
    </>
  );
}
