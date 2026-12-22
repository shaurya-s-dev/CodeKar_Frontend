import { useState, useRef } from "react";
export type Problem = { title: string; slug: string; difficulty: string };
type Row = Problem & { topic: string; status: string };
export function Practice({
  rows,
  guest,
  ready,
}: {
  rows: Row[];
  guest: boolean;
  ready: boolean;
}) {
  const [filters, set] = useState({
    topic: "",
    difficulty: "",
    status: "",
    query: "",
  });
  const [sort, order] = useState("Number");
  const dialog = useRef<HTMLDialogElement>(null);
  const results = rows
    .map((p, i) => ({ ...p, n: i + 1 }))
    .filter(
      (p) =>
        p.title.toLowerCase().includes(filters.query.trim().toLowerCase()) &&
        (["topic", "difficulty", "status"] as const).every(
          (k) => !filters[k] || p[k] === filters[k],
        ),
    );
  const levels = ["EASY", "MEDIUM", "HARD"];
  if (sort === "Title") results.sort((a, b) => a.title.localeCompare(b.title));
  if (sort === "Difficulty")
    results.sort(
      (a, b) => levels.indexOf(a.difficulty) - levels.indexOf(b.difficulty),
    );
  const rail = (group: string) => (
    <>
      {(["topic", "difficulty", "status"] as const).map((k) => (
        <fieldset key={k} disabled={k === "status" && !ready}>
          <legend className="capitalize font-bold">{k}</legend>
          {["", ...new Set(rows.map((p) => p[k]))].map((value) => (
            <label key={value} className="flex items-center gap-2 py-1">
              <input
                type="radio"
                name={group + k}
                checked={filters[k] === value}
                onChange={() => set({ ...filters, [k]: value })}
              />
              {value || "All"}
            </label>
          ))}
        </fieldset>
      ))}
    </>
  );
  return (
    <>
      <p>
        {guest
          ? "Guest mode · Sample progress and ungraded attempts"
          : ready
            ? "Local grading · Five languages"
            : "Local grading offline · You can still save solutions"}
      </p>
      {ready && (
        <p className="my-4">
          {rows.filter((p) => p.status === "Solved").length} / {rows.length}{" "}
          solved · {rows.filter((p) => p.status === "Attempted").length}{" "}
          attempted
        </p>
      )}
      <div className="grid gap-6 lg:grid-cols-[14rem_1fr]">
        <aside className="panel hidden lg:block self-start">
          {rail("desktop")}
        </aside>
        <div className="min-w-0">
          <div className="flex gap-2 flex-wrap">
            <input
              className="min-w-0 flex-1"
              type="search"
              placeholder="Search"
              aria-label="Search problems"
              value={filters.query}
              onChange={(e) => set({ ...filters, query: e.target.value })}
            />
            <select
              aria-label="Sort by"
              value={sort}
              onChange={(e) => order(e.target.value)}
            >
              {["Number", "Title", "Difficulty"].map((k) => (
                <option key={k}>{k}</option>
              ))}
            </select>
            <button
              className="action lg:hidden!"
              onClick={() => dialog.current?.showModal()}
            >
              Filters
            </button>
          </div>
          <dialog className="panel" aria-label="Filter problems" ref={dialog}>
            <button className="action" onClick={() => dialog.current?.close()}>
              Show {results.length} results
            </button>
            {rail("drawer")}
          </dialog>
          <div className="my-4 flex items-center gap-2 flex-wrap" role="status">
            {results.length} of {rows.length} problems
            {Object.entries(filters).map(
              ([k, v]) =>
                v && (
                  <button
                    className="action break-all"
                    key={k}
                    onClick={() => set({ ...filters, [k]: "" })}
                  >
                    {v} ×
                  </button>
                ),
            )}
            {Object.values(filters).some(Boolean) && (
              <button
                className="action"
                onClick={() =>
                  set({ query: "", topic: "", difficulty: "", status: "" })
                }
              >
                Clear all
              </button>
            )}
          </div>
          <table className="w-full text-left">
            <thead>
              <tr>
                <th aria-label="Status">✓</th>
                <th>#</th>
                <th>Title</th>
                <th className="hidden md:table-cell">Topic</th>
                <th>Difficulty</th>
              </tr>
            </thead>
            <tbody>
              {results.map((p) => (
                <tr key={p.slug}>
                  <td aria-label={p.status} title={p.status}>
                    {p.status === "Solved"
                      ? "✓"
                      : p.status === "Attempted"
                        ? "◐"
                        : "○"}
                  </td>
                  <td>{p.n}</td>
                  <td>
                    <a href={"#problem/" + p.slug}>{p.title}</a>
                    <small className="block md:hidden">{p.topic}</small>
                  </td>
                  <td className="hidden md:table-cell">{p.topic}</td>
                  <td>
                    <span className={p.difficulty}>{p.difficulty}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {!results.length && (
            <p>
              {rows.length
                ? "No matches. Try another title or clear filters."
                : "No problems published yet."}
            </p>
          )}
        </div>
      </div>
    </>
  );
}
