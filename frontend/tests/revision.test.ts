import { test, expect, beforeEach } from "vitest";
import {
  addDays,
  readRevisionQueue,
  writeRevisionQueue,
  recordReviewResult,
  type RevisionMap,
} from "../src/revision";

beforeEach(() => {
  const store = new Map<string, string>();
  Object.defineProperty(globalThis, "localStorage", {
    configurable: true,
    value: {
      getItem: (k: string) => store.get(k) ?? null,
      setItem: (k: string, v: string) => {
        store.set(k, v);
      },
    },
  });
});

test("schedules 3 -> 7 -> 30 -> Mastered and ignores extra solves before due date", () => {
  let q: RevisionMap = {};
  q = recordReviewResult(q, "two-sum", true, "2026-01-30");
  expect(q["two-sum"].stage).toBe(0);
  expect(q["two-sum"].dueDate).toBe("2026-02-02"); // Month end rollout

  // Extra solve before due date changes nothing
  const unchanged = recordReviewResult(q, "two-sum", true, "2026-01-31");
  expect(unchanged).toEqual(q);

  // Pass when due -> 7 days
  q = recordReviewResult(q, "two-sum", true, "2026-02-02");
  expect(q["two-sum"].stage).toBe(1);
  expect(q["two-sum"].dueDate).toBe("2026-02-09");

  // Pass when due -> 30 days
  q = recordReviewResult(q, "two-sum", true, "2026-02-09");
  expect(q["two-sum"].stage).toBe(2);
  expect(q["two-sum"].dueDate).toBe("2026-03-11");

  // Pass when due -> Mastered
  q = recordReviewResult(q, "two-sum", true, "2026-03-11");
  expect(q["two-sum"].stage).toBe(3);
});

test("failed review resets to 3 days and handles month ends", () => {
  let q: RevisionMap = {
    "coin-change": {
      slug: "coin-change",
      stage: 2,
      dueDate: "2026-12-30",
      lastReviewed: "2026-11-30",
    },
  };
  q = recordReviewResult(q, "coin-change", false, "2026-12-30");
  expect(q["coin-change"].stage).toBe(0);
  expect(q["coin-change"].dueDate).toBe("2027-01-02");
  expect(addDays("2026-02-27", 3)).toBe("2026-03-02");
});

test("stores separately per user and handles empty or broken storage", () => {
  expect(readRevisionQueue("account:alice")).toEqual({});
  localStorage.setItem("codekar:revision:account:alice", "{broken json");
  expect(readRevisionQueue("account:alice")).toEqual({});

  const alice = recordReviewResult({}, "two-sum", true, "2026-05-01");
  writeRevisionQueue("account:alice", alice);
  expect(readRevisionQueue("account:bob")).toEqual({});
  expect(readRevisionQueue("account:alice")["two-sum"].dueDate).toBe(
    "2026-05-04",
  );
});
test("ignores malformed local dates and invalid problem links", () => {
  const row = { stage: 0, dueDate: "2028-02-29", lastReviewed: "2028-02-26" };
  localStorage.setItem(
    "codekar:revision:a",
    JSON.stringify({
      "two-sum": row,
      invalid: { ...row, dueDate: "2027-02-29" },
      "bad/id": row,
    }),
  );
  expect(Object.keys(readRevisionQueue("a"))).toEqual(["two-sum"]);
});
