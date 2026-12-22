// Guest sessions use only browser memory.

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
const hints=["Store earlier values in a map and look up the complement.","Compare characters from opposite ends.","Build answers from amount zero up.","Shrink the window once every required character is present.","Mark visited vertices before adding their neighbors.","Take the larger subtree depth and add one."];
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
            scores:i?[4,2]:[0,2],tries:i?[2,1]:[0,1],winner:i?pair[0]:null,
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
        match.messages.push({from:"Guest",text:q.text,help:q.help},{from:match.players[1],
            text:q.help?hints[problems.findIndex(p=>p.slug===match.slug)]:"Try walking through the example with that approach."});
    }
    return structuredClone({...room,now:Date.now()});
}