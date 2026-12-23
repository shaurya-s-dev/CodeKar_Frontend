import type { Attempt, RoomData } from "./types";
import { languages, personalKey, readDraft, saveDraft } from "./drafts";

export const ranks = [
  ["Rookie", 1],
  ["Ronin", 25],
  ["Samurai", 100],
  ["Shinobi", 250],
  ["Shogun", 500],
  ["Sensei", 500],
] as const;
export function rankIndex(solved: number, helped: number) {
  return ranks.findLastIndex(
    ([, goal], i) => solved >= goal && (i !== 5 || helped >= 5),
  );
}
export function month(at: number) {
  const d = new Date(at);
  return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0");
}
type Activity = {
  wins: Record<string, string>;
  helps: Record<string, string[]>;
};
function activity(owner: string): Activity {
  try {
    const data = JSON.parse(
      readDraft(personalKey("account:" + owner, "dojo"), "null"),
    );
    const validMonth = (s: unknown) =>
      typeof s === "string" && /^\d{4}-(0[1-9]|1[0-2])$/.test(s);
    if (
      data &&
      typeof data.wins === "object" &&
      data.wins &&
      !Array.isArray(data.wins) &&
      Object.values(data.wins).every(validMonth) &&
      data.helps &&
      typeof data.helps === "object" &&
      !Array.isArray(data.helps) &&
      Object.entries(data.helps).every(
        ([key, names]) =>
          validMonth(key) &&
          Array.isArray(names) &&
          names.every((n) => typeof n === "string"),
      )
    )
      return data;
  } catch {
    /* Ignore corrupt local records. */
  }
  return { wins: {}, helps: {} };
}
export function recordRoom(
  owner: string,
  prev: RoomData | null,
  next: RoomData,
) {
  if (!owner || !prev || prev.code !== next.code || next.sample) return;
  const key = month(next.now);
  const won =
    next.size === 2 &&
    !prev.finished &&
    next.finished &&
    next.champion === owner;
  const helped: string[] = [];
  next.rounds.forEach((round, i) => {
    const match = round.find((m) => m.seat >= 0);
    const before = prev.rounds[i]?.find((m) => m.seat >= 0);
    if (!match || !before || match.players[match.seat] !== owner) return;
    const other = 1 - match.seat;
    if ((match.tickets?.[other] ?? 3) < (before.tickets?.[other] ?? 3))
      helped.push(match.players[other]);
  });
  if (!won && !helped.length) return;
  const data = activity(owner);
  if (won) data.wins[next.code] ??= key;
  if (helped.length)
    data.helps[key] = [...new Set([...(data.helps[key] ?? []), ...helped])];
  saveDraft(personalKey("account:" + owner, "dojo"), JSON.stringify(data));
}
export function community(owner: string, sample: boolean) {
  if (!sample) return activity(owner);
  const key = month(Date.now());
  return {
    wins: { a: key, b: key, c: key },
    helps: { [key]: ["Mika", "Kai"] },
  } as Activity;
}
function mode(values: string[]) {
  const counts = new Map<string, number>();
  for (const v of values) counts.set(v, (counts.get(v) ?? 0) + 1);
  return (
    [...counts].sort(
      (a, b) => b[1] - a[1] || a[0].localeCompare(b[0]),
    )[0]?.[0] ?? "—"
  );
}
export function recap(rows: Attempt[], key: string, data: Activity) {
  const list = rows.filter(
    (a) =>
      month(a.at) === key && a.verdict !== "SAVED" && a.verdict !== "UNGRADED",
  );
  const hour = mode(
    list.map((a) => String(new Date(a.at).getHours()).padStart(2, "0")),
  );
  const lang = mode(
    list
      .map((a) => a.language)
      .filter(
        (v): v is keyof typeof languages => !!v && Object.hasOwn(languages, v),
      ),
  );
  const wins = Object.values(data.wins).filter((m) => m === key).length;
  const helps = data.helps[key]?.length ?? 0;
  return {
    active: !!(list.length || wins || helps),
    solved: new Set(
      list.filter((a) => a.verdict === "ACCEPTED").map((a) => a.slug),
    ).size,
    entries: [
      ["Battles won", wins ? String(wins) : "—"],
      ["Developers helped", helps ? String(helps) : "—"],
      [
        "Peak submission hour",
        hour === "—"
          ? hour
          : (Number(hour) % 12 || 12) + (Number(hour) < 12 ? " AM" : " PM"),
      ],
      ["Top language", languages[lang as keyof typeof languages]?.[0] ?? "—"],
    ],
  };
}
