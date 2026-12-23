import { useState } from "react";
import type { Attempt, Overview } from "./types";
import type { Problem } from "./Practice";
import { contracts } from "../js/contracts.js";

const accepted = (a: Attempt) => a.verdict === "ACCEPTED";

export function topicStamps(
  catalog: Problem[],
  solved: Set<string>,
  topics: Record<string, { topic: string }> = contracts as Record<
    string,
    { topic: string }
  >,
) {
  const groups = new Map<string, string[]>();
  for (const p of catalog) {
    const topic = topics[p.slug]?.topic || "Other";
    const list = groups.get(topic) ?? [];
    list.push(p.slug);
    groups.set(topic, list);
  }
  return Array.from(groups.entries()).map(([topic, slugs]) => ({
    topic,
    total: slugs.length,
    done: slugs.filter((s) => solved.has(s)).length,
    earned: slugs.length > 0 && slugs.every((s) => solved.has(s)),
  }));
}

function downloadPassPng(
  displayName: string,
  rankLabel: string,
  stamps: { topic: string; earned: boolean }[],
) {
  const canvas = document.createElement("canvas");
  canvas.width = 640;
  canvas.height = 360;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  ctx.fillStyle = "#090f18";
  ctx.fillRect(0, 0, 640, 360);
  ctx.strokeStyle = "#ff452d";
  ctx.lineWidth = 4;
  ctx.strokeRect(14, 14, 612, 332);
  ctx.fillStyle = "#ff715c";
  ctx.font = "bold 16px monospace";
  ctx.fillText("CODEKAR · TRAIN PASS", 38, 56);
  ctx.fillStyle = "#fff5e5";
  ctx.font = "bold 36px sans-serif";
  ctx.fillText(displayName, 38, 112);
  ctx.fillStyle = "#ffae77";
  ctx.font = "18px monospace";
  ctx.fillText(rankLabel, 38, 148);
  ctx.fillStyle = "#b3becc";
  ctx.font = "14px monospace";
  ctx.fillText("TOPIC STAMPS", 38, 198);
  stamps.forEach((s, i) => {
    const col = i % 4;
    const row = Math.floor(i / 4);
    const x = 38 + col * 144;
    const y = 216 + row * 56;
    ctx.strokeStyle = s.earned ? "#ff452d" : "#304054";
    ctx.lineWidth = 2;
    ctx.strokeRect(x, y, 134, 42);
    ctx.fillStyle = s.earned ? "#ffae77" : "#6c7a8d";
    ctx.font = "bold 12px monospace";
    ctx.fillText(s.topic.slice(0, 14), x + 10, y + 25);
  });
  const a = document.createElement("a");
  a.download = "codekar-train-pass.png";
  a.href = canvas.toDataURL("image/png");
  a.click();
}

export function Profile({ stats, catalog }: Overview) {
  const custom = stats.custom || {};
  const [name, setName] = useState((stats.sample && custom.name) || stats.name);
  const [icon, setIcon] = useState((stats.sample && custom.icon) || "byte");
  const solved = new Set(stats.attempts.filter(accepted).map((a) => a.slug));
  const stamps = topicStamps(catalog, solved);
  const rankIndex = stats.ranking.findIndex((r) => r.name === stats.name);
  const rankLabel = stats.sample
    ? `Sample rank: #${rankIndex >= 0 ? rankIndex + 1 : "—"}`
    : rankIndex >= 0
      ? `Rank #${rankIndex + 1}`
      : "Outside the current standings";
  const displayName = name.trim() || "Guest";

  const awards: [string, string, string, number | boolean][] = [
    ["terminal", "First commit", "Submit a solution", stats.attempts.length],
    ["mountain", "Summit", "Solve three problems", solved.size >= 3],
    ["byte", "Duelist", "Win a match", stats.wins],
    ["disk", "Cup holder", "Win a tournament", stats.cups],
    [
      "mountain",
      "Full clear",
      "Solve every problem",
      catalog.length && solved.size === catalog.length,
    ],
  ];
  return (
    <>
      <div className="kicker">
        {stats.sample ? "Guest · sample activity" : "Account"}
      </div>
      <div className="profileBanner panel">
        <img src={"assets/" + icon + ".svg"} alt="" width="74" />
        <div>
          <h1>{displayName}</h1>
          <span>
            {solved.size} solved · {stats.wins} wins · {stats.cups}{" "}
            {stats.cups === 1 ? "cup" : "cups"}
          </span>
        </div>
      </div>

      <section className="train-pass panel my-4" aria-label="Train pass">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div>
            <div className="kicker">Train Pass</div>
            <h2>{displayName}</h2>
            <p className="pass-rank">{rankLabel}</p>
          </div>
          <button
            type="button"
            className="action primary"
            onClick={() => downloadPassPng(displayName, rankLabel, stamps)}
          >
            Download PNG
          </button>
        </div>
        <div className="stamp-grid">
          {stamps.map((s) => (
            <div
              key={s.topic}
              className={s.earned ? "stamp earned" : "stamp locked"}
            >
              <strong>{s.topic}</strong>
              <small>
                {s.done}/{s.total} {s.earned ? "Stamped" : "Locked"}
              </small>
            </div>
          ))}
        </div>
        <small className="pass-note">
          Stamps unlock when every problem in a topic is solved. No email is
          included.
        </small>
      </section>

      {stats.sample && (
        <div className="tools my-4">
          <label>
            Display name{" "}
            <input
              maxLength={22}
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                custom.name = e.target.value;
              }}
            />
          </label>
          {["byte", "mountain", "terminal", "disk"].map((i) => (
            <button
              className="action"
              key={i}
              aria-label={"Choose " + i}
              aria-pressed={i === icon}
              onClick={() => {
                setIcon(i);
                custom.icon = i;
              }}
            >
              <img alt="" width="26" src={"assets/" + i + ".svg"} />
            </button>
          ))}
        </div>
      )}
      <details className="panel my-4">
        <summary>Public card preview</summary>
        <div className="flex gap-3 items-center">
          <img src={"assets/" + icon + ".svg"} alt="" width={48} />
          <strong>{displayName}</strong>
        </div>
        <p>
          {stats.sample ? "Sample badges · " : ""}
          {awards
            .filter((a) => a[3])
            .map((a) => a[1])
            .join(" · ") || "No badges yet"}
        </p>
        <small>Preview only. This card is not published.</small>
      </details>
      <h2>
        Badge collection · {awards.filter((a) => a[3]).length}/{awards.length}
      </h2>
      <div className="awards">
        {awards.map(([image, title, desc, on]) => (
          <article key={title} className="panel">
            <img src={"assets/" + image + ".svg"} width="42" alt="" />
            <h3>{title}</h3>
            <p>{desc}</p>
            <strong>{on ? "Unlocked" : "Locked"}</strong>
          </article>
        ))}
      </div>
      <a href="#dashboard">View progress →</a>
    </>
  );
}
