import { expect, test, vi } from "vitest";
import { community, recordRoom, rankIndex, month, recap } from "../src/dojo";
test("ranks require distinct solves and Sensei needs five opponents", () => {
  expect(
    [0, 1, 24, 25, 100, 250, 499, 500].map((n) => rankIndex(n, 4)),
  ).toEqual([-1, 0, 0, 1, 2, 3, 3, 4]);
  expect(rankIndex(500, 5)).toBe(5);
  expect(rankIndex(499, 9)).toBe(3);
});
test("monthly summary counts unique solves and excludes drafts and other months", () => {
  const at = new Date(2026, 0, 1, 0, 1).getTime();
  const a = { at, slug: "x", language: "CPP", verdict: "ACCEPTED", seconds: 1 };
  expect(month(at)).toBe("2026-01");
  const r = recap(
    [
      a,
      a,
      { ...a, slug: "y", at: at - 120000 },
      { ...a, slug: "z", verdict: "SAVED" },
    ],
    "2026-01",
    { wins: { a: "2026-01", b: "2025-12" }, helps: { "2026-01": ["a", "b"] } },
  );
  expect(r.solved).toBe(1);
  expect(r.entries.map((e) => e[1])).toEqual(["1", "2", "12 AM", "C++"]);
});
test("duplicate room updates count one win and one person per account", () => {
  const at = new Date(2026, 2, 2).getTime();
  const match = {
    players: ["you", "friend"],
    seat: 0,
    tickets: [3, 3],
    slug: "a",
    scores: [0, 0],
    tries: [0, 0],
    end: at,
    finished: false,
    messages: [],
  };
  const room = {
    code: "AB",
    now: at,
    players: match.players,
    size: 2,
    rounds: [[match]],
  };
  const next = {
    ...room,
    finished: true,
    champion: "you",
    rounds: [[{ ...match, tickets: [3, 2] }]],
  };
  recordRoom("you", room, next);
  recordRoom("you", room, next);
  expect(community("you", false)).toEqual({
    wins: { AB: "2026-03" },
    helps: { "2026-03": ["friend"] },
  });
  expect(community("friend", false)).toEqual({ wins: {}, helps: {} });
});
test("malformed local battle history cannot break the monthly recap", () => {
  vi.stubGlobal("localStorage", {
    getItem: () =>
      JSON.stringify({ wins: { x: {} }, helps: { "2026-12": [{}] } }),
  });
  try {
    expect(community("broken", false)).toEqual({ wins: {}, helps: {} });
  } finally {
    vi.unstubAllGlobals();
  }
});
