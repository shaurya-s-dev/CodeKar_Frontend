export type RevisionEntry = {
  slug: string;
  stage: 0 | 1 | 2 | 3; // 0: next 3d, 1: next 7d, 2: next 30d, 3: Mastered
  dueDate: string; // YYYY-MM-DD
  lastReviewed: string; // YYYY-MM-DD
};

export type RevisionMap = Record<string, RevisionEntry>;

const INTERVALS = [3, 7, 30] as const;

export function toDateKey(date: Date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function addDays(dateKey: string, days: number): string {
  const [y, m, d] = dateKey.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + days));
  const yy = dt.getUTCFullYear();
  const mm = String(dt.getUTCMonth() + 1).padStart(2, "0");
  const dd = String(dt.getUTCDate()).padStart(2, "0");
  return `${yy}-${mm}-${dd}`;
}

export function revisionStorageKey(userKey: string): string {
  return "codekar:revision:" + userKey;
}

export function readRevisionQueue(userKey: string): RevisionMap {
  try {
    const raw = localStorage.getItem(revisionStorageKey(userKey));
    if (!raw) return {};
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return {};
    }
    const clean: RevisionMap = {};
    for (const [slug, val] of Object.entries(parsed)) {
      if (!val || typeof val !== "object") continue;
      const e = val as Partial<RevisionEntry>;
      if (
        (e.stage === 0 || e.stage === 1 || e.stage === 2 || e.stage === 3) &&
        typeof e.dueDate === "string" &&
        /^\d{4}-\d{2}-\d{2}$/.test(e.dueDate) &&
        typeof e.lastReviewed === "string"
      ) {
        clean[slug] = {
          slug,
          stage: e.stage,
          dueDate: e.dueDate,
          lastReviewed: e.lastReviewed,
        };
      }
    }
    return clean;
  } catch {
    return {};
  }
}

export function writeRevisionQueue(userKey: string, map: RevisionMap): boolean {
  try {
    localStorage.setItem(revisionStorageKey(userKey), JSON.stringify(map));
    return true;
  } catch {
    return false;
  }
}

export function recordReviewResult(
  map: RevisionMap,
  slug: string,
  passed: boolean,
  today: string = toDateKey(),
): RevisionMap {
  const current = map[slug];

  // First time solving this problem
  if (!current) {
    if (!passed) return map;
    return {
      ...map,
      [slug]: {
        slug,
        stage: 0,
        dueDate: addDays(today, INTERVALS[0]),
        lastReviewed: today,
      },
    };
  }

  // Already mastered: leave unchanged unless it's explicitly failed
  if (current.stage === 3) {
    if (passed) return map;
    return {
      ...map,
      [slug]: {
        slug,
        stage: 0,
        dueDate: addDays(today, INTERVALS[0]),
        lastReviewed: today,
      },
    };
  }

  // Extra solves before the due date change nothing
  if (passed && today < current.dueDate) {
    return map;
  }

  // Failed review resets to 3 days
  if (!passed) {
    return {
      ...map,
      [slug]: {
        slug,
        stage: 0,
        dueDate: addDays(today, INTERVALS[0]),
        lastReviewed: today,
      },
    };
  }

  // Passing a due review advances 3 -> 7 -> 30 -> Mastered
  if (current.stage === 0) {
    return {
      ...map,
      [slug]: {
        slug,
        stage: 1,
        dueDate: addDays(today, INTERVALS[1]),
        lastReviewed: today,
      },
    };
  }
  if (current.stage === 1) {
    return {
      ...map,
      [slug]: {
        slug,
        stage: 2,
        dueDate: addDays(today, INTERVALS[2]),
        lastReviewed: today,
      },
    };
  }
  return {
    ...map,
    [slug]: {
      slug,
      stage: 3,
      dueDate: today,
      lastReviewed: today,
    },
  };
}

export function sampleRevisionQueue(today: string = toDateKey()): RevisionMap {
  return {
    "two-sum": {
      slug: "two-sum",
      stage: 0,
      dueDate: today,
      lastReviewed: addDays(today, -3),
    },
    "peak-profit": {
      slug: "peak-profit",
      stage: 1,
      dueDate: addDays(today, 2),
      lastReviewed: addDays(today, -5),
    },
    "max-streak": {
      slug: "max-streak",
      stage: 2,
      dueDate: addDays(today, 12),
      lastReviewed: addDays(today, -18),
    },
  };
}
