import { getQuickJS } from "quickjs-emscripten";
import { grade } from "./judge.mjs";

const engine = await getQuickJS();

// Fixed, deterministic PRNG (Mulberry32) so every run uses identical inputs.
function seeded(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const benchSizes = [1000, 2000, 4000, 8000, 16000];

export const benchProblems = {
  "two-sum": (n) => {
    const nums = Array.from({ length: n }, (_, i) => i + 1);
    // Worst case: pair is at the very end so nested loops scan everything.
    return [nums, nums[n - 2] + nums[n - 1]];
  },
  "peak-profit": (n) => {
    const rng = seeded(42);
    const prices = Array.from(
      { length: n },
      (_, i) => n - i + Math.floor(rng() * 5),
    );
    return [prices];
  },
  "max-streak": (n) => {
    const rng = seeded(1337);
    const nums = Array.from(
      { length: n },
      () => Math.floor(rng() * 200) - 100,
    );
    return [nums];
  },
  "binary-locate": (n) => {
    const nums = Array.from({ length: n }, (_, i) => i * 2);
    // Worst case: target not present.
    return [nums, -1];
  },
  "bracket-balance": (n) => {
    const half = Math.max(1, Math.floor(n / 2));
    return ["(".repeat(half) + ")".repeat(half)];
  },
};

function median(values) {
  const sorted = values.slice().sort((a, b) => a - b);
  return sorted[Math.floor(sorted.length / 2)];
}

export function classifyGrowth(points) {
  const valid = points.filter((p) => p.ms !== null && p.ms >= 0);
  if (valid.length < 3) return "can't tell";
  const first = valid[0];
  const last = valid[valid.length - 1];
  if (last.ms < 0.8 || first.ms <= 0) return "can't tell";
  const sizeRatio = last.size / first.size;
  const timeRatio = last.ms / first.ms;
  const logRatio = Math.log(sizeRatio);
  const exp = Math.log(Math.max(timeRatio, 1e-6)) / logRatio;

  if (!Number.isFinite(exp)) return "can't tell";
  if (timeRatio < 1.35 && last.ms < 5) return "can't tell";
  if (exp < 0.35) return "grows roughly like O(log n)";
  if (exp < 1.45) return "grows roughly like O(n)";
  if (exp < 1.75) return "grows roughly like O(n log n)";
  if (exp < 2.6) return "grows roughly like O(n²)";
  return "can't tell";
}

function runOnce(code, args, timeoutMs) {
  const vm = engine.newContext();
  const start = performance.now();
  const deadline = start + timeoutMs;
  try {
    vm.runtime.setMemoryLimit(32 * 1024 * 1024);
    vm.runtime.setMaxStackSize(1024 * 1024);
    vm.runtime.setInterruptHandler(() => performance.now() > deadline);
    const payload = JSON.stringify(args);
    const res = vm.evalCode(
      "((fn, args) => fn(...args))((() => {\n" +
        code +
        "\n;return solve;})(), " +
        payload +
        ")",
    );
    const elapsed = performance.now() - start;
    if (res.error) {
      res.error.dispose();
      return { error: performance.now() > deadline ? "TLE" : "RUNTIME_ERROR" };
    }
    res.value.dispose();
    return { ms: elapsed };
  } finally {
    vm.dispose();
  }
}

export function bench(slug, code, { skipGrade = false, timeoutMs = 1500 } = {}) {
  if (!Object.hasOwn(benchProblems, slug)) {
    return { error: "Speed check is not available for this problem yet." };
  }
  if (!skipGrade) {
    const check = grade(slug, code);
    if (check.verdict !== "ACCEPTED") {
      return { error: "Pass all tests before running Speed check." };
    }
  }

  const gen = benchProblems[slug];
  const points = [];
  let stopped = false;

  for (const size of benchSizes) {
    const args = gen(size);
    // Discard one warm-up run.
    const warmup = runOnce(code, args, timeoutMs);
    if (warmup.error) {
      points.push({ size, ms: null, status: warmup.error });
      stopped = true;
      break;
    }
    const runs = [];
    let failed = null;
    for (let r = 0; r < 3; r++) {
      const res = runOnce(code, args, timeoutMs);
      if (res.error) {
        failed = res.error;
        break;
      }
      runs.push(res.ms);
    }
    if (failed) {
      points.push({ size, ms: null, status: failed });
      stopped = true;
      break;
    }
    points.push({ size, ms: Number(median(runs).toFixed(2)), status: "OK" });
  }

  return {
    slug,
    points,
    stopped,
    estimate: stopped ? "stopped on timeout or error" : classifyGrowth(points),
  };
}
