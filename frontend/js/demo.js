// Session-only examples. The local arena grades JavaScript separately.
export const demo = true;
export let username = "";
const problems = [
    {
        "title": "Two Sum",
        "slug": "two-sum",
        "difficulty": "EASY",
        "statement": "Given an integer array and a target, return the zero-based indices of two distinct entries that sum to the target. There is exactly one solution.\n\nExample\n[2, 7, 11, 15], target 9\nOutput: [0, 1]",
        "timeLimitMs": 1000,
        "memoryLimitMb": 128
    },
    {
        "title": "Mirror Check",
        "slug": "mirror-check",
        "difficulty": "EASY",
        "statement": "Return true if a nonempty lowercase word reads the same in both directions.\n\nExample\nlevel → true\ncode → false",
        "timeLimitMs": 1000,
        "memoryLimitMb": 128
    },
    {
        "title": "Coin Change",
        "slug": "coin-change",
        "difficulty": "MEDIUM",
        "statement": "Find the fewest coins needed to reach an amount using positive denominations. Reuse is allowed. Return -1 if impossible.\n\nExample\n[1, 2, 5], amount 11 → 3",
        "timeLimitMs": 1000,
        "memoryLimitMb": 128
    },
    {
        "title": "Minimum Window",
        "slug": "minimum-window",
        "difficulty": "HARD",
        "statement": "Return the shortest substring containing every character of a second string, including repeats. Choose the earliest match on ties or an empty string if no match exists.\n\nExample\nADOBECODEBANC, ABC → BANC",
        "timeLimitMs": 1000,
        "memoryLimitMb": 128
    },
    {slug:"path-exists",title:"Path Exists",difficulty:"MEDIUM",timeLimitMs:1000,memoryLimitMb:128,
    statement:"Given n vertices numbered from 0 and undirected edge pairs, return whether start can reach end. A vertex can reach itself."},
    {slug:"tree-depth",title:"Tree Depth",difficulty:"EASY",timeLimitMs:1000,memoryLimitMb:128,
    statement:"Return the maximum number of nodes along a root-to-leaf path. A tree is null or [value, left, right]. Missing children are empty."}
];
let submissions = [];
export function startDemo() {
    username = "Demo";
    add("mirror-check", "PYTHON", 'def solve(word):\n    return word == word[::-1]', true);
    add("two-sum", "JS", `function twoSum(nums, target) {
    const seen = new Map();
    for (const [i, n] of nums.entries()) {
        if (seen.has(target - n)) return [seen.get(target - n), i];
        seen.set(n, i);
    }
}`, true);
}
function add(problemSlug, language, code, sample = false) {
    submissions.unshift({id: submissions.length + 1, problemSlug, language, code,
        verdict: sample ? "SAMPLE" : "DEMO", createdAt: sample ? null : new Date().toISOString()});
}
export const listProblems = async () => problems;
export const validSlug = slug => problems.some(p => p.slug === slug);
export async function problem(slug) {
    const item = problems.find(p => p.slug === slug);
    if (!item) throw Error("This problem is unavailable in the demo.");
    return item;
}
export async function submit(slug, language, code,verdict="DEMO") {
    await problem(slug);
    add(slug, language, code);
    submissions[0].verdict=verdict;
}
export const history = async () => submissions.slice();
export const submission = async id => submissions.find(item => item.id === id);
export const checkExpiry = () => {};
export const logout = async () => {};
export function clearSession() {
    username = "";
    submissions = [];
}
