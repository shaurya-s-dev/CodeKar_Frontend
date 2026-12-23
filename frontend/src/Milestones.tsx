import { useEffect, useRef, useState } from "react";
import type { Stats } from "./types";
import { community, month, rankIndex, ranks, recap } from "./dojo";

function poster(
  canvas: HTMLCanvasElement,
  title: string,
  result: ReturnType<typeof recap>,
  sample: boolean,
) {
  const c = canvas.getContext("2d")!;
  c.fillStyle = "#091322";
  c.fillRect(0, 0, 1080, 1350);
  function label(
    value: string,
    x: number,
    y: number,
    size: number,
    color = "#fff5e5",
    font = "sans-serif",
  ) {
    c.fillStyle = color;
    c.font = "bold " + size + "px " + font;
    c.fillText(value, x, y, 920);
  }
  const coral = "#ff6049",
    silver = "#bccce0";
  label("CodeKar  /  WRAPPED", 72, 106, 40, coral, "monospace");
  label(title, 68, 218, 86);
  label("in code.", 68, 310, 86);
  c.fillStyle = coral;
  c.beginPath();
  c.arc(807, 494, 162, 0, Math.PI * 2);
  c.fill();
  for (let i = 0; i < 27; i++) {
    const top = 634 - ((i * 89) % 173);
    c.fillStyle = "#172943";
    c.fillRect(i * 42, top, 40, 720 - top);
    for (let j = top + 14; j < 708; j += 24) {
      c.fillStyle = (j + i) % 5 === 0 ? "#ffbc80" : "#325073";
      c.fillRect(i * 42 + 9, j, 14, 8);
    }
  }
  c.fillStyle = "#091322";
  c.fillRect(0, 720, 1080, 630);
  label(String(result.solved), 66, 878, 160, coral);
  label(
    result.solved === 1 ? "problem solved" : "problems solved",
    72,
    938,
    44,
  );
  result.entries.forEach(([name, value], i) => {
    const x = 72 + (i % 2) * 480,
      y = 1030 + Math.floor(i / 2) * 136;
    label(name, x, y, 32, silver);
    label(value, x, y + 62, 50);
  });
  label(
    sample
      ? "SAMPLE ACTIVITY  /  GUEST MODE"
      : "LOCAL ACTIVITY  /  THIS DEVICE",
    72,
    1300,
    30,
    coral,
    "monospace",
  );
}
export function Milestones({
  stats,
  solved,
}: {
  stats: Stats;
  solved: number;
}) {
  const current = month(Date.now());
  const [key, choose] = useState(current);
  const sample = !!stats.sample;
  const data = community(stats.name, sample);
  const keys = [
    ...new Set([
      current,
      ...stats.attempts.map((a) => month(a.at)),
      ...Object.values(data.wins),
      ...Object.keys(data.helps),
    ]),
  ]
    .sort()
    .reverse();
  const title = (value: string) =>
    new Date(value + "-01T12:00:00").toLocaleDateString("en-US", {
      month: "long",
      year: "numeric",
    });
  const result = recap(stats.attempts, key, data);
  const helped = new Set(Object.values(data.helps).flat()).size;
  const index = rankIndex(solved, helped);
  const next = ranks[index + 1];
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    if (canvas.current) poster(canvas.current, title(key), result, sample);
  }, [key, result, sample]);
  function download() {
    canvas.current?.toBlob((blob) => {
      if (!blob) return;
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "CodeKar-" + key + ".png";
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 30000);
    });
  }
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <article className="panel min-w-0">
        <h2>CodeKar Wrapped</h2>
        <div className="flex flex-wrap items-center gap-4">
          <div style={{ flex: "1 1 230px", minWidth: 0 }}>
            <select
              aria-label="Recap month"
              className="btn"
              value={key}
              onChange={(e) => choose(e.target.value)}
            >
              {keys.map((k) => (
                <option key={k} value={k}>
                  {title(k)}
                </option>
              ))}
            </select>
            {result.active ? (
              <>
                <p aria-live="polite">
                  <strong>
                    {result.solved}{" "}
                    {result.solved === 1 ? "problem" : "problems"} solved
                  </strong>
                </p>
                {result.entries.map(([name, value]) => (
                  <div className="flex justify-between gap-2 my-2" key={name}>
                    {name}
                    <strong>{value}</strong>
                  </div>
                ))}
                <button
                  type="button"
                  className="btn btn-primary mt-3"
                  onClick={download}
                >
                  Download PNG ↓
                </button>
              </>
            ) : (
              <p>No recorded activity for this month.</p>
            )}
          </div>
          {result.active && (
            <canvas
              ref={canvas}
              aria-hidden="true"
              width="1080"
              height="1350"
              style={{
                width: "min(100%, 180px)",
                height: "auto",
                borderRadius: 12,
              }}
            />
          )}
        </div>
        <p>
          {sample
            ? "Sample activity · Guest mode"
            : "Battle wins and hint replies tracked on this device only."}{" "}
          A dash means no record.
        </p>
      </article>
      <article className="panel min-w-0">
        <h2>Coding Dojo</h2>
        <strong style={{ fontSize: "2rem", color: "var(--primary-color)" }}>
          {ranks[index]?.[0] ?? "Unranked"}
        </strong>
        <p>
          {next
            ? index === 4
              ? Math.max(0, 5 - helped) +
                " more distinct opponents to help for Sensei"
              : next[1] - solved + " more to reach " + next[0]
            : "Sensei reached"}
        </p>
        {next && (
          <progress
            aria-label={"Progress to " + next[0]}
            className="w-full"
            style={{ accentColor: "var(--primary-color)" }}
            max={index === 4 ? 5 : next[1]}
            value={index === 4 ? helped : solved}
          />
        )}
        {ranks.map(([name, goal], i) => (
          <div
            key={name}
            className="flex justify-between gap-2 my-3"
            aria-current={i === index ? "step" : undefined}
          >
            <strong>
              {i <= index ? "✓ " : ""}
              {name}
            </strong>
            <span>
              {i === 5
                ? "500 solves + help 5 people"
                : goal === 1
                  ? "First solve"
                  : goal + " solves"}
            </span>
          </div>
        ))}
        <p>
          {sample ? "Sample rank · " : ""}Distinct problems in graded history ·{" "}
          {helped} opponents helped with hints.
        </p>
      </article>
    </div>
  );
}
