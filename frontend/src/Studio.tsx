import {
  useEffect,
  useState,
  useRef,
  type ReactNode,
  type CSSProperties,
} from "react";
import { History, type Archive } from "./History";
import {
  draftKey,
  readDraft,
  saveDraft,
  languages,
  type Language,
} from "./drafts";
import { starter } from "../js/starter.js";
import { contracts } from "../js/contracts.js";
import type { Problem } from "./Practice";

type Props = {
  item: Problem & {
    statement: string;
    examples?: string;
    constraints?: string;
    timeLimitMs: number;
    memoryLimitMb: number;
  };
  catalog?: Problem[];
  user: string;
  guest: boolean;
  api: Archive;
  children: ReactNode;
  submit: (code: string, lang: string, seconds: number) => Promise<string>;
  runBench?: (code: string) => Promise<{
    points?: { size: number; ms: number | null; status: string }[];
    estimate?: string;
    stopped?: boolean;
    error?: string;
  }>;
};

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

function formatClock(totalSeconds: number) {
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  return String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0");
}

export function Studio({
  item,
  catalog = [],
  user,
  guest,
  api,
  children,
  submit,
  runBench,
}: Props) {
  const { slug } = item;
  const [history, tab] = useState(false);
  const [reviewMode, setReviewMode] = useState(() => {
    try {
      return sessionStorage.getItem("codekar:review-slug") === slug;
    } catch {
      return false;
    }
  });
  const [mobileTab, setMobileTab] = useState<"problem" | "code" | "result">(
    "code",
  );
  const [width, resize] = useState(44);
  const [editorPct, setEditorPct] = useState(62);
  const [full, expand] = useState(false);
  const [lang, language] = useState<Language>("JS");
  const [caseTab, setCaseTab] = useState<
    "cases" | "custom" | "results" | "speed"
  >("cases");
  const [benchBusy, setBenchBusy] = useState(false);
  const [benchData, setBenchData] = useState<{
    points?: { size: number; ms: number | null; status: string }[];
    estimate?: string;
    stopped?: boolean;
    error?: string;
  } | null>(null);
  const [caseIndex, setCaseIndex] = useState(0);
  const [selectedSignal, setSelectedSignal] = useState<number | null>(null);
  const [customInput, setCustomInput] = useState("");
  const [busy, pending] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [runOutcome, setRunOutcome] = useState<{
    status: "pass" | "fail" | "preview";
    input: string;
    output: string;
    expected: string;
    runtimeMs?: number;
    passedCount?: number;
    totalCount?: number;
  } | null>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const spent = useRef(0);

  const key = draftKey(guest ? "guest" : "account:" + user, slug, lang);
  const initial = () =>
    Object.hasOwn(contracts, slug) ? starter(slug, lang) : "";
  const [code, set] = useState<string>(() =>
    reviewMode ? initial() : readDraft(key, initial()),
  );
  const [message, notify] = useState(
    guest
      ? "Preview: code isn't graded here. Drafts stay in this browser."
      : "Drafts stay in this browser.",
  );
  const current = useRef(code);
  const sync = useRef<(s: string) => void>(null);

  useEffect(() => {
    const nextInitial = Object.hasOwn(contracts, slug)
      ? starter(slug, lang)
      : "";
    const loaded = reviewMode ? nextInitial : readDraft(key, nextInitial);
    current.current = loaded;
    set(loaded);
    sync.current?.(loaded);
  }, [key, slug, lang, reviewMode]);

  useEffect(() => {
    title.current?.focus({ preventScroll: true });
    let last = Date.now();
    const activity = () => {
      last = Date.now();
    };
    const events = ["keydown", "pointerdown", "wheel", "input"];
    events.forEach((name) => document.addEventListener(name, activity));
    const timer = setInterval(() => {
      if (!document.hidden && Date.now() - last < 60000) {
        spent.current++;
        setElapsed((v) => v + 1);
      }
    }, 1000);
    return () => {
      clearInterval(timer);
      events.forEach((name) => document.removeEventListener(name, activity));
    };
  }, []);

  useEffect(() => {
    if (!full) return;
    const elements = document.querySelectorAll<HTMLElement>(
      ".shell,#skip,#split article,#divider,#cases-panel,#h-divider,#studio > .studio-bar",
    );
    elements.forEach((el) => (el.inert = true));
    const escape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !e.defaultPrevented) expand(false);
    };
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("keydown", escape);
      elements.forEach((el) => (el.inert = false));
    };
  }, [full]);

  const limit = (n: number) =>
    resize(Math.max(26, Math.min(62, Math.round(n))));
  const limitHeight = (n: number) =>
    setEditorPct(Math.max(32, Math.min(78, Math.round(n))));
  const contract = (
    contracts as Record<
      string,
      { topic: string; args: string; example: string }
    >
  )[slug];
  const example = contract?.example || "";
  const [sampleInput, sampleExpected] = example.includes(" → ")
    ? example.split(" → ")
    : [example, ""];

  const idx = catalog.findIndex((p) => p.slug === slug);
  const prevProblem = idx > 0 ? catalog[idx - 1] : null;
  const nextProblem =
    idx >= 0 && idx < catalog.length - 1 ? catalog[idx + 1] : null;

  function edit(s: string) {
    current.current = s;
    set(s);
    if (reviewMode) {
      notify("Review mode · Old draft kept safely.");
      return;
    }
    notify(
      saveDraft(key, s)
        ? "Draft saved locally."
        : "Storage unavailable. Download to keep your draft.",
    );
  }

  async function handleRun() {
    if (!code.trim() || code.length > 50000) {
      setCaseTab("results");
      setMobileTab("result");
      return notify("Enter 1–50,000 characters.");
    }
    const activeInput =
      caseTab === "custom" && customInput.trim()
        ? customInput.trim()
        : sampleInput;
    if (caseTab === "custom" && customInput.trim()) {
      try {
        JSON.parse(customInput);
      } catch {
        setCaseTab("results");
        setMobileTab("result");
        return notify("Custom input must be valid JSON.");
      }
    }
    setCaseTab("results");
    setMobileTab("result");
    if (guest) {
      setRunOutcome({
        status: "preview",
        input: activeInput || "—",
        output: "Preview: code isn't graded here",
        expected: sampleExpected || "—",
      });
      notify("Preview: code isn't graded here.");
      return;
    }
    pending(true);
    notify("Running…");
    const started = performance.now();
    try {
      const result = await submit(code, lang, spent.current);
      const runtimeMs = Math.max(1, Math.round(performance.now() - started));
      spent.current = 0;
      const passed = result.toUpperCase().includes("ACCEPTED");
      const counts = result.match(/(\d+)\s*\/\s*(\d+)/);
      setRunOutcome({
        status: passed ? "pass" : "fail",
        input: activeInput || "—",
        output: result,
        expected: sampleExpected || "All tests pass",
        runtimeMs,
        passedCount: counts ? Number(counts[1]) : undefined,
        totalCount: counts ? Number(counts[2]) : undefined,
      });
      notify(result);
    } catch (e) {
      setRunOutcome({
        status: "fail",
        input: activeInput || "—",
        output: String(e),
        expected: sampleExpected || "—",
      });
      notify(String(e));
    } finally {
      pending(false);
    }
  }

  async function handleSubmit() {
    if (!code.trim() || code.length > 50000) {
      setCaseTab("results");
      setMobileTab("result");
      return notify("Enter 1–50,000 characters.");
    }
    pending(true);
    setCaseTab("results");
    setMobileTab("result");
    notify("Submitting…");
    const started = performance.now();
    try {
      const result = await submit(code, lang, spent.current);
      const runtimeMs = Math.max(1, Math.round(performance.now() - started));
      spent.current = 0;
      if (reviewMode) {
        setReviewMode(false);
        try {
          sessionStorage.removeItem("codekar:review-slug");
        } catch {
          /* ignore */
        }
      }
      tab(false);
      if (guest) {
        setRunOutcome({
          status: "preview",
          input: sampleInput || "—",
          output: "Preview: code isn't graded here",
          expected: sampleExpected || "—",
        });
      } else {
        const passed = result.toUpperCase().includes("ACCEPTED");
        const counts = result.match(/(\d+)\s*\/\s*(\d+)/);
        setRunOutcome({
          status: passed ? "pass" : "fail",
          input: sampleInput || "—",
          output: result,
          expected: sampleExpected || "All tests pass",
          runtimeMs,
          passedCount: counts ? Number(counts[1]) : undefined,
          totalCount: counts ? Number(counts[2]) : undefined,
        });
      }
      notify(
        result +
          (current.current !== code ? " Submitted the previous draft." : ""),
      );
    } catch (e) {
      notify(String(e));
    } finally {
      pending(false);
    }
  }

  return (
    <>
      <div className="studio-bar">
        <div className="studio-nav">
          <a className="action secondary" href="#problems">
            Problem list
          </a>
          <div className="studio-pager" aria-label="Problem navigation">
            {prevProblem ? (
              <a
                className="icon-btn"
                href={"#problem/" + prevProblem.slug}
                aria-label={"Previous problem: " + prevProblem.title}
                title={"Prev: " + prevProblem.title}
              >
                ←
              </a>
            ) : (
              <span className="icon-btn disabled" aria-disabled="true">
                ←
              </span>
            )}
            {nextProblem ? (
              <a
                className="icon-btn"
                href={"#problem/" + nextProblem.slug}
                aria-label={"Next problem: " + nextProblem.title}
                title={"Next: " + nextProblem.title}
              >
                →
              </a>
            ) : (
              <span className="icon-btn disabled" aria-disabled="true">
                →
              </span>
            )}
          </div>
        </div>
        <div className="studio-actions">
          <button
            type="button"
            className="action secondary"
            id="run"
            disabled={busy}
            onClick={handleRun}
          >
            Run
          </button>
          <button
            type="button"
            className="primary action"
            id="submit"
            disabled={busy}
            onClick={handleSubmit}
          >
            {guest ? "Save attempt" : "Submit"}
          </button>
        </div>
        <div className="studio-timer" aria-label="Session timer">
          <span>{formatClock(elapsed)}</span>
        </div>
      </div>

      <div className="mobile-tabs" role="tablist" aria-label="Studio views">
        {(
          [
            ["problem", "Problem"],
            ["code", "Code"],
            ["result", "Result"],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            role="tab"
            className="action"
            aria-selected={mobileTab === id}
            onClick={() => setMobileTab(id)}
          >
            {label}
          </button>
        ))}
      </div>

      <div
        id="split"
        data-mobile-tab={mobileTab}
        style={
          {
            "--left": width + "%",
            "--editor-h": editorPct + "%",
          } as CSSProperties
        }
      >
        <article className="panel studio-left">
          <div className="tools compact-tabs">
            {["Description", ...(reviewMode ? [] : ["Submissions"])].map(
              (t, i) => (
                <button
                  key={t}
                  type="button"
                  className="action"
                  aria-pressed={history === !!i}
                  onClick={() => tab(!!i)}
                >
                  {t}
                </button>
              ),
            )}
            {reviewMode && (
              <span className="preview-note">
                Review mode · Submissions &amp; hints hidden until submit
              </span>
            )}
          </div>
          <h1 ref={title} tabIndex={-1} id="title">
            {item.title}
          </h1>
          {history ? (
            <History api={api} slug={slug} />
          ) : (
            <>
              <div className="problem-tags">
                <span className={item.difficulty}>{item.difficulty}</span>
                {contract?.topic && (
                  <span className="topic-pill">{contract.topic}</span>
                )}
                <span id="limits">
                  {item.timeLimitMs} ms · {item.memoryLimitMb} MB
                </span>
              </div>
              <div id="statement">{item.statement}</div>
              {item.examples && (
                <div className="problem-meta">
                  <p className="kicker">Examples</p>
                  <pre>{item.examples}</pre>
                </div>
              )}
              {item.constraints && (
                <div className="problem-meta">
                  <p className="kicker">Constraints</p>
                  <pre>{item.constraints}</pre>
                </div>
              )}
              {example && !item.examples && (
                <p id="example">Example · {example}</p>
              )}
            </>
          )}
          <div id="match">{children}</div>
        </article>

        <div
          role="separator"
          tabIndex={0}
          aria-orientation="vertical"
          aria-valuemin={26}
          aria-valuemax={62}
          aria-valuenow={width}
          id="divider"
          aria-label="Resize problem panel"
          onPointerDown={(e) => e.currentTarget.setPointerCapture(e.pointerId)}
          onPointerMove={(e) => {
            if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
            const box = e.currentTarget.parentElement!.getBoundingClientRect();
            limit((100 * (e.clientX - box.left)) / box.width);
          }}
          onKeyDown={(e) => {
            if (["ArrowLeft", "ArrowRight"].includes(e.key)) {
              e.preventDefault();
              limit(width + (e.key === "ArrowLeft" ? -2 : 2));
            }
          }}
        />

        <div id="right-pane">
          <section id="editor" className={"panel" + (full ? " full" : "")}>
            <Code
              key={lang}
              {...{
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
                sync,
                notify,
              }}
            />
          </section>

          <div
            role="separator"
            tabIndex={0}
            aria-orientation="horizontal"
            aria-valuemin={32}
            aria-valuemax={78}
            aria-valuenow={editorPct}
            id="h-divider"
            aria-label="Resize editor and console"
            onPointerDown={(e) =>
              e.currentTarget.setPointerCapture(e.pointerId)
            }
            onPointerMove={(e) => {
              if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
              const box =
                e.currentTarget.parentElement!.getBoundingClientRect();
              limitHeight((100 * (e.clientY - box.top)) / box.height);
            }}
            onKeyDown={(e) => {
              if (["ArrowUp", "ArrowDown"].includes(e.key)) {
                e.preventDefault();
                limitHeight(editorPct + (e.key === "ArrowUp" ? -3 : 3));
              }
            }}
          />

          <section id="cases-panel" className="panel">
            <div className="tools compact-tabs">
              <button
                type="button"
                className="action"
                aria-pressed={caseTab === "cases"}
                onClick={() => setCaseTab("cases")}
              >
                Test cases
              </button>
              <button
                type="button"
                className="action"
                aria-pressed={caseTab === "custom"}
                onClick={() => setCaseTab("custom")}
              >
                Custom input
              </button>
              <button
                type="button"
                className="action"
                aria-pressed={caseTab === "results"}
                onClick={() => setCaseTab("results")}
              >
                Results
              </button>
              <button
                type="button"
                className="action"
                aria-pressed={caseTab === "speed"}
                onClick={() => setCaseTab("speed")}
              >
                Speed check
              </button>
              {guest && (
                <span className="preview-note">
                  Preview: code isn&apos;t graded here
                </span>
              )}
              <a href="#history" className="ml-auto">
                My submissions →
              </a>
            </div>
            {caseTab === "cases" ? (
              <div className="case-box">
                <div className="case-tabs">
                  <button
                    type="button"
                    className="action"
                    aria-pressed={caseIndex === 0}
                    onClick={() => setCaseIndex(0)}
                  >
                    Case 1
                  </button>
                </div>
                <div className="case-grid">
                  <div>
                    <span className="kicker">Input</span>
                    <pre>{sampleInput || "—"}</pre>
                  </div>
                  <div>
                    <span className="kicker">Expected</span>
                    <pre>{sampleExpected || "—"}</pre>
                  </div>
                </div>
              </div>
            ) : caseTab === "custom" ? (
              <div className="case-box">
                <label className="kicker" htmlFor="custom-input">
                  Custom input ({contract?.args || "args"})
                </label>
                <textarea
                  id="custom-input"
                  rows={3}
                  spellCheck={false}
                  placeholder="Enter JSON arguments..."
                  value={customInput}
                  onChange={(e) => setCustomInput(e.target.value)}
                />
              </div>
            ) : caseTab === "speed" ? (
              <div className="case-box speed-box">
                {guest ||
                document.documentElement.dataset.preview === "true" ? (
                  <p className="preview-note">
                    Speed check needs the local judge. No timings are shown in
                    Guest Mode or the hosted preview.
                  </p>
                ) : (
                  <>
                    <div className="speed-head">
                      <button
                        type="button"
                        className="action secondary"
                        disabled={
                          benchBusy ||
                          runOutcome?.status !== "pass" ||
                          !runBench
                        }
                        onClick={async () => {
                          if (!runBench) return;
                          setBenchBusy(true);
                          setBenchData(null);
                          try {
                            setBenchData(await runBench(code));
                          } catch (e) {
                            setBenchData({ error: String(e) });
                          } finally {
                            setBenchBusy(false);
                          }
                        }}
                      >
                        {benchBusy ? "Measuring…" : "Run speed check"}
                      </button>
                      {runOutcome?.status !== "pass" && (
                        <small className="quick-muted">
                          Pass all tests first to enable Speed check.
                        </small>
                      )}
                      {benchData?.estimate && (
                        <span className="runtime-pill">
                          {benchData.estimate}
                        </span>
                      )}
                    </div>
                    {benchData?.error && <p role="alert">{benchData.error}</p>}
                    {benchData?.points && benchData.points.length > 0 && (
                      <div className="speed-grid">
                        <SpeedChart points={benchData.points} />
                        <table className="speed-table">
                          <thead>
                            <tr>
                              <th>Size</th>
                              <th>Median (ms)</th>
                              <th>Status</th>
                            </tr>
                          </thead>
                          <tbody>
                            {benchData.points.map((pt) => (
                              <tr key={pt.size}>
                                <td>{pt.size.toLocaleString()}</td>
                                <td>{pt.ms === null ? "—" : pt.ms}</td>
                                <td>{pt.status}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </>
                )}
              </div>
            ) : (
              <div className="case-box">
                {runOutcome && (
                  <div className="result-head">
                    <span className={"verdict-pill " + runOutcome.status}>
                      {runOutcome.status === "pass"
                        ? "Passed"
                        : runOutcome.status === "fail"
                          ? "Needs fix"
                          : "Preview"}
                    </span>
                    {runOutcome.runtimeMs !== undefined && (
                      <span className="runtime-pill">
                        Runtime: {runOutcome.runtimeMs} ms
                      </span>
                    )}
                  </div>
                )}
                <p id="result" role="status">
                  {message}
                </p>
                {guest && (
                  <div
                    className="signal-track guest"
                    aria-label="Preview signals: code is not graded in Guest Mode"
                  >
                    <div className="signal-lamps">
                      {[0, 1, 2, 3].map((i) => (
                        <span
                          key={i}
                          className="signal-lamp grey"
                          title={`Case ${i + 1}: ungraded preview`}
                        />
                      ))}
                    </div>
                    <span className="preview-note">
                      Preview: code isn&apos;t graded here
                    </span>
                  </div>
                )}
                {!guest &&
                  runOutcome?.totalCount !== undefined &&
                  runOutcome.totalCount > 0 && (
                    <div
                      className="signal-track"
                      aria-label={`Test signals: ${runOutcome.passedCount ?? 0} of ${runOutcome.totalCount} passed`}
                    >
                      <span className="signal-train" aria-hidden="true">
                        <svg viewBox="0 0 24 12" fill="none">
                          <rect
                            x="2"
                            y="2"
                            width="18"
                            height="7"
                            rx="1"
                            fill="currentColor"
                          />
                          <rect
                            x="19"
                            y="5"
                            width="3"
                            height="3"
                            fill="var(--signal)"
                          />
                        </svg>
                      </span>
                      <div className="signal-lamps">
                        {Array.from(
                          { length: runOutcome.totalCount },
                          (_, i) => {
                            const ok = i < (runOutcome.passedCount ?? 0);
                            return (
                              <button
                                key={i}
                                type="button"
                                className={
                                  ok ? "signal-lamp pass" : "signal-lamp fail"
                                }
                                aria-pressed={selectedSignal === i}
                                aria-label={
                                  ok
                                    ? `Test ${i + 1}: passed`
                                    : `Test ${i + 1}: failed. Click for details`
                                }
                                title={
                                  ok
                                    ? `Test ${i + 1}: passed`
                                    : `Test ${i + 1}: failed`
                                }
                                onClick={() =>
                                  setSelectedSignal((prev) =>
                                    prev === i ? null : i,
                                  )
                                }
                              />
                            );
                          },
                        )}
                      </div>
                    </div>
                  )}
                {!guest && selectedSignal !== null && runOutcome && (
                  <div className="case-grid signal-detail">
                    <div>
                      <span className="kicker">
                        Test {selectedSignal + 1} · Input
                      </span>
                      <pre>{runOutcome.input}</pre>
                    </div>
                    <div>
                      <span className="kicker">Your output</span>
                      <pre>{runOutcome.output}</pre>
                    </div>
                    <div>
                      <span className="kicker">Expected</span>
                      <pre>{runOutcome.expected}</pre>
                    </div>
                  </div>
                )}
                {runOutcome && (
                  <div className="case-grid">
                    <div>
                      <span className="kicker">Input</span>
                      <pre>{runOutcome.input}</pre>
                    </div>
                    <div>
                      <span className="kicker">Your output</span>
                      <pre>{runOutcome.output}</pre>
                    </div>
                    <div>
                      <span className="kicker">Expected</span>
                      <pre>{runOutcome.expected}</pre>
                    </div>
                  </div>
                )}
              </div>
            )}
          </section>
        </div>
      </div>
    </>
  );
}

function Code({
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
  sync,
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
  sync: React.MutableRefObject<((s: string) => void) | null>;
  notify: (s: string) => void;
}) {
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
          edit,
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

function SpeedChart({
  points,
}: {
  points: { size: number; ms: number | null; status: string }[];
}) {
  const valid = points.filter((p) => p.ms !== null) as {
    size: number;
    ms: number;
    status: string;
  }[];
  if (!valid.length) return null;
  const maxMs = Math.max(1, ...valid.map((p) => p.ms));
  const maxSize = Math.max(1, ...points.map((p) => p.size));
  const W = 280,
    H = 120,
    P = 18;
  const xy = (size: number, ms: number) => [
    P + (size / maxSize) * (W - P * 2),
    H - P - (ms / maxMs) * (H - P * 2),
  ];
  const poly = valid.map((p) => xy(p.size, p.ms).join(",")).join(" ");
  return (
    <svg
      className="speed-chart"
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label="Input size vs median runtime in milliseconds"
    >
      <line x1={P} y1={H - P} x2={W - P} y2={H - P} stroke="var(--border)" />
      <line x1={P} y1={P} x2={P} y2={H - P} stroke="var(--border)" />
      <polyline
        fill="none"
        stroke="var(--signal)"
        strokeWidth="2.5"
        points={poly}
      />
      {valid.map((p) => {
        const [x, y] = xy(p.size, p.ms);
        return (
          <circle key={p.size} cx={x} cy={y} r="3.5" fill="var(--peach)" />
        );
      })}
    </svg>
  );
}
