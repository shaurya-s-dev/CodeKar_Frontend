import { useState, type FormEvent } from "react";
import type { Overview, RoomData, RoomRequest, Recent } from "./types";
import { PageHeader } from "./PageHeader";
import { contracts } from "../js/contracts.js";
export function Lobby({
  tournament,
  request,
  catalog,
  stats,
  join,
  recent,
}: Overview & {
  tournament: boolean;
  request: RoomRequest;
  join: (r: RoomData) => void;
  recent: Recent[];
}) {
  const [error, setError] = useState(""),
    [busy, setBusy] = useState(false);
  async function event(series: string) {
    setBusy(true);
    setError("");
    try {
      join(await request({ action: "event", series }));
    } catch (e) {
      setError(String(e));
    } finally {
      setBusy(false);
    }
  }
  async function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    setBusy(true);
    setError("");
    try {
      join(
        await request(
          data.room
            ? { action: "join", room: String(data.room).trim().toUpperCase() }
            : {
                ...data,
                action: "create",
                size: Number(data.size),
                minutes: Number(data.minutes),
              },
        ),
      );
    } catch (e) {
      setError(String(e));
    } finally {
      setBusy(false);
    }
  }
  return (
    <>
      <PageHeader
        label={
          (tournament ? "Knockout series" : "Head to head") + " · " + stats.name
        }
        title={tournament ? "Tournaments" : "1v1 battles"}
      />
      {stats.sample && (
        <div className="sample-note">
          Guest mode · Simulated opponents, chat and results
        </div>
      )}
      <p>
        {tournament
          ? "Run a four- or eight-player bracket. Each round brings a new problem."
          : "Start with three hint tickets. A reply to your request spends one ticket. Compare approaches in chat after the round."}
      </p>
      {!tournament && (
        <ol className="how-steps" aria-label="How it works">
          <li>
            <strong>1. Create or join</strong>
            <span>Start a room or enter a friend&apos;s code.</span>
          </li>
          <li>
            <strong>2. Solve</strong>
            <span>Race on the same problem and clock.</span>
          </li>
          <li>
            <strong>3. Trade hints</strong>
            <span>Ask for a nudge mid-match and compare after.</span>
          </li>
        </ol>
      )}
      {!tournament && (
        <button
          className="action primary"
          disabled={busy}
          onClick={() => event("quick")}
        >
          {stats.sample ? "Play a sample match →" : "Find an opponent →"}
        </button>
      )}
      {tournament && (
        <article className="panel">
          <h2>Open events</h2>
          <p>
            {stats.sample
              ? "Play a simulated bracket."
              : "Join the next open bracket."}{" "}
            {stats.sample
              ? "Sample events start with Mirror Check."
              : "The opening problem rotates each week or month."}{" "}
            Rounds last 15 minutes. Four players play two rounds, eight play
            three.
          </p>
          <div className="tools">
            <button
              className="action"
              disabled={busy}
              onClick={() => event("weekly")}
            >
              Weekly Sprint · 4 players
            </button>
            <button
              className="action"
              disabled={busy}
              onClick={() => event("monthly")}
            >
              Monthly Masters · 8 players
            </button>
          </div>
        </article>
      )}
      <div className="my-6 grid gap-4 md:grid-cols-2">
        <form className="panel" onSubmit={send}>
          <h2>{tournament ? "Host a private cup" : "Challenge a friend"}</h2>
          {tournament ? (
            <>
              <label>
                Event or college name
                <input
                  name="title"
                  required
                  maxLength={50}
                  placeholder="Friday campus cup"
                />
              </label>
              <label>
                Players
                <select name="size">
                  <option>4</option>
                  <option>8</option>
                </select>
              </label>
            </>
          ) : (
            <input type="hidden" name="size" value="2" />
          )}
          <label>
            Opening problem
            <select name="slug">
              {catalog
                .filter((p) => Object.hasOwn(contracts, p.slug))
                .map((p) => (
                  <option key={p.slug} value={p.slug}>
                    {p.title} · {p.difficulty}
                  </option>
                ))}
            </select>
          </label>
          <label>
            Round length
            <select name="minutes" defaultValue="15">
              {[5, 15, 30].map((n) => (
                <option value={n} key={n}>
                  {n} minutes
                </option>
              ))}
            </select>
          </label>
          <button className="action primary" disabled={busy}>
            Create room →
          </button>
        </form>
        <div>
          <form className="panel" onSubmit={send}>
            <h2>Join with a code</h2>
            <label>
              Room code
              <input
                name="room"
                required
                maxLength={8}
                pattern="[a-fA-F0-9]{8}"
                placeholder="8 characters"
              />
            </label>
            <button className="action" disabled={busy}>
              Join room →
            </button>
            <p>
              {stats.sample
                ? "Try CAFE2026 for a sample room. Opponents and results are simulated."
                : "Share your code with a signed-in player."}
            </p>
          </form>
          <article className="panel">
            <h2>Match rules</h2>
            <p>
              {stats.sample ? (
                "Save an attempt before time runs out to preview a win. The simulation does not grade code. If the clock expires, your opponent wins."
              ) : (
                <>
                  The first complete pass wins. At timeout, the most tests
                  passed wins, then the most remaining hint tickets.{" "}
                  {tournament
                    ? "A complete tie adds two minutes."
                    : "A complete tie ends in a draw."}
                </>
              )}
            </p>
          </article>
        </div>
      </div>
      {error && <p role="alert">{error}</p>}
      <h2>Recent matches</h2>
      <p>{stats.sample ? "Sample rooms" : "Your rooms"} · This session</p>
      {recent.some((r) => r.size > 2 === tournament) ? (
        recent
          .filter((r) => r.size > 2 === tournament)
          .map((r) => (
            <button
              className="action my-2"
              key={r.code}
              disabled={busy}
              onClick={async () => {
                setBusy(true);
                try {
                  join(await request({ action: "state", room: r.code }));
                } catch (e) {
                  setError(String(e));
                } finally {
                  setBusy(false);
                }
              }}
            >
              {r.title || "Room"} · {r.code} ·{" "}
              {r.finished ? r.champion || "Draw" : "Resume"}
            </button>
          ))
      ) : (
        <p className="empty-state">
          No recent matches yet. Start a match above to see your history here.
        </p>
      )}
      <h2>{stats.sample ? "Sample standings" : "Standings"}</h2>
      {stats.ranking.length ? (
        stats.ranking.map((r, i) => (
          <div key={i} className="timeRow">
            #{i + 1} {r.name}
            <span>{r.wins} wins</span>
            {i === 0 ? "Champion" : ""}
          </div>
        ))
      ) : (
        <p>Win a battle or tournament to appear here.</p>
      )}
    </>
  );
}
