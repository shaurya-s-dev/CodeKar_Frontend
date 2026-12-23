import { personalKey } from "./drafts";
import { Fragment, useMemo, useState } from "react";
import { guides, startHereSlugs } from "./hints";
import { readRevisionQueue, sampleRevisionQueue, toDateKey } from "./revision";

export type Problem = { title: string; slug: string; difficulty: string };
type Row = Problem & { topic: string; status: string };

const titleCase = (s: string) =>
  s ? s[0].toUpperCase() + s.slice(1).toLowerCase() : s;

function loadSet(key: string): Set<string> {
  try {
    const raw = localStorage.getItem(key);
    return new Set(raw ? (JSON.parse(raw) as string[]) : []);
  } catch {
    return new Set();
  }
}

function saveLastProblem(slug: string, owner: string) {
  try {
    localStorage.setItem(personalKey(owner, "last"), slug);
  } catch {
    /* ignore storage errors */
  }
}

function getLastProblem(owner: string): string | null {
  try {
    return localStorage.getItem(personalKey(owner, "last"));
  } catch {
    return null;
  }
}

export function Practice({
  rows,
  guest,
  ready,
  user = "",
}: {
  rows: Row[];
  guest: boolean;
  ready: boolean;
  user?: string;
}) {
  const owner = guest ? "guest" : "account:" + user;
  const [filters, set] = useState({
    topic: "",
    difficulty: "",
    status: "",
    query: "",
  });
  const [sheet, setSheet] = useState<"" | "start" | "all">("");
  const [sort, order] = useState("Number");
  const [bookmarks, setBookmarks] = useState<Set<string>>(() =>
    loadSet(personalKey(owner, "bookmarks")),
  );
  const [expanded, setExpanded] = useState<string | null>(null);
  const [hintLevel, setHintLevel] = useState<Record<string, number>>({});

  const toggleBookmark = (slug: string) => {
    setBookmarks((prev) => {
      const next = new Set(prev);
      if (next.has(slug)) next.delete(slug);
      else next.add(slug);
      try {
        localStorage.setItem(
          personalKey(owner, "bookmarks"),
          JSON.stringify([...next]),
        );
      } catch {
        /* ignore */
      }
      return next;
    });
  };

  const openProblem = (slug: string, review = false) => {
    saveLastProblem(slug, owner);
    try {
      if (review) sessionStorage.setItem(personalKey(owner, "review"), slug);
      else sessionStorage.removeItem(personalKey(owner, "review"));
    } catch {
      /* ignore */
    }
    location.hash = "problem/" + slug;
  };

  const today = toDateKey();
  const revisionMap = useMemo(
    () =>
      guest ? sampleRevisionQueue(today) : readRevisionQueue("account:" + user),
    [guest, user, today],
  );
  const dueItems = Object.values(revisionMap)
    .filter((e) => e.stage < 3 && e.dueDate <= today)
    .map((e) => ({
      ...e,
      title: rows.find((r) => r.slug === e.slug)?.title || e.slug,
    }));
  const upcomingItems = Object.values(revisionMap)
    .filter((e) => e.stage < 3 && e.dueDate > today)
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate))
    .slice(0, 4)
    .map((e) => ({
      ...e,
      title: rows.find((r) => r.slug === e.slug)?.title || e.slug,
    }));
  const masteredCount = Object.values(revisionMap).filter(
    (e) => e.stage === 3,
  ).length;

  const topics = useMemo(() => [...new Set(rows.map((p) => p.topic))], [rows]);
  const statuses = useMemo(
    () => [...new Set(rows.map((p) => p.status))],
    [rows],
  );
  const levels = ["EASY", "MEDIUM", "HARD"];

  const results = rows
    .map((p, i) => ({ ...p, n: i + 1 }))
    .filter((p) => {
      if (sheet === "start" && !startHereSlugs.has(p.slug)) return false;
      return (
        p.title.toLowerCase().includes(filters.query.trim().toLowerCase()) &&
        (["topic", "difficulty", "status"] as const).every(
          (k) => !filters[k] || p[k] === filters[k],
        )
      );
    });

  if (sort === "Title") results.sort((a, b) => a.title.localeCompare(b.title));
  if (sort === "Difficulty")
    results.sort(
      (a, b) => levels.indexOf(a.difficulty) - levels.indexOf(b.difficulty),
    );
  if (sort === "Bookmarked")
    results.sort(
      (a, b) => Number(bookmarks.has(b.slug)) - Number(bookmarks.has(a.slug)),
    );

  const solvedCount = (list: Row[]) =>
    list.filter((p) => p.status === "Solved").length;
  const startRows = rows.filter((p) => startHereSlugs.has(p.slug));
  const dayIndex = rows.length
    ? Math.floor(Date.now() / 86400000) % rows.length
    : 0;
  const potd = rows[dayIndex];
  const lastSlug = getLastProblem(owner);
  const lastProblem = rows.find((p) => p.slug === lastSlug) || rows[0];

  const chips = Object.entries(filters).filter(([, v]) => Boolean(v));

  return (
    <div className="practice-shell">
      <div className="practice-meta">
        <p className="practice-status-line">
          {guest
            ? "Guest mode · Sample progress (not graded)"
            : ready
              ? "Local grading · Five languages"
              : "Local grading offline · Solutions still save"}
        </p>

        <div className="practice-quick" aria-label="Quick start">
          <div className="quick-card revision-card">
            <small>
              {guest ? "Revision queue · Sample" : "Revision queue"}
              {masteredCount > 0 ? ` · ${masteredCount} mastered` : ""}
            </small>
            <strong>Due today ({dueItems.length})</strong>
            <div className="revision-links">
              {dueItems.length > 0 ? (
                dueItems.slice(0, 2).map((item) => (
                  <button
                    key={item.slug}
                    type="button"
                    className="revision-btn"
                    onClick={() => openProblem(item.slug, true)}
                  >
                    Review {item.title} →
                  </button>
                ))
              ) : (
                <span className="quick-muted">Nothing due today</span>
              )}
              {upcomingItems.length > 0 && (
                <span className="quick-muted">
                  Next:{" "}
                  {upcomingItems
                    .slice(0, 2)
                    .map((u) => `${u.title} (${u.dueDate.slice(5)})`)
                    .join(", ")}
                </span>
              )}
            </div>
          </div>
          {potd && (
            <button
              type="button"
              className="quick-card"
              onClick={() => openProblem(potd.slug)}
            >
              <small>Problem of the day</small>
              <strong>{potd.title}</strong>
              <span className={potd.difficulty}>
                {titleCase(potd.difficulty)}
              </span>
            </button>
          )}
          {lastProblem && (
            <button
              type="button"
              className="quick-card"
              onClick={() => openProblem(lastProblem.slug)}
            >
              <small>Continue where you left off</small>
              <strong>{lastProblem.title}</strong>
              <span className="quick-link">Resume →</span>
            </button>
          )}
          {rows.length > 0 && (
            <button
              type="button"
              className="action secondary random-btn"
              onClick={() =>
                openProblem(rows[Math.floor(Math.random() * rows.length)].slug)
              }
            >
              Random problem
            </button>
          )}
        </div>
      </div>

      <div className="practice-grid">
        <aside className="practice-sidebar panel" aria-label="Study sheets">
          <div className="kicker">Study sheets</div>
          <div className="sheet-list">
            <button
              type="button"
              className={sheet === "start" ? "sheet-btn active" : "sheet-btn"}
              aria-pressed={sheet === "start"}
              onClick={() => setSheet(sheet === "start" ? "" : "start")}
            >
              <div>
                <strong>Start here ({startRows.length})</strong>
                <small>
                  {solvedCount(startRows)}/{startRows.length} solved
                </small>
              </div>
              <progress
                max={Math.max(1, startRows.length)}
                value={solvedCount(startRows)}
              />
            </button>
            <button
              type="button"
              className={sheet === "all" ? "sheet-btn active" : "sheet-btn"}
              aria-pressed={sheet === "all"}
              onClick={() => setSheet(sheet === "all" ? "" : "all")}
            >
              <div>
                <strong>Interview basics ({rows.length})</strong>
                <small>
                  {solvedCount(rows)}/{rows.length} solved
                </small>
              </div>
              <progress
                max={Math.max(1, rows.length)}
                value={solvedCount(rows)}
              />
            </button>
          </div>

          <div className="kicker sidebar-topic-head">Topics</div>
          <ul className="topic-nav">
            <li>
              <button
                type="button"
                className={
                  filters.topic === "" ? "topic-btn active" : "topic-btn"
                }
                onClick={() => set({ ...filters, topic: "" })}
              >
                <span>All topics</span>
                <small>{rows.length}</small>
              </button>
            </li>
            {topics.map((t) => {
              const count = rows.filter((r) => r.topic === t).length;
              return (
                <li key={t}>
                  <button
                    type="button"
                    className={
                      filters.topic === t ? "topic-btn active" : "topic-btn"
                    }
                    onClick={() =>
                      set({ ...filters, topic: filters.topic === t ? "" : t })
                    }
                  >
                    <span>{t}</span>
                    <small>{count}</small>
                  </button>
                </li>
              );
            })}
          </ul>
        </aside>

        <section className="practice-main min-w-0" aria-label="Problem list">
          <div className="practice-toolbar">
            <input
              type="search"
              placeholder="Search problems"
              aria-label="Search problems"
              value={filters.query}
              onChange={(e) => set({ ...filters, query: e.target.value })}
            />
            <select
              aria-label="Filter by topic"
              value={filters.topic}
              onChange={(e) => set({ ...filters, topic: e.target.value })}
            >
              <option value="">All topics</option>
              {topics.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
            <select
              aria-label="Filter by difficulty"
              value={filters.difficulty}
              onChange={(e) => set({ ...filters, difficulty: e.target.value })}
            >
              <option value="">All difficulties</option>
              {levels.map((l) => (
                <option key={l} value={l}>
                  {titleCase(l)}
                </option>
              ))}
            </select>
            <select
              aria-label="Filter by status"
              disabled={!ready}
              value={filters.status}
              onChange={(e) => set({ ...filters, status: e.target.value })}
            >
              <option value="">All statuses</option>
              {statuses.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
            <select
              aria-label="Sort by"
              value={sort}
              onChange={(e) => order(e.target.value)}
            >
              {["Number", "Title", "Difficulty", "Bookmarked"].map((k) => (
                <option key={k}>{k}</option>
              ))}
            </select>
          </div>

          <div className="practice-chips" role="status">
            <span className="chip-count">
              {results.length} of {rows.length} problems
            </span>
            {sheet && (
              <button
                type="button"
                className="chip"
                onClick={() => setSheet("")}
              >
                {sheet === "start"
                  ? "Start here (10)"
                  : "Interview basics (25)"}{" "}
                ×
              </button>
            )}
            {chips.map(([k, v]) => (
              <button
                type="button"
                className="chip"
                key={k}
                onClick={() => set({ ...filters, [k]: "" })}
              >
                {k === "difficulty" ? titleCase(v) : v} ×
              </button>
            ))}
            {(chips.length > 0 || sheet) && (
              <button
                type="button"
                className="chip-clear"
                onClick={() => {
                  set({ query: "", topic: "", difficulty: "", status: "" });
                  setSheet("");
                }}
              >
                Clear all
              </button>
            )}
          </div>

          <div className="practice-table-wrap">
            <table className="practice-table">
              <thead>
                <tr>
                  <th className="col-status" aria-label="Status">
                    Status
                  </th>
                  <th className="col-title">Problem</th>
                  <th className="col-topic">Topic</th>
                  <th className="col-diff">Difficulty</th>
                  <th className="col-save" aria-label="Bookmark">
                    Save
                  </th>
                </tr>
              </thead>
              <tbody>
                {results.map((p) => {
                  const isOpen = expanded === p.slug;
                  const g = guides[p.slug];
                  const level = hintLevel[p.slug] ?? 0;
                  const saved = bookmarks.has(p.slug);
                  return (
                    <Fragment key={p.slug}>
                      <tr
                        className={
                          isOpen ? "practice-row selected" : "practice-row"
                        }
                        onClick={() => openProblem(p.slug)}
                      >
                        <td
                          className="col-status"
                          aria-label={p.status}
                          title={p.status}
                        >
                          <span
                            className={
                              p.status === "Solved"
                                ? "status-dot solved"
                                : p.status === "Attempted"
                                  ? "status-dot tried"
                                  : "status-dot"
                            }
                          >
                            {p.status === "Solved"
                              ? "✓"
                              : p.status === "Attempted"
                                ? "◐"
                                : "○"}
                          </span>
                        </td>
                        <td className="col-title">
                          <div className="row-title-cell">
                            <span className="row-num">{p.n}.</span>
                            <a
                              href={"#problem/" + p.slug}
                              onClick={(e) => {
                                e.stopPropagation();
                                saveLastProblem(p.slug, owner);
                                try {
                                  sessionStorage.removeItem(
                                    personalKey(owner, "review"),
                                  );
                                } catch {
                                  /* Storage is optional */
                                }
                              }}
                            >
                              {p.title}
                            </a>
                            {g && (
                              <button
                                type="button"
                                className="hint-toggle"
                                aria-expanded={isOpen}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setExpanded(isOpen ? null : p.slug);
                                }}
                              >
                                {isOpen ? "Hide hints" : "Hints"}
                              </button>
                            )}
                          </div>
                        </td>
                        <td className="col-topic">
                          <span className="topic-tag">{p.topic}</span>
                        </td>
                        <td className="col-diff">
                          <span className={p.difficulty}>
                            {titleCase(p.difficulty)}
                          </span>
                        </td>
                        <td className="col-save">
                          <button
                            type="button"
                            className={
                              saved ? "bookmark-btn on" : "bookmark-btn"
                            }
                            aria-label={
                              saved
                                ? `Remove bookmark for ${p.title}`
                                : `Bookmark ${p.title}`
                            }
                            aria-pressed={saved}
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleBookmark(p.slug);
                            }}
                          >
                            {saved ? "★" : "☆"}
                          </button>
                        </td>
                      </tr>
                      {isOpen && g && (
                        <tr className="hint-drawer-row">
                          <td colSpan={5}>
                            <div className="hint-drawer">
                              <div className="tools">
                                <button
                                  type="button"
                                  className="action secondary"
                                  onClick={() =>
                                    setHintLevel((h) => ({
                                      ...h,
                                      [p.slug]: Math.max(1, level),
                                    }))
                                  }
                                >
                                  {level >= 1 ? "Hint 1 shown" : "Show hint 1"}
                                </button>
                                <button
                                  type="button"
                                  className="action secondary"
                                  onClick={() =>
                                    setHintLevel((h) => ({
                                      ...h,
                                      [p.slug]: Math.max(2, level),
                                    }))
                                  }
                                >
                                  {level >= 2 ? "Hint 2 shown" : "Show hint 2"}
                                </button>
                                <button
                                  type="button"
                                  className="action secondary"
                                  onClick={() =>
                                    setHintLevel((h) => ({
                                      ...h,
                                      [p.slug]: 3,
                                    }))
                                  }
                                >
                                  {level >= 3
                                    ? "Approach shown"
                                    : "Show approach"}
                                </button>
                              </div>
                              {level >= 1 && (
                                <p>
                                  <strong>Hint 1:</strong> {g.hint1}
                                </p>
                              )}
                              {level >= 2 && (
                                <p>
                                  <strong>Hint 2:</strong> {g.hint2}
                                </p>
                              )}
                              {level >= 3 && (
                                <p>
                                  <strong>Approach:</strong> {g.approach}{" "}
                                  <span className="complexity-pill">
                                    Time {g.time} · Space {g.space}
                                  </span>
                                </p>
                              )}
                            </div>
                          </td>
                        </tr>
                      )}
                    </Fragment>
                  );
                })}
              </tbody>
            </table>
          </div>

          {!results.length && (
            <p className="empty-state">
              {rows.length
                ? "No matching problems. Try another title or clear your filters."
                : "No problems published yet."}
            </p>
          )}
        </section>

        <aside className="practice-progress panel" aria-label="Your progress">
          <div className="kicker">
            {guest ? "Progress · Sample data" : "Your progress"}
          </div>
          <div className="progress-total">
            <strong>
              {solvedCount(rows)} / {rows.length}
            </strong>
            <span>solved</span>
          </div>
          <div className="progress-section">
            <h3>By difficulty</h3>
            {levels.map((lvl) => {
              const subset = rows.filter((r) => r.difficulty === lvl);
              const done = solvedCount(subset);
              return (
                <div key={lvl} className="progress-row">
                  <span className={lvl}>{titleCase(lvl)}</span>
                  <progress max={Math.max(1, subset.length)} value={done} />
                  <small>
                    {done}/{subset.length}
                  </small>
                </div>
              );
            })}
          </div>
          <div className="progress-section">
            <h3>By topic</h3>
            {topics.map((t) => {
              const subset = rows.filter((r) => r.topic === t);
              const done = solvedCount(subset);
              return (
                <div key={t} className="progress-row">
                  <span className="progress-topic-name">{t}</span>
                  <progress max={Math.max(1, subset.length)} value={done} />
                  <small>
                    {done}/{subset.length}
                  </small>
                </div>
              );
            })}
          </div>
        </aside>
      </div>
    </div>
  );
}
