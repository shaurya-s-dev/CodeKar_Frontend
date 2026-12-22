import { useState } from "react";
import type { Attempt, Overview } from "./types";
const accepted = (a: Attempt) => a.verdict === "ACCEPTED";
export function Profile({ stats, catalog }: Overview) {
  const custom = stats.custom || {};
  const [name, setName] = useState((stats.sample && custom.name) || stats.name);
  const [icon, setIcon] = useState((stats.sample && custom.icon) || "byte");
  const solved = new Set(stats.attempts.filter(accepted).map((a) => a.slug));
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
          <h1>{name.trim() || "Guest"}</h1>
          <span>
            {solved.size} solved · {stats.wins} wins · {stats.cups}{" "}
            {stats.cups === 1 ? "cup" : "cups"}
          </span>
        </div>
      </div>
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
          <strong>{name.trim() || "Guest"}</strong>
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
