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

export function validDay(value: unknown): value is string {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value))
    return false;
  const date = new Date(value + "T00:00:00Z");
  return (
    Number.isFinite(date.getTime()) && date.toISOString().startsWith(value)
  );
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
        /^[a-z0-9-]{1,220}$/i.test(slug) &&
        validDay(e.dueDate) &&
        validDay(e.lastReviewed)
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
  const current = Object.hasOwn(map, slug) ? map[slug] : undefined;
  if (!current && !passed) return map;
  if (current && passed && (current.stage === 3 || today < current.dueDate))
    return map;
  const stage = passed && current ? ([1, 2, 3, 3] as const)[current.stage] : 0;
  return {
    ...map,
    [slug]: {
      slug,
      stage,
      dueDate: stage === 3 ? today : addDays(today, INTERVALS[stage]),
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
