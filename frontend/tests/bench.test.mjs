import test from "node:test";
import assert from "node:assert/strict";
import { bench } from "../arena/bench.mjs";

const linearTwoSum = `function solve(nums, target) {
  const seen = new Map();
  for (let i = 0; i < nums.length; i++) {
    const need = target - nums[i];
    if (seen.has(need)) return [seen.get(need), i];
    seen.set(nums[i], i);
  }
}`;

const quadraticTwoSum = `function solve(nums, target) {
  for (let i = 0; i < nums.length; i++) {
    for (let j = i + 1; j < nums.length; j++) {
      if (nums[i] + nums[j] === target) return [i, j];
    }
  }
}`;

test("speed check measures real timings for O(n) and O(n^2) Two Sum", () => {
  const fast = bench("two-sum", linearTwoSum);
  const slow = bench("two-sum", quadraticTwoSum, { timeoutMs: 2500 });
  console.log("O(n) Two Sum:", JSON.stringify(fast));
  console.log("O(n^2) Two Sum:", JSON.stringify(slow));
  assert.ok(!fast.error);
  assert.equal(fast.points.length, 5);
  assert.ok(!slow.error);
  assert.ok(slow.points.length >= 2);
  const lastFast = fast.points.at(-1);
  const slowAtSame = slow.points.find((p) => p.size === 8000) || slow.points.at(-1);
  assert.ok(
    slowAtSame.status === "TLE" || slowAtSame.ms > lastFast.ms,
    "O(n^2) should be slower than O(n)",
  );
});
