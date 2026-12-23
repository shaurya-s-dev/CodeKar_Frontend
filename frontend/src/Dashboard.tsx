import { Milestones } from "./Milestones";
import type { Attempt, Overview } from "./types";
import type { Problem } from "./Practice";
import { PageHeader } from "./PageHeader";
import { contracts } from "../js/contracts.js";
const duration = (s: number) =>
  Math.floor(s / 60) + "m " + Math.floor(s % 60) + "s";
const day = (t: number | Date) => new Date(t).toLocaleDateString("sv-SE");
const percent = (n: number, d: number) =>
  d ? Math.round((100 * n) / d) + "%" : "—";
const accepted = (a: Attempt) => a.verdict === "ACCEPTED";
export function Dashboard({ stats, catalog }: Overview) {
  const rows = stats.attempts.filter(
    (a) => a.verdict !== "SAVED" && a.verdict !== "UNGRADED",
  );
  const solved = new Set(rows.filter(accepted).map((a) => a.slug));
  const tried = new Set(rows.map((a) => a.slug));
  const seconds = (list: Attempt[]) => list.reduce((n, a) => n + a.seconds, 0);
  const date = new Date(),
    days = new Map<string, number>();
  for (const a of rows) days.set(day(a.at), (days.get(day(a.at)) || 0) + 1);
  let streak = 0;
  if (!days.has(day(date))) date.setDate(date.getDate() - 1);
  while (days.has(day(date))) {
    streak++;
    date.setDate(date.getDate() - 1);
  }
  const groups = catalog.reduce<Record<string, Problem[]>>((all, p) => {
    const key =
      (contracts as Record<string, { topic: string }>)[p.slug]?.topic ||
      "Other";
    (all[key] ??= []).push(p);
    return all;
  }, {});
  const topics = Object.entries(groups).map(([name, items]) => {
    const attempts = rows.filter((a) => items.some((i) => i.slug === a.slug));
    return {
      name,
      items,
      attempts,
      rate: attempts.filter(accepted).length / (attempts.length || 1),
    };
  });
  const weak = topics
    .filter((t) => t.attempts.length && t.rate < 1)
    .sort((a, b) => a.rate - b.rate)[0];
  const today = new Date();
  const dates = Array.from({ length: 14 }, (_, i) =>
    day(
      new Date(today.getFullYear(), today.getMonth(), today.getDate() - 13 + i),
    ),
  );
  const peak = Math.max(1, ...dates.map((d) => days.get(d) ?? 0));
  const accuracy = (list: Attempt[]) =>
    percent(list.filter(accepted).length, list.length);
  const weekly = (start: number) =>
    accuracy(
      rows.filter((a) => dates.slice(start, start + 7).includes(day(a.at))),
    );
  const metrics: string[][] = [
    ["Solved", solved.size + " / " + catalog.length],
    ["Success rate", accuracy(rows)],
    [
      "Avg. per problem",
      tried.size ? duration(seconds(rows) / tried.size) : "—",
    ],
    ["Active streak", streak + (streak === 1 ? " day" : " days")],
  ];
  return (
    <>
      <PageHeader label="Personal analytics" title="Your progress" />
      <p>
        {rows.length
          ? rows.length +
            (rows.length === 1
              ? " graded submission · "
              : " graded submissions · ") +
            duration(seconds(rows)) +
            " in the editor"
          : "Submit a solution to start tracking progress."}{" "}
        · {stats.sample ? "Sample activity · Guest mode" : "Local activity"}
      </p>
      <div className="metrics my-6 grid grid-cols-2 gap-2 md:grid-cols-4 md:gap-4">
        {metrics.map(([label, value]) => (
          <div key={label}>
            {label}
            <strong>{value}</strong>
          </div>
        ))}
      </div>
      <Milestones stats={stats} solved={solved.size} />
      <div className="my-6 grid gap-4 md:grid-cols-2">
        <article className="panel">
          <h2>Activity</h2>
          <p>Graded submissions · 14 days</p>
          <div className="bars">
            {dates.map((d) => (
              <div key={d} title={d + " · " + (days.get(d) || 0)}>
                <small>{days.get(d) || ""}</small>
                <i
                  style={{
                    height: Math.max(3, (84 * (days.get(d) || 0)) / peak),
                  }}
                />
                <small>{d.slice(-2)}</small>
              </div>
            ))}
          </div>
          <p>
            Success rate · previous 7 days {weekly(0)} → latest 7 days{" "}
            {weekly(7)}
          </p>
        </article>
        <article className="panel">
          <h2>Topic accuracy</h2>
          {topics.map((t) => (
            <div key={t.name} className="topicLine">
              <span>{t.name}</span>
              <progress max={1} value={t.rate} />
              {accuracy(t.attempts)}
            </div>
          ))}
          {weak && (
            <a
              href={
                "#problem/" +
                (weak.items.find((i) => !solved.has(i.slug)) || weak.items[0])
                  .slug
              }
            >
              Practice {weak.name} →
            </a>
          )}
        </article>
      </div>
      <h2>Achievements</h2>
      <a href="#profile">Badge collection →</a>
      <p>
        {[
          solved.size && "First solve",
          streak >= 3 && "Three-day streak",
          stats.wins && "Match winner",
          stats.cups && "Cup champion",
        ]
          .filter(Boolean)
          .join(" · ") ||
          "Pass every test on one problem to unlock First solve."}
      </p>
      <h2>Time by problem</h2>
      {catalog.map((p) => (
        <a className="timeRow" key={p.slug} href={"#problem/" + p.slug}>
          {p.title}
          <span>
            {solved.has(p.slug)
              ? "Solved"
              : tried.has(p.slug)
                ? "Attempted"
                : "Unsolved"}
          </span>
          {duration(seconds(rows.filter((a) => a.slug === p.slug)))}
        </a>
      ))}
      <p>
        Time counts visible editor sessions up to each graded submission. Idle
        time over a minute is excluded.
      </p>
    </>
  );
}
