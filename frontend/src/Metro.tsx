import { useState } from "react";
import type { Problem } from "./Practice";
const notes: Record<string, string> = {
  Arrays:
    "Track a running total or a moving window. Try the smallest valid input before testing a longer sequence.",
  Strings:
    "Compare characters from both ends. Check odd and even lengths and repeated letters.",
  Hashing:
    "Decide what to remember from each step. Trace what happens when a key appears twice.",
  Stacks:
    "Write down what each push represents and which event should trigger a pop.",
  "Binary search":
    "Mark the range where the answer can still be. Verify that each comparison shrinks it.",
  "Linked lists":
    "Sketch three nodes. Save the next pointer before changing a link.",
  Trees:
    "Solve one leaf first. Decide what each subtree should return to its parent.",
  "Dynamic programming":
    "Name the state, write the smallest base case, then fill a tiny table by hand.",
};
const lines = [
  ["01", "Foundations", ["Arrays", "Strings", "Hashing"]],
  ["02", "Structures", ["Stacks", "Linked lists", "Trees"]],
  ["03", "Strategy", ["Binary search", "Dynamic programming"]],
] as const;
export type StationProblem = Problem & { status: string; topic: string };
export function Metro({
  rows,
  guest,
  station,
}: {
  rows: StationProblem[];
  guest: boolean;
  station?: string;
}) {
  const stops = [
    ...new Set([
      ...lines.flatMap((l) => [...l[2]]),
      ...rows.map((r) => r.topic),
    ]),
  ].filter((t) => rows.some((r) => r.topic === t));
  const [selected, pick] = useState(
    () =>
      (station && stops.includes(station) ? station : undefined) ??
      stops.find((t) =>
        rows.some((r) => r.topic === t && r.status !== "Solved"),
      ) ??
      stops[0],
  );
  const items = rows.filter((r) => r.topic === selected);
  const extra = stops.filter(
    (t) => !lines.some((l) => l[2].some((n) => n === t)),
  );
  return (
    <>
      <div className="flex flex-wrap justify-between items-center gap-3 my-4">
        <p>
          {guest ? "Sample progress · " : ""}
          {rows.filter((r) => r.status === "Solved").length} / {rows.length}{" "}
          solved · Choose a station
        </p>
        <a className="action secondary" href="#problems">
          Problem list →
        </a>
      </div>
      <div className="metro-grid">
        <div className="panel">
          {[...lines, ["04", "Extensions", extra] as const].map(
            ([id, name, topics]) => {
              const stations = topics.filter((t) => stops.includes(t));
              return (
                stations.length > 0 && (
                  <section className="rail" key={id}>
                    <h2>
                      {id} / {name}
                    </h2>
                    <div>
                      {stations.map((t) => {
                        const track = rows.filter((r) => r.topic === t);
                        const done = track.filter(
                          (r) => r.status === "Solved",
                        ).length;
                        return (
                          <button
                            key={t}
                            aria-pressed={selected === t}
                            onClick={() => pick(t)}
                          >
                            <i aria-hidden="true">
                              {done === track.length ? "✓" : ""}
                            </i>
                            {t}
                            <small>
                              {done} / {track.length}
                            </small>
                          </button>
                        );
                      })}
                    </div>
                  </section>
                )
              );
            },
          )}
        </div>
        <section className="panel" aria-live="polite">
          <span className="kicker">Now stopping at</span>
          <h2>{selected ?? "No stations available"}</h2>
          <p>{notes[selected]}</p>
          {items.map((p) => (
            <a
              className="station-link"
              key={p.slug}
              href={"#problem/" + p.slug}
            >
              {p.title}
              <small>
                {p.difficulty} · {p.status}
              </small>
            </a>
          ))}
        </section>
      </div>
    </>
  );
}
