import test from "node:test";
import assert from "node:assert/strict";
import { bank } from "../arena/cases.mjs";
import { grade } from "../arena/judge.mjs";
import * as guest from "../js/guest.js";
import { starter } from "../js/starter.js";

const referenceSolutions = {
  "two-sum": `function solve(nums, target) {
    const seen = new Map();
    for (let i = 0; i < nums.length; i++) {
      const need = target - nums[i];
      if (seen.has(need)) return [seen.get(need), i];
      seen.set(nums[i], i);
    }
  }`,
  "peak-profit": `function solve(prices) {
    let min = Infinity, best = 0;
    for (const p of prices) {
      if (p < min) min = p;
      else if (p - min > best) best = p - min;
    }
    return best;
  }`,
  "max-streak": `function solve(nums) {
    let cur = nums[0], best = nums[0];
    for (let i = 1; i < nums.length; i++) {
      cur = Math.max(nums[i], cur + nums[i]);
      best = Math.max(best, cur);
    }
    return best;
  }`,
  "trap-rain": `function solve(heights) {
    let l = 0, r = heights.length - 1, lMax = 0, rMax = 0, water = 0;
    while (l < r) {
      if (heights[l] <= heights[r]) {
        lMax = Math.max(lMax, heights[l]);
        water += lMax - heights[l++];
      } else {
        rMax = Math.max(rMax, heights[r]);
        water += rMax - heights[r--];
      }
    }
    return water;
  }`,
  "mirror-check": `function solve(word) {
    for (let l = 0, r = word.length - 1; l < r; l++, r--) {
      if (word[l] !== word[r]) return false;
    }
    return true;
  }`,
  "minimum-window": `function solve(text, pattern) {
    const need = new Map();
    for (const ch of pattern) need.set(ch, (need.get(ch) || 0) + 1);
    let missing = pattern.length, l = 0, bestStart = 0, bestLen = Infinity;
    for (let r = 0; r < text.length; r++) {
      const ch = text[r];
      if (need.has(ch)) {
        if (need.get(ch) > 0) missing--;
        need.set(ch, need.get(ch) - 1);
      }
      while (missing === 0) {
        if (r - l + 1 < bestLen) { bestLen = r - l + 1; bestStart = l; }
        const left = text[l++];
        if (need.has(left)) {
          need.set(left, need.get(left) + 1);
          if (need.get(left) > 0) missing++;
        }
      }
    }
    return bestLen === Infinity ? "" : text.slice(bestStart, bestStart + bestLen);
  }`,
  "unique-span": `function solve(text) {
    const seen = new Map();
    let l = 0, best = 0;
    for (let r = 0; r < text.length; r++) {
      if (seen.has(text[r])) l = Math.max(l, seen.get(text[r]) + 1);
      seen.set(text[r], r);
      best = Math.max(best, r - l + 1);
    }
    return best;
  }`,
  "first-unique": `function solve(word) {
    const freq = new Map();
    for (const ch of word) freq.set(ch, (freq.get(ch) || 0) + 1);
    for (let i = 0; i < word.length; i++) if (freq.get(word[i]) === 1) return i;
    return -1;
  }`,
  "anagram-pair": `function solve(first, second) {
    if (first.length !== second.length) return false;
    const freq = new Map();
    for (const ch of first) freq.set(ch, (freq.get(ch) || 0) + 1);
    for (const ch of second) {
      const v = freq.get(ch) || 0;
      if (!v) return false;
      freq.set(ch, v - 1);
    }
    return true;
  }`,
  "majority-vote": `function solve(nums) {
    let cand = 0, count = 0;
    for (const n of nums) {
      if (count === 0) cand = n;
      count += n === cand ? 1 : -1;
    }
    return cand;
  }`,
  "pair-diff": `function solve(nums, k) {
    const freq = new Map();
    let count = 0;
    for (const n of nums) {
      if (k === 0) count += freq.get(n) || 0;
      else count += (freq.get(n - k) || 0) + (freq.get(n + k) || 0);
      freq.set(n, (freq.get(n) || 0) + 1);
    }
    return count;
  }`,
  "bracket-balance": `function solve(text) {
    const match = { ")": "(", "]": "[", "}": "{" }, stack = [];
    for (const ch of text) {
      if ("([{".includes(ch)) stack.push(ch);
      else if (stack.pop() !== match[ch]) return false;
    }
    return stack.length === 0;
  }`,
  "postfix-eval": `function solve(expr) {
    const stack = [];
    for (const tok of expr.split(" ")) {
      if (tok === "+" || tok === "-" || tok === "*" || tok === "/") {
        const b = stack.pop(), a = stack.pop();
        if (tok === "+") stack.push(a + b);
        else if (tok === "-") stack.push(a - b);
        else if (tok === "*") stack.push(a * b);
        else stack.push(Math.trunc(a / b));
      } else {
        stack.push(Number(tok));
      }
    }
    return stack[0];
  }`,
  "binary-locate": `function solve(nums, target) {
    let l = 0, r = nums.length - 1;
    while (l <= r) {
      const m = (l + r) >> 1;
      if (nums[m] === target) return m;
      if (nums[m] < target) l = m + 1;
      else r = m - 1;
    }
    return -1;
  }`,
  "insert-slot": `function solve(nums, target) {
    let l = 0, r = nums.length;
    while (l < r) {
      const m = (l + r) >> 1;
      if (nums[m] < target) l = m + 1;
      else r = m;
    }
    return l;
  }`,
  "list-sum": `function solve(head) {
    let total = 0, cur = head;
    while (cur) { total += cur[0]; cur = cur[1]; }
    return total;
  }`,
  "list-middle": `function solve(head) {
    let slow = head, fast = head;
    while (fast && fast[1]) {
      slow = slow[1];
      fast = fast[1][1];
    }
    return slow[0];
  }`,
  "tree-depth": `function solve(tree) {
    if (!tree) return 0;
    return 1 + Math.max(solve(tree[1] || null), solve(tree[2] || null));
  }`,
  "tree-sum": `function solve(tree) {
    if (!tree) return 0;
    return tree[0] + solve(tree[1] || null) + solve(tree[2] || null);
  }`,
  "tree-max": `function solve(tree) {
    let best = tree[0];
    if (tree[1]) best = Math.max(best, solve(tree[1]));
    if (tree[2]) best = Math.max(best, solve(tree[2]));
    return best;
  }`,
  "coin-change": `function solve(coins, amount) {
    const dp = Array(amount + 1).fill(amount + 1);
    dp[0] = 0;
    for (let a = 1; a <= amount; a++) {
      for (const c of coins) if (c <= a) dp[a] = Math.min(dp[a], dp[a - c] + 1);
    }
    return dp[amount] > amount ? -1 : dp[amount];
  }`,
  "step-ways": `function solve(steps) {
    let a = 1, b = 1;
    for (let i = 2; i <= steps; i++) [a, b] = [b, a + b];
    return b;
  }`,
  "robber-line": `function solve(houses) {
    let prev2 = 0, prev1 = 0;
    for (const h of houses) {
      const nxt = Math.max(prev1, prev2 + h);
      prev2 = prev1;
      prev1 = nxt;
    }
    return prev1;
  }`,
  "jump-reach": `function solve(jumps) {
    let reach = 0;
    for (let i = 0; i < jumps.length; i++) {
      if (i > reach) return false;
      reach = Math.max(reach, i + jumps[i]);
    }
    return true;
  }`,
  "edit-steps": `function solve(source, target) {
    const m = source.length, n = target.length;
    let dp = Array.from({ length: n + 1 }, (_, j) => j);
    for (let i = 1; i <= m; i++) {
      const next = [i];
      for (let j = 1; j <= n; j++) {
        next[j] = source[i - 1] === target[j - 1]
          ? dp[j - 1]
          : 1 + Math.min(dp[j - 1], dp[j], next[j - 1]);
      }
      dp = next;
    }
    return dp[n];
  }`,
};

test("all 25 problems cover all 8 topics with examples, constraints, 5-language starters, and passing reference solutions", async () => {
  const slugs = Object.keys(bank);
  assert.equal(slugs.length, 25);
  const topics = new Set(Object.values(bank).map(([topic]) => topic));
  for (const required of [
    "Arrays",
    "Strings",
    "Hashing",
    "Stacks",
    "Binary search",
    "Linked lists",
    "Trees",
    "Dynamic programming",
  ]) {
    assert.ok(topics.has(required), `missing topic ${required}`);
  }
  const catalog = await guest.listProblems();
  assert.equal(catalog.length, 25);
  for (const slug of slugs) {
    const item = catalog.find((p) => p.slug === slug);
    assert.ok(item, `missing guest problem ${slug}`);
    assert.ok(item.examples, `missing examples for ${slug}`);
    assert.ok(item.constraints, `missing constraints for ${slug}`);
    for (const lang of ["JS", "PYTHON", "JAVA", "CPP", "C"]) {
      assert.ok(starter(slug, lang).includes("solve"), `missing starter for ${slug} ${lang}`);
    }
    const result = grade(slug, referenceSolutions[slug]);
    assert.equal(result.verdict, "ACCEPTED", `${slug} failed: ${JSON.stringify(result)}`);
    assert.equal(result.passed, result.total, `${slug} partial pass`);
  }
});
