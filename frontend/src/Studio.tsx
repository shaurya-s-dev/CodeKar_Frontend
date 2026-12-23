import {
  useEffect,
  useState,
  useRef,
  type ReactNode,
  type CSSProperties,
} from "react";
import { History, type Archive } from "./History";

import { Duck } from "./Duck";
import { CodeEditor } from "./CodeEditor";
import { Results } from "./Results";
import { SpeedCheck } from "./SpeedCheck";
import { personalKey, saveDraft } from "./drafts";
import { useDraft } from "./useDraft";
import { useExecution, type Submit, type Contract } from "./useExecution";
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
  submit: Submit;
};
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
}: Props) {
  const { slug } = item;
  const [history, tab] = useState(false);
  const owner = guest ? "guest" : "account:" + user;
  useEffect(() => {
    saveDraft(personalKey(owner, "last"), slug);
  }, [owner, slug]);
  const draft = useDraft(owner, slug);
  const { lang, code, current, reviewMode, initial, notify, message } = draft;
  const [mobileTab, setMobileTab] = useState<"problem" | "code" | "result">(
    "code",
  );
  const [width, resize] = useState(44);
  const [editorPct, setEditorPct] = useState(62);
  const [full, expand] = useState(false);
  const [zen, focusMode] = useState(false);
  useEffect(() => {
    if (!zen || full) return;
    const escape = (e: KeyboardEvent) => {
      if (
        e.key === "Escape" &&
        !e.defaultPrevented &&
        !document.querySelector("dialog[open]")
      )
        focusMode(false);
    };
    document.addEventListener("keydown", escape);
    return () => document.removeEventListener("keydown", escape);
  }, [zen, full]);
  const [elapsed, setElapsed] = useState(0);
  const title = useRef<HTMLHeadingElement>(null);
  const spent = useRef(0);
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
  const contract = (contracts as Record<string, Contract>)[slug];
  const job = useExecution(slug, draft, contract, submit, spent, () =>
    setMobileTab("result"),
  );
  const { panel: caseTab, tab: setCaseTab, custom: customInput } = job;
  const busy = !!job.action;
  const example = contract?.example || "";
  const sampleInput = contract ? JSON.stringify(contract.input) : "";
  const sampleExpected = contract ? JSON.stringify(contract.expected) : "";
  function edit(s: string) {
    job.invalidate();
    draft.edit(s);
  }
  function language(next: typeof lang) {
    job.invalidate();
    draft.language(next);
  }
  const idx = catalog.findIndex((p) => p.slug === slug);
  const prevProblem = idx > 0 ? catalog[idx - 1] : null;
  const nextProblem =
    idx >= 0 && idx < catalog.length - 1 ? catalog[idx + 1] : null;

  return (
    <>
      <div className="studio-bar" data-zen={zen}>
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
            title={
              lang === "JS"
                ? "Run without submitting"
                : "Local Run is available for JavaScript only"
            }
            onClick={() => job.execute("run")}
          >
            {job.action === "run"
              ? "Running…"
              : job.useCustom
                ? "Run custom"
                : "Run"}
          </button>
          <button
            type="button"
            className="primary action"
            id="submit"
            disabled={busy}
            onClick={(e) => {
              if (e.detail < 2) {
                tab(false);
                job.execute("submit");
              }
            }}
          >
            {guest ? "Save attempt" : "Submit"}
          </button>
        </div>
        <div className="focus-tools">
          <Duck topic={contract?.topic ?? ""} title={item.title} />
          <button
            className="action"
            aria-pressed={zen}
            onClick={() => {
              focusMode(!zen);
              if (!zen) setMobileTab("code");
            }}
          >
            {zen ? "Exit Zen" : "Zen"}
          </button>
          <div className="studio-timer" aria-label="Session timer">
            <span>{formatClock(elapsed)}</span>
          </div>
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
            onClick={() => {
              if (id === "problem") focusMode(false);
              setMobileTab(id);
            }}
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
                Review mode · Your original draft is saved separately.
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
            {caseTab !== "results" && (
              <span className="draft-notice" role="status">
                {message}
              </span>
            )}
            <CodeEditor
              key={lang + String(draft.reviewCopy)}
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
                notify,
              }}
              reviewCopy={draft.reviewCopy}
              switchDraft={
                draft.canSwitch
                  ? () => {
                      job.invalidate();
                      draft.switchDraft();
                    }
                  : undefined
              }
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
                  Guest · Local JS runs are ungraded
                </span>
              )}
              <a href="#history" className="ml-auto">
                My submissions →
              </a>
            </div>
            {caseTab === "cases" ? (
              <div className="case-box">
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
                <p className="quick-muted">
                  {lang === "JS"
                    ? "Enter a JSON array with one entry per argument. Run checks this input locally. Submit uses the official cases."
                    : "Custom runs require JavaScript. Submit grades this language against the official cases."}
                </p>
                <textarea
                  id="custom-input"
                  rows={3}
                  spellCheck={false}
                  maxLength={50000}
                  placeholder={sampleInput || "Enter JSON arguments..."}
                  value={customInput}
                  onChange={(e) => job.change(e.target.value)}
                />
              </div>
            ) : caseTab === "speed" ? (
              <SpeedCheck {...{ job, guest, slug, lang }} />
            ) : (
              <Results outcome={job.outcome} message={message} guest={guest} />
            )}
          </section>
        </div>
      </div>
    </>
  );
}
