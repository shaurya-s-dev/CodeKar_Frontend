import React,{useState,useEffect} from "react";

import {contracts} from "../js/contracts.js";

const duration=s=>Math.floor(s/60)+"m "+Math.floor(s%60)+"s";
const day=t=>new Date(t).toLocaleDateString("sv-SE");
const percent=(n,d)=>d?Math.round(100*n/d)+"%":"—";
const accepted=a=>a.verdict==="ACCEPTED";
function Profile({stats,catalog}){
  const custom=stats.custom||{};
  const [name,setName]=useState(stats.sample&&custom.name||stats.name);
  const [icon,setIcon]=useState(stats.sample&&custom.icon||"byte");
  const solved=new Set(stats.attempts.filter(accepted).map(a=>a.slug));
  const awards=[
    ["terminal","First commit","Submit a solution",stats.attempts.length],
    ["mountain","Summit","Solve three problems",solved.size>=3],
    ["byte","Duelist","Win a match",stats.wins],
    ["disk","Cup holder","Win a tournament",stats.cups],
    ["mountain","Full clear","Solve every problem",catalog.length&&solved.size===catalog.length]
  ];
  return <>
    <div className="kicker">{stats.sample?"Guest · sample activity":"Account"}</div>
    <div className="profileBanner panel"><img src={"assets/"+icon+".svg"} alt="" width="74"/>
      <div><h1>{name||"Guest"}</h1><span>{solved.size} solved · {stats.wins} wins · {stats.cups} {stats.cups===1?"cup":"cups"}</span></div>
    </div>
    {stats.sample&&<div className="tools my-4">
      <label>Display name <input maxLength={22} value={name} onChange={e=>{setName(e.target.value);custom.name=e.target.value}}/></label>
      {["byte","mountain","terminal","disk"].map(i=><button className="action" key={i} aria-label={"Choose "+i} aria-pressed={i===icon} onClick={()=>{setIcon(i);custom.icon=i}}><img alt="" width="26" src={"assets/"+i+".svg"}/></button>)}
    </div>}
    <h2>Badge collection · {awards.filter(a=>a[3]).length}/{awards.length}</h2>
    <div className="awards">{awards.map(([image,title,desc,on])=><article key={title} className="panel">
      <img src={"assets/"+image+".svg"} width="42" alt=""/><h3>{title}</h3><p>{desc}</p><strong>{on?"Unlocked":"Locked"}</strong>
    </article>)}</div>
    <a href="#dashboard">View progress →</a>
  </>
}

function Dashboard({stats,catalog}){
  const rows=stats.attempts.filter(a=>a.verdict!=="SAVED");
  const solved=new Set(rows.filter(accepted).map(a=>a.slug));
  const tried=new Set(rows.map(a=>a.slug));
  const seconds=list=>list.reduce((n,a)=>n+a.seconds,0);
  const date=new Date(),days=new Map();
  for(const a of rows)days.set(day(a.at),(days.get(day(a.at))||0)+1);
  let streak=0;
  if(!days.has(day(date)))date.setDate(date.getDate()-1);
  while(days.has(day(date))){streak++;date.setDate(date.getDate()-1)}
  const groups=Object.groupBy(catalog,p=>contracts[p.slug]?.topic||"Other");
  const topics=Object.entries(groups).map(([name,items])=>{
    const attempts=rows.filter(a=>items.some(i=>i.slug===a.slug));
    return {name,items,attempts,rate:attempts.filter(accepted).length/(attempts.length||1)};
  });
  const weak=topics.filter(t=>t.attempts.length&&t.rate<1).sort((a,b)=>a.rate-b.rate)[0];
  const today=new Date();
  const dates=Array.from({length:14},(_,i)=>day(new Date(today.getFullYear(),today.getMonth(),today.getDate()-13+i)));
  const accuracy=list=>percent(list.filter(accepted).length,list.length);
  const weekly=start=>accuracy(rows.filter(a=>dates.slice(start,start+7).includes(day(a.at))));
  const metrics=[["Solved",solved.size+" / "+catalog.length],["Success rate",accuracy(rows)],["Avg. per problem",tried.size?duration(seconds(rows)/tried.size):"—"],["Active streak",streak+(streak===1?" day":" days")]];
  return <>
    <div className="kicker">Personal analytics</div><h1>Your progress</h1>
    <p>{rows.length?rows.length+(rows.length===1?" graded submission · ":" graded submissions · ")+duration(seconds(rows))+" in the editor":"Submit a solution to start tracking progress."} · {stats.sample?"Sample activity · Guest mode":"Local activity"}</p>
    <div className="metrics my-6 grid grid-cols-2 gap-2 md:grid-cols-4 md:gap-4">{metrics.map(([label,value])=><div key={label}>{label}<strong>{value}</strong></div>)}</div>
    <div className="my-6 grid gap-4 md:grid-cols-2">
      <article className="panel"><h2>Activity</h2><p>Graded submissions · 14 days</p>
        <div className="bars">{dates.map(d=><div key={d} title={d+" · "+(days.get(d)||0)}><small>{days.get(d)||""}</small>
          <i style={{height:Math.max(3,84*(days.get(d)||0)/Math.max(1,...days.values()))}}/><small>{d.slice(-2)}</small></div>)}</div>
        <p>Success rate · previous 7 days {weekly(0)} → latest 7 days {weekly(7)}</p>
      </article>
      <article className="panel"><h2>Topic accuracy</h2>
        {topics.map(t=><div key={t.name} className="topicLine"><span>{t.name}</span><progress max="1" value={t.rate}/>{accuracy(t.attempts)}</div>)}
        {weak && <a href={"#problem/"+(weak.items.find(i=>!solved.has(i.slug))||weak.items[0]).slug}>Review {weak.name} →</a>}
      </article>
    </div>
    <h2>Achievements</h2><a href="#profile">Badge collection →</a>
    <p>{[solved.size&&"First solve",streak>=3&&"Three-day streak",stats.wins&&"Match winner",stats.cups&&"Cup champion"].filter(Boolean).join(" · ")||"Pass every test on one problem to unlock First solve."}</p>
    <h2>Time by problem</h2>
    {catalog.map(p=><a className="timeRow" key={p.slug} href={"#problem/"+p.slug}>{p.title}<span>{solved.has(p.slug)?"Solved":tried.has(p.slug)?"Attempted":"Unsolved"}</span>{duration(seconds(rows.filter(a=>a.slug===p.slug)))}</a>)}
    <p>Time counts visible editor sessions up to each graded submission. Idle time over a minute is excluded.</p>
  </>;
}
function Lobby({tournament,request,catalog,stats,join}){
  const [error,setError]=useState(""),[busy,setBusy]=useState(false);
  async function event(series){
    setBusy(true);setError("");
    try {join(await request({action:"event",series}))}
    catch(e){setError(e.message)}finally{setBusy(false)}
  }
  async function send(e){
    e.preventDefault();
    const data=Object.fromEntries(new FormData(e.currentTarget));
    setBusy(true);setError("");
    try{
      join(await request(data.room?{action:"join",room:data.room.trim().toUpperCase()}:
        {...data,action:"create",size:Number(data.size),minutes:Number(data.minutes)}));
    }catch(e){setError(e.message)}finally{setBusy(false)}
  }
  return <>
    <div className="kicker">{tournament?"Knockout series":"Head to head"} · {stats.name}</div>
    <h1>{tournament?"Tournaments":"1v1 battles"}</h1>
    {stats.sample&&<div className="sample-note">Guest mode · Simulated opponents, chat and results</div>}
    <p>{tournament?"Run a four- or eight-player bracket. Each round brings a new problem.":"Same problem. Same clock. Ask your opponent for a hint whenever you need one."}</p>
    {!tournament&&<button className="action primary" disabled={busy} onClick={()=>event("quick")}>{stats.sample?"Play a sample match →":"Find a local opponent →"}</button>}
    {tournament&&<article className="panel"><h2>Open events</h2>
      <p>{stats.sample?"Play a simulated bracket.":"Join the next local heat."} The opening problem rotates each week or month. Rounds last 15 minutes.</p>
      <div className="tools"><button className="action" disabled={busy} onClick={()=>event("weekly")}>Weekly Sprint · 4 players</button>
      <button className="action" disabled={busy} onClick={()=>event("monthly")}>Monthly Masters · 8 players</button></div></article>}
    <div className="my-6 grid gap-4 md:grid-cols-2">
      <form className="panel" onSubmit={send}>
        <h2>{tournament?"Host a private cup":"Challenge a friend"}</h2>
        {tournament?<><label>Event or college name<input name="title" required maxLength="50" placeholder="Friday campus cup"/></label>
          <label>Players<select name="size"><option>4</option><option>8</option></select></label></>:<input type="hidden" name="size" value="2"/>}
        <label>Opening problem<select name="slug">{catalog.filter(p=>contracts[p.slug]).map(p=><option key={p.slug} value={p.slug}>{p.title} · {p.difficulty}</option>)}</select></label>
        <label>Round length<select name="minutes" defaultValue="15">{[5,15,30].map(n=><option value={n} key={n}>{n} minutes</option>)}</select></label>
        <button className="action primary" disabled={busy}>Create room →</button>
      </form>
      <div><form className="panel" onSubmit={send}><h2>Join with a code</h2>
        <label>Room code<input name="room" required maxLength="8" pattern="[a-fA-F0-9]{8}" placeholder="8 characters"/></label>
        <button className="action" disabled={busy}>Join room →</button>
        <p>{stats.sample?"Try CAFE2026 for a sample room. Opponents and results are simulated.":"Share your code with a signed-in player."}</p></form>
        <article className="panel"><h2>Match rules</h2><p>{stats.sample?"Save an attempt to preview a win. No code is graded.":"Any of the five languages. First full pass wins."} At timeout the most tests passed wins. Ties {tournament?"extend the round by two minutes.":"end in a draw."}</p></article>
      </div>
    </div>
    {error&&<p role="alert">{error}</p>}
    <h2>{stats.sample?"Sample standings":"Local standings"}</h2>
    {stats.ranking.length?stats.ranking.map((r,i)=><div key={i} className="timeRow">#{i+1} {r.name}<span>{r.wins} wins</span>{i===0?"Champion":""}</div>):<p>Win a battle or tournament to appear here.</p>}
  </>;
}
function Room({room,request,update,compact}){
  const [text,setText]=useState(""),[error,setError]=useState("");
  const round=room.rounds.length-1;
  const recent=room.rounds.findLastIndex(matches=>matches.some(m=>m.seat>=0));
  const [selected,select]=useState(null);
  useEffect(()=>select(null),[round]);
  const index=selected??recent;
  const match=room.rounds[index]?.find(m=>m.seat>=0);
  const left=Math.max(0,Math.ceil(((match?.end||0)-room.now)/1000));
  const active=match&&!match.finished&&round===index;
  async function chat(help){
    try{
      update(await request({action:"chat",room:room.code,round:index,help,text:help?"Could I get a hint?":text}));
      if(!help)setText("");
      setError("");
    }catch(e){setError(e.message)}
  }
  return <div className="match">
    {!compact&&<><div className="kicker">{room.size>2?"Tournament":"1v1 battle"} · {room.sample?"Simulation · No live players":"Local room"}</div>
    <h1>{room.title||"Battle room"}</h1></>}
    <div className="matchHead my-3 flex flex-wrap items-center justify-between gap-2"><strong>{room.sample?"Sample · ":"Room "}<code>{room.code}</code></strong>
      {active&&<b>{match.overtime?"Overtime · ":""}{String(Math.floor(left/60)).padStart(2,"0")}:{String(left%60).padStart(2,"0")}</b>}
      {!compact&&<button className="action" onClick={()=>update(null)}>Leave view</button>}</div>
    {!match?<><h2>Waiting for players · {room.players.length}/{room.size}</h2>
      <p>Share the code with another local player. The timer starts when everyone joins.</p>
      <p>{room.players.join("  /  ")}</p></>:<>
      {room.finished&&<h2>{room.champion?room.champion+" wins!":"Draw"}</h2>}
      {room.size>2&&!compact&&room.rounds.map((matches,i)=><article key={i} className="panel bracket">
        <h3>Round {i+1}</h3>{matches.map((m,j)=><p key={j}>{m.players.join(" vs ")} · {m.winner?m.winner+" advances":"Playing"} {m.seat>=0&&<button className="action" onClick={()=>select(i===recent?null:i)}>View round</button>}</p>)}</article>)}
      <div className="scores my-6 grid grid-cols-2 gap-2">{match.players.map((p,i)=><div key={i}><strong>{p}{match.seat===i?" (you)":""}</strong><br/>{match.scores[i]} {room.sample?"sample points":"tests passed"} · {match.tries[i]} {match.tries[i]===1?"try":"tries"}</div>)}</div>
      {active&&!compact&&<a className="action primary" href={"#problem/"+match.slug}>Open {match.slug.replaceAll("-"," ")} →</a>}
      {compact&&<a href={room.size>2?"#tournaments":"#battles"}>{room.size>2?"View bracket & next round →":"View room →"}</a>}
      <h3>Talk it through</h3>
      <div className="messages max-h-52 overflow-auto" role="log">{match.messages.map((m,i)=><p key={i}><strong>{m.from}</strong> {m.help?" · Hint request · ":" · "}{m.text}</p>)}</div>
      <form onSubmit={e=>{e.preventDefault();chat(false)}}><input aria-label="Message opponent" placeholder="Share an approach…" maxLength={320} value={text} onChange={e=>setText(e.target.value)}/>
        <div className="tools"><button className="action" disabled={!text.trim()}>Send</button>
        <button type="button" className="action" onClick={()=>chat(true)}>Ask for help</button></div></form>
      {error&&<p role="alert">{error}</p>}
    </>}
  </div>
}
// Keep match and dashboard updates independent of the Monaco editor.
const outlets = new Map();
export function Outlet({name}){
  const [view,render]=useState(null);
  React.useLayoutEffect(()=>{
    outlets.set(name,render);
    return ()=>outlets.delete(name);
  },[name]);
  return view;
}
export function show(id,page,props){
  const element=page==="profile"?<Profile {...props}/>:page==="loading"?<p role="status">Loading…</p>:page==="error"?<p role="alert">{props.message} <button className="action" onClick={props.retry}>Retry</button></p>:page==="dashboard"?<Dashboard {...props}/>:page==="room"?<Room {...props}/>:page?<Lobby key={page} {...props} tournament={page==="tournaments"}/>:null;
  outlets.get(id)(element);
}
