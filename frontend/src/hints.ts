export type ProblemGuide = {
  hint1: string;
  hint2: string;
  approach: string;
  time: string;
  space: string;
};

export const startHereSlugs = new Set([
  "two-sum",
  "peak-profit",
  "mirror-check",
  "first-unique",
  "anagram-pair",
  "bracket-balance",
  "binary-locate",
  "list-sum",
  "tree-depth",
  "step-ways",
]);

export const guides: Record<string, ProblemGuide> = {
  "two-sum": {
    hint1: "Think about what value you need to pair with the current number.",
    hint2: "Store each visited number and its index in a hash map.",
    approach:
      "Scan once, checking whether `target - num` is already in the map before inserting `num`.",
    time: "O(n)",
    space: "O(n)",
  },
  "peak-profit": {
    hint1: "You can only sell after you buy, so track the cheapest day so far.",
    hint2: "At each price, compare `price - minSoFar` with your best profit.",
    approach:
      "One-pass scan keeping the running minimum price and maximum difference.",
    time: "O(n)",
    space: "O(1)",
  },
  "max-streak": {
    hint1: "A negative prefix sum only drags down future elements.",
    hint2:
      "Either extend the current subarray or restart at the current value.",
    approach: "Kadane's algorithm: `cur = max(x, cur + x)`, track `best`.",
    time: "O(n)",
    space: "O(1)",
  },
  "trap-rain": {
    hint1:
      "Water above a bar depends on the tallest bar to its left and right.",
    hint2: "Use two pointers moving the side with the smaller current maximum.",
    approach: "Converge `l` and `r`, adding `sideMax - height` at each step.",
    time: "O(n)",
    space: "O(1)",
  },
  "mirror-check": {
    hint1: "Compare matching characters from the outside in.",
    hint2: "Stop immediately when a left/right pair disagrees.",
    approach: "Two pointers moving inward until `l >= r`.",
    time: "O(n)",
    space: "O(1)",
  },
  "minimum-window": {
    hint1: "Use a sliding window that expands until all required letters fit.",
    hint2:
      "Once valid, shrink from the left while keeping the window complete.",
    approach:
      "Frequency map + `missing` counter with expanding right and shrinking left pointers.",
    time: "O(n + m)",
    space: "O(m)",
  },
  "unique-span": {
    hint1: "When a repeat enters the window, jump past its previous index.",
    hint2: "Only move the left pointer forward (`max(l, lastSeen + 1)`).",
    approach:
      "Sliding window storing each character's last seen position in a map.",
    time: "O(n)",
    space: "O(k)",
  },
  "first-unique": {
    hint1: "You need counts across the whole string before choosing.",
    hint2: "Scan the string a second time and return the first count of 1.",
    approach:
      "Two-pass frequency map: count occurrences, then find the earliest index with count 1.",
    time: "O(n)",
    space: "O(1)",
  },
  "anagram-pair": {
    hint1: "Anagrams must have the same length first.",
    hint2:
      "Increment counts for the first string and decrement for the second.",
    approach:
      "Frequency map check; fail early if any character count drops below zero.",
    time: "O(n)",
    space: "O(1)",
  },
  "majority-vote": {
    hint1: "Different elements can cancel each other out in pairs.",
    hint2: "Track one candidate and a counter that resets when it hits zero.",
    approach:
      "Boyer–Moore voting keeps the majority candidate in constant space.",
    time: "O(n)",
    space: "O(1)",
  },
  "pair-diff": {
    hint1: "For each value `x`, look for `x - k` and `x + k` seen earlier.",
    hint2: "Handle `k === 0` separately so you don't double-count.",
    approach: "Hash map of prior frequencies accumulated in a single pass.",
    time: "O(n)",
    space: "O(n)",
  },
  "bracket-balance": {
    hint1: "The most recently opened bracket must close first.",
    hint2: "Push openers onto a stack and verify every closer matches the top.",
    approach: "Stack matching; valid only if the stack is empty at the end.",
    time: "O(n)",
    space: "O(n)",
  },
  "postfix-eval": {
    hint1: "Numbers wait until an operator consumes the last two of them.",
    hint2: "Pop `b` then `a` so subtraction and division keep `a op b` order.",
    approach:
      "Split tokens and evaluate with a stack, truncating division toward zero.",
    time: "O(n)",
    space: "O(n)",
  },
  "binary-locate": {
    hint1:
      "The array is sorted, so checking the middle discards half each step.",
    hint2: "Keep inclusive bounds `[l, r]` while `l <= r`.",
    approach: "Standard binary search returning index `m` or `-1`.",
    time: "O(log n)",
    space: "O(1)",
  },
  "insert-slot": {
    hint1: "Find the first index whose value is `>= target`.",
    hint2: "Use half-open bounds `[0, nums.length)` until `l === r`.",
    approach: "Lower-bound binary search; `l` is the exact insertion position.",
    time: "O(log n)",
    space: "O(1)",
  },
  "list-sum": {
    hint1: "Each node holds `[value, next]` until `null`.",
    hint2: "Loop while `cur` is non-null, adding `cur[0]` and advancing.",
    approach: "Simple linear traversal accumulating the node values.",
    time: "O(n)",
    space: "O(1)",
  },
  "list-middle": {
    hint1: "A fast pointer moving twice as quickly reaches the end halfway in.",
    hint2: "Advance `slow` by 1 and `fast` by 2 while `fast && fast[1]`.",
    approach:
      "Fast/slow pointers naturally return the second middle node on even lengths.",
    time: "O(n)",
    space: "O(1)",
  },
  "tree-depth": {
    hint1: "An empty tree has depth 0.",
    hint2: "Depth of a node is 1 plus the deeper of its two subtrees.",
    approach: "Post-order recursion returning `1 + max(left, right)`.",
    time: "O(n)",
    space: "O(h)",
  },
  "tree-sum": {
    hint1: "Base case: a `null` node contributes 0.",
    hint2: "Sum the current value with the recursive sums of both subtrees.",
    approach: "DFS traversal accumulating every node's value.",
    time: "O(n)",
    space: "O(h)",
  },
  "tree-max": {
    hint1:
      "Start `best` at the current node's value, not 0 (values can be negative).",
    hint2: "Compare `best` with the maximum of any non-null child subtree.",
    approach: "DFS recursion taking the max across root, left, and right.",
    time: "O(n)",
    space: "O(h)",
  },
  "coin-change": {
    hint1: "Greedy fails on sets like `[1, 3, 4]` for amount 6.",
    hint2:
      "Build `dp[a]` as the fewest coins to make amount `a` from `0..amount`.",
    approach: "Bottom-up 1D DP relaxing `dp[a] = min(dp[a], dp[a - c] + 1)`.",
    time: "O(n · amount)",
    space: "O(amount)",
  },
  "step-ways": {
    hint1: "To land on step `n`, your last move was from `n - 1` or `n - 2`.",
    hint2: "You only need the previous two totals to compute the next.",
    approach: "Rolling Fibonacci DP in constant extra space.",
    time: "O(n)",
    space: "O(1)",
  },
  "robber-line": {
    hint1:
      "At each house you either skip it or add it to the best from two back.",
    hint2: "Keep only `prev2` and `prev1` instead of a full array.",
    approach: "Rolling DP: `next = max(prev1, prev2 + house)`.",
    time: "O(n)",
    space: "O(1)",
  },
  "jump-reach": {
    hint1: "Track the farthest index reachable so far.",
    hint2: "If the current index ever exceeds `reach`, you are stuck.",
    approach: "Greedy single pass updating `reach = max(reach, i + jumps[i])`.",
    time: "O(n)",
    space: "O(1)",
  },
  "edit-steps": {
    hint1: "Compare the last characters of both prefixes.",
    hint2:
      "If they match, no edit is needed; otherwise take 1 + min(replace, delete, insert).",
    approach: "Rolling 2D DP table over prefixes of `source` and `target`.",
    time: "O(m · n)",
    space: "O(n)",
  },
};
