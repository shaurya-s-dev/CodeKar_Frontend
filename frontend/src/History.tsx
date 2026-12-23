import { Fragment, useState, useEffect } from "react";
import { languages, type Language } from "./drafts";
type RecordRow = {
  id: number;
  language: string;
  verdict: string;
  createdAt?: string;
  problemSlug?: string;
  code?: string;
};
export type Archive = {
  history: () => Promise<RecordRow[]>;
  submission: (id: number) => Promise<{ problemSlug: string; code: string }>;
};
export function History({ api, slug }: { api: Archive; slug?: string }) {
  const [language, choose] = useState("");
  const [verdict, filter] = useState("");
  const [query, search] = useState("");
  const [selected, view] = useState<number>();
  const [rows, set] = useState<RecordRow[]>();
  const [error, fail] = useState("");
  const [revision, retry] = useState(0);
  useEffect(() => {
    let active = true;
    async function load() {
      const list = (await api.history()).slice().sort((a, b) => b.id - a.id);
      const output: RecordRow[] = [];
      for (let i = 0; i < list.length; i += 4) {
        if (!active) return;
        const batch = await Promise.all(
          list.slice(i, i + 4).map(async (row) => {
            if (
              row.problemSlug &&
              ((slug && row.problemSlug !== slug) || row.code !== undefined)
            )
              return row;
            return { ...row, ...(await api.submission(row.id)) };
          }),
        );
        output.push(...batch.filter((r) => !slug || r.problemSlug === slug));
        if (active && output.length) set([...output]);
      }
      if (active) set(output);
    }
    load().catch((e) => {
      if (active) fail(e.message);
    });
    return () => {
      active = false;
    };
  }, [api, slug, revision]);
  if (error)
    return (
      <p role="alert">
        {error}{" "}
        <button
          className="action"
          onClick={() => {
            fail("");
            retry(revision + 1);
          }}
        >
          Retry
        </button>
      </p>
    );
  if (!rows) return <p role="status">Loading submissions…</p>;
  const results = rows.filter(
    (r) =>
      (!language || r.language === language) &&
      (!verdict || r.verdict === verdict) &&
      r.problemSlug
        ?.replaceAll("-", " ")
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  );
  return (
    <div id="records" className="min-w-0">
      <div className="flex gap-2 flex-wrap my-4">
        {!slug && (
          <input
            aria-label="Find problem"
            placeholder="Find problem"
            type="search"
            value={query}
            onChange={(e) => search(e.target.value)}
          />
        )}
        <select
          aria-label="Language filter"
          value={language}
          onChange={(e) => choose(e.target.value)}
        >
          <option value="">All languages</option>
          {[...new Set(rows.map((r) => r.language))].map((l) => (
            <option key={l} value={l}>
              {languages[l as Language]?.[0] || l}
            </option>
          ))}
        </select>
        <select
          aria-label="Verdict filter"
          value={verdict}
          onChange={(e) => filter(e.target.value)}
        >
          <option value="">All verdicts</option>
          {[...new Set(rows.map((r) => r.verdict))].map((v) => (
            <option key={v}>{v}</option>
          ))}
        </select>
      </div>
      {!results.length ? (
        <p className="empty-state">
          {rows.length
            ? "No matching submissions. Clear your filters to see all attempts."
            : "No submissions yet. Pick a problem to submit your first solution."}{" "}
          {rows.length ? (
            <button
              className="action secondary"
              onClick={() => {
                choose("");
                filter("");
                search("");
              }}
            >
              Clear filters
            </button>
          ) : (
            <a href="#problems">Browse problems →</a>
          )}
        </p>
      ) : (
        <div className="overflow-x-auto">
          <table className="text-left w-full">
            <thead>
              <tr>
                <th>Problem</th>
                <th>Language</th>
                <th>Verdict</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {results.map((r) => (
                <Fragment key={r.id}>
                  <tr>
                    <td>
                      <button
                        className="action capitalize"
                        aria-expanded={r.id === selected}
                        onClick={() =>
                          view(selected === r.id ? undefined : r.id)
                        }
                      >
                        #{r.id} {r.problemSlug?.replaceAll("-", " ")}
                      </button>
                    </td>
                    <td>
                      {languages[r.language as Language]?.[0] || r.language}
                    </td>
                    <td>{r.verdict}</td>
                    <td>
                      {r.createdAt
                        ? new Date(r.createdAt).toLocaleString()
                        : "—"}
                    </td>
                  </tr>
                  {r.id === selected && (
                    <tr>
                      <td colSpan={4}>
                        <a href={"#problem/" + r.problemSlug}>Open problem →</a>
                        <pre>{r.code}</pre>
                      </td>
                    </tr>
                  )}
                </Fragment>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
