// Guest sessions use only browser memory.

export let username = "";
const problems = [
  {slug:"two-sum",title:"Two Sum",difficulty:"EASY",timeLimitMs:1000,memoryLimitMb:128,
   statement:"Given an integer array and a target, return the zero-based indices of two distinct entries that sum to the target. There is exactly one solution.",
   examples:"Input: nums = [2, 7, 11, 15], target = 9\nOutput: [0, 1]",
   constraints:"2 <= nums.length <= 10^4; -10^9 <= nums[i], target <= 10^9"},
  {slug:"peak-profit",title:"Peak Profit",difficulty:"EASY",timeLimitMs:1000,memoryLimitMb:128,
   statement:"Given daily prices in chronological order, return the largest profit from one buy followed by one later sell, or 0 if no profit is possible.",
   examples:"Input: prices = [7, 1, 5, 3, 6, 4]\nOutput: 5 (buy at 1, sell at 6)",
   constraints:"1 <= prices.length <= 10^5; 0 <= prices[i] <= 10^4"},
  {slug:"max-streak",title:"Max Streak",difficulty:"MEDIUM",timeLimitMs:1000,memoryLimitMb:128,
   statement:"Return the largest possible sum of a non-empty contiguous subarray.",
   examples:"Input: nums = [-2, 1, -3, 4, -1, 2, 1, -5, 4]\nOutput: 6 ([4, -1, 2, 1])",
   constraints:"1 <= nums.length <= 10^5; -10^4 <= nums[i] <= 10^4"},
  {slug:"trap-rain",title:"Trap Rain",difficulty:"HARD",timeLimitMs:1000,memoryLimitMb:128,
   statement:"Given non-negative bar heights of width 1, return the total units of rainwater that can settle between the bars.",
   examples:"Input: heights = [0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1]\nOutput: 6",
   constraints:"1 <= heights.length <= 2 * 10^4; 0 <= heights[i] <= 10^5"},
  {slug:"mirror-check",title:"Mirror Check",difficulty:"EASY",timeLimitMs:1000,memoryLimitMb:128,
   statement:"Return true if a nonempty lowercase word reads the same forwards and backwards.",
   examples:"Input: word = \"level\"\nOutput: true",
   constraints:"1 <= word.length <= 10^4; lowercase ASCII letters"},
  {slug:"minimum-window",title:"Minimum Window",difficulty:"HARD",timeLimitMs:1000,memoryLimitMb:128,
   statement:"Return the shortest substring of text containing every character of pattern with multiplicity. Choose the earliest match on ties, or \"\" if impossible.",
   examples:"Input: text = \"ADOBECODEBANC\", pattern = \"ABC\"\nOutput: \"BANC\"",
   constraints:"1 <= text.length, pattern.length <= 10^5; ASCII letters"},
  {slug:"unique-span",title:"Unique Span",difficulty:"MEDIUM",timeLimitMs:1000,memoryLimitMb:128,
   statement:"Return the length of the longest contiguous substring that contains no repeated characters.",
   examples:"Input: text = \"abcabcbb\"\nOutput: 3 (\"abc\")",
   constraints:"0 <= text.length <= 5 * 10^4"},
  {slug:"first-unique",title:"First Unique",difficulty:"EASY",timeLimitMs:1000,memoryLimitMb:128,
   statement:"Return the zero-based index of the first character in a lowercase word that appears exactly once, or -1 if every character repeats.",
   examples:"Input: word = \"codekar\"\nOutput: 0",
   constraints:"1 <= word.length <= 10^5; lowercase ASCII letters"},
  {slug:"anagram-pair",title:"Anagram Pair",difficulty:"EASY",timeLimitMs:1000,memoryLimitMb:128,
   statement:"Return true if two lowercase strings contain the exact same characters with identical frequencies.",
   examples:"Input: first = \"listen\", second = \"silent\"\nOutput: true",
   constraints:"0 <= first.length, second.length <= 5 * 10^4"},
  {slug:"majority-vote",title:"Majority Vote",difficulty:"EASY",timeLimitMs:1000,memoryLimitMb:128,
   statement:"Return the integer that appears strictly more than half the time in a non-empty array.",
   examples:"Input: nums = [3, 2, 3]\nOutput: 3",
   constraints:"1 <= nums.length <= 5 * 10^4; majority element always exists"},
  {slug:"pair-diff",title:"Pair Diff",difficulty:"MEDIUM",timeLimitMs:1000,memoryLimitMb:128,
   statement:"Count the number of index pairs (i, j) with i < j such that |nums[i] - nums[j]| equals k.",
   examples:"Input: nums = [1, 2, 2, 1], k = 1\nOutput: 4",
   constraints:"1 <= nums.length <= 10^4; 0 <= k <= 10^4"},
  {slug:"bracket-balance",title:"Bracket Balance",difficulty:"EASY",timeLimitMs:1000,memoryLimitMb:128,
   statement:"Return true if a string of (), [], and {} brackets opens and closes in valid nested order.",
   examples:"Input: text = \"()[]{}\"\nOutput: true",
   constraints:"1 <= text.length <= 10^4; characters in ()[]{}"},
  {slug:"postfix-eval",title:"Postfix Eval",difficulty:"MEDIUM",timeLimitMs:1000,memoryLimitMb:128,
   statement:"Evaluate a space-separated Reverse Polish Notation expression with integers and +, -, *, / (truncating division toward zero).",
   examples:"Input: expr = \"2 1 + 3 *\"\nOutput: 9",
   constraints:"1 <= tokens <= 10^4; valid expression, no division by zero"},
  {slug:"binary-locate",title:"Binary Locate",difficulty:"EASY",timeLimitMs:1000,memoryLimitMb:128,
   statement:"Given a strictly ascending integer array and a target, return the zero-based index of target or -1 if absent.",
   examples:"Input: nums = [-1, 0, 3, 5, 9, 12], target = 9\nOutput: 4",
   constraints:"1 <= nums.length <= 10^4; strictly sorted ascending"},
  {slug:"insert-slot",title:"Insert Slot",difficulty:"EASY",timeLimitMs:1000,memoryLimitMb:128,
   statement:"Given a strictly ascending integer array and a target, return the index where target is found or would be inserted to preserve order.",
   examples:"Input: nums = [1, 3, 5, 6], target = 2\nOutput: 1",
   constraints:"1 <= nums.length <= 10^4; strictly sorted ascending"},
  {slug:"list-sum",title:"List Sum",difficulty:"EASY",timeLimitMs:1000,memoryLimitMb:128,
   statement:"Return the sum of all node values in a singly-linked list. Each node is null or [value, next].",
   examples:"Input: head = [1, [2, [3, [4, null]]]]\nOutput: 10",
   constraints:"0 <= nodes <= 10^4; -10^4 <= val <= 10^4"},
  {slug:"list-middle",title:"List Middle",difficulty:"EASY",timeLimitMs:1000,memoryLimitMb:128,
   statement:"Return the value of the middle node of a non-empty singly-linked list [value, next]. For even length, return the second middle node.",
   examples:"Input: head = [1, [2, [3, [4, null]]]]\nOutput: 3",
   constraints:"1 <= nodes <= 10^4"},
  {slug:"tree-depth",title:"Tree Depth",difficulty:"EASY",timeLimitMs:1000,memoryLimitMb:128,
   statement:"Return the maximum number of nodes along any root-to-leaf path. A tree is null or [value, left, right].",
   examples:"Input: tree = [1, [2], [3, [4]]]\nOutput: 3",
   constraints:"0 <= nodes <= 10^4"},
  {slug:"tree-sum",title:"Tree Sum",difficulty:"EASY",timeLimitMs:1000,memoryLimitMb:128,
   statement:"Return the sum of all node values in a binary tree. A tree is null or [value, left, right].",
   examples:"Input: tree = [1, [2], [3, [4]]]\nOutput: 10",
   constraints:"0 <= nodes <= 10^4; -10^4 <= val <= 10^4"},
  {slug:"tree-max",title:"Tree Max",difficulty:"EASY",timeLimitMs:1000,memoryLimitMb:128,
   statement:"Return the largest node value in a non-empty binary tree [value, left, right].",
   examples:"Input: tree = [1, [9], [3, [4]]]\nOutput: 9",
   constraints:"1 <= nodes <= 10^4; -10^5 <= val <= 10^5"},
  {slug:"coin-change",title:"Coin Change",difficulty:"MEDIUM",timeLimitMs:1000,memoryLimitMb:128,
   statement:"Find the fewest coins needed to reach an amount using positive denominations with unlimited reuse, or -1 if impossible.",
   examples:"Input: coins = [1, 2, 5], amount = 11\nOutput: 3 (5 + 5 + 1)",
   constraints:"1 <= coins.length <= 12; 0 <= amount <= 10^4"},
  {slug:"step-ways",title:"Step Ways",difficulty:"EASY",timeLimitMs:1000,memoryLimitMb:128,
   statement:"You can climb 1 or 2 steps at a time. Return the number of distinct ways to reach step n.",
   examples:"Input: steps = 4\nOutput: 5",
   constraints:"1 <= steps <= 45"},
  {slug:"robber-line",title:"Robber Line",difficulty:"MEDIUM",timeLimitMs:1000,memoryLimitMb:128,
   statement:"Choose a subset of non-negative house values with no two adjacent houses selected, maximizing the total sum.",
   examples:"Input: houses = [2, 7, 9, 3, 1]\nOutput: 12 (2 + 9 + 1)",
   constraints:"1 <= houses.length <= 100; 0 <= houses[i] <= 400"},
  {slug:"jump-reach",title:"Jump Reach",difficulty:"MEDIUM",timeLimitMs:1000,memoryLimitMb:128,
   statement:"Each entry gives the maximum forward jump from that index. Starting at index 0, return whether you can reach the final index.",
   examples:"Input: jumps = [2, 3, 1, 1, 4]\nOutput: true",
   constraints:"1 <= jumps.length <= 10^4; 0 <= jumps[i] <= 10^5"},
  {slug:"edit-steps",title:"Edit Steps",difficulty:"HARD",timeLimitMs:1000,memoryLimitMb:128,
   statement:"Return the minimum number of single-character insertions, deletions, or replacements needed to transform source into target.",
   examples:"Input: source = \"horse\", target = \"ros\"\nOutput: 3",
   constraints:"0 <= source.length, target.length <= 500"}
];
let submissions = [];
export function startGuest() {
    username = "Guest";
    seed();
    add("mirror-check", "PYTHON", 'def solve(word):\n    return word == word[::-1]', true);
    add("two-sum", "JS", `function solve(nums, target) {
    const seen = new Map();
    for (const [i, n] of nums.entries()) {
        if (seen.has(target - n)) return [seen.get(target - n), i];
        seen.set(n, i);
    }
}`, true);
}
function add(problemSlug, language, code, sample = false) {
    submissions.unshift({id: submissions.length + 1, problemSlug, language, code,
        verdict: sample ? "SAMPLE" : "GUEST", createdAt: sample ? null : new Date().toISOString()});
}
export const listProblems = async () => problems;
export const validSlug = slug => problems.some(p => p.slug === slug);
export async function problem(slug) {
    const item = problems.find(p => p.slug === slug);
    if (!item) throw Error("This problem is unavailable in guest mode.");
    return item;
}
export async function submit(slug, language, code,verdict="GUEST") {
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
    rooms.clear();stats=null;
}

// Guest activity never leaves the tab. Scores illustrate the UI, never evaluate source.
let stats;
const rooms=new Map();
const hints=[
  "Store earlier values in a map and look up the complement.",
  "Compare characters from opposite ends.",
  "Build answers from amount zero up.",
  "Shrink the window once every required character is present.",
  "Mark visited vertices before adding their neighbors.",
  "Take the larger subtree depth and add one.",
  "Track the lowest price seen so far as you scan forward.",
  "Each step count is the sum of the previous two.",
  "Push opening brackets on a stack and match on close.",
  "Count character frequencies first, then scan left to right.",
  "XOR or sum all indices 0..n against the array values.",
  "Keep a candidate and cancel out differing values.",
  "Halve the search interval by comparing the midpoint to target.",
  "Count the 26 letter frequencies in both strings.",
  "Reset the running sum when it drops below the current value.",
  "At each house, choose between skipping or adding to two steps back.",
  "Track the farthest index reachable as you walk left to right.",
  "Advance the left pointer past the previous occurrence of a repeat.",
  "Slide a fixed window of size k by adding the next and dropping the oldest.",
  "Partition or sort descending to pick index k - 1.",
  "Run BFS or union-find from each unvisited vertex.",
  "In DFS, seeing an already-visited neighbor other than parent means a cycle.",
  "Add the root value to the sums of its left and right subtrees.",
  "Use a 2D DP table over prefixes of source and target.",
  "Water above each bar is bounded by the shorter of the left and right peaks."
];
function seed(){
    rooms.clear();
    const attempts=[0,1,2,0,3,1,2,0,1,2,1,0,3,1].map((p,i)=>({
        slug:problems[p].slug,seconds:180+i*34,at:Date.now()-(13-i)*86400000,
        verdict:p===3||i%4===0?"WRONG_ANSWER":"ACCEPTED"
    }));
    stats={custom:{},sample:true,name:"Guest",wins:5,cups:1,attempts,
        ranking:[{name:"Akira",wins:12},{name:"Mika",wins:9},{name:"Guest",wins:5},{name:"Kai",wins:3}]};
}
function round(room,players,slug){
    room.rounds.push(Array.from({length:players.length/2},(_,i)=>{
        const pair=players.slice(i*2,i*2+2);
        return {players:pair,seat:i?-1:0,slug,end:Date.now()+room.duration,
            scores:i?[4,2]:[0,2],tries:i?[2,1]:[0,1],tickets:[3,3],pendingHint:[false,false],winner:i?pair[0]:null,
            finished:!!i,messages:i?[]:[{from:pair[1],text:"Need a hint? Just ask."}]};
    }));
}
function finish(room,win){
    const matches=room.rounds.at(-1),m=matches[0];
    m.finished=true;
    m.winner=m.players[win?0:1];
    if(win&&matches.length>1){
        const next=(problems.findIndex(p=>p.slug===m.slug)+1)%problems.length;
        round(room,matches.map(r=>r.winner),problems[next].slug);
    }else{
        room.finished=true;
        room.champion=win?"Guest":m.winner;
        if(win){
            stats.wins++;
            if(room.size>2)stats.cups++;
            stats.ranking.find(r=>r.name==="Guest").wins++;
            stats.ranking.sort((a,b)=>b.wins-a.wins);
        }
    }
}
export function arena(q){
    if(q.action==="stats")return {...structuredClone(stats),custom:stats.custom};
    let room=rooms.get(q.room);
    if(q.action==="join"&&!room&&q.room!=="CAFE2026")throw Error("Use CAFE2026 for a sample room.");
    if(["create","event"].includes(q.action)||(q.action==="join"&&!room)){
        const size=q.size||(q.series==="monthly"?8:q.series==="weekly"?4:2);
        const players=["Guest","Akira","Mika","Kai","Ren","Aya","Rio","Yuki"].slice(0,size);
        const code=q.room||crypto.randomUUID().slice(0,8).toUpperCase();
        room={sample:true,size,code,players,title:q.title||(size===2?"Rooftop duel":"Midnight cup"),
            rounds:[],duration:(q.minutes||15)*60000};
        round(room,players,q.slug||"mirror-check");
        rooms.set(code,room);
    }
    if(room&&!room.finished&&Date.now()>=room.rounds.at(-1)[0].end)finish(room,false);
    if(q.action==="attempt"){
        const result={verdict:"SIMULATED",passed:4,total:4};
        if(room){
            const m=room.rounds.at(-1)[0];
            if(room.finished||q.round!==room.rounds.length-1||q.slug!==m.slug)throw Error("Round ended. Open the bracket.");
            m.tries[0]++;m.scores[0]=4;
            finish(room,true);
        }
        stats.attempts.push({slug:q.slug,at:Date.now(),seconds:q.seconds,verdict:"SAVED"});
        return result;
    }
    if(!room)throw Error("Guest room expired.");
    if(q.action==="chat"){
        const match=room.rounds[q.round][0];
        match.tickets??=[3,3];
        if(q.help){
            if(match.tickets[0]<=0)throw Error("No hint tickets left.");
            match.tickets[0]=Math.max(0,match.tickets[0]-1);
        }
        match.messages.push({from:"Guest",text:q.text,help:q.help},{from:match.players[1],
            text:q.help?hints[problems.findIndex(p=>p.slug===match.slug)]:"Try walking through the example with that approach."});
    }
    return structuredClone({...room,now:Date.now()});
}