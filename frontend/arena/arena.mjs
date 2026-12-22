import {randomBytes} from "node:crypto";
import {bank} from "./cases.mjs";
import {grade} from "./judge.mjs";
import {bench} from "./bench.mjs";

import {existsSync,readFileSync,writeFileSync,mkdirSync,renameSync} from "node:fs";
import {homedir} from "node:os";
import {join} from "node:path";
const dir=join(homedir(),".codekar");
const path=join(dir,"arena.json");
const durable=process.env.CODEKAR_PERSIST==="1";
const data=durable&&existsSync(path)?JSON.parse(readFileSync(path,"utf8")):{};
const rooms=new Map(data.rooms), users=new Map(data.users), slugs=Object.keys(bank);
export function save(){
  if(!durable)return;
  mkdirSync(dir,{recursive:true});
  const registered=id=>id.startsWith("user:");
  const snapshot={users:[...users].filter(([id])=>registered(id)),
    rooms:[...rooms].filter(([,r])=>r.players.every(registered))};
  writeFileSync(path+".tmp",JSON.stringify(snapshot));
  renameSync(path+".tmp",path);
}
const check=(ok,message)=>{if(!ok)throw Error(message)};
const key=()=>randomBytes(4).toString("hex").toUpperCase();
const name=id=>users.get(id).name;
function start(room,players,now){
  const slug=slugs[(slugs.indexOf(room.slug)+room.rounds.length)%slugs.length];
  const matches=[];
  for(let i=0;i<players.length;i+=2){
    matches.push({slug,players:players.slice(i,i+2),scores:[0,0],tries:[0,0],tickets:[3,3],pendingHint:[false,false],end:now+room.duration,
      messages:[],winner:null,finished:false});
  }
  room.rounds.push(matches);
}
function advance(room,now){
  const round=room.rounds.at(-1);
  if(!round || room.finished)return;
  for(const m of round){
    if(m.finished || now<m.end)continue;
    m.finished=true;
    if(m.scores[0]!==m.scores[1])m.winner=m.players[Number(m.scores[1]>m.scores[0])];
    else if(m.tickets && m.tickets[0]!==m.tickets[1])m.winner=m.players[Number(m.tickets[1]>m.tickets[0])];
    else if(room.size>2){
      // No arbitrary advancement in the bracket.
      m.finished=false;
      m.end=now+120000;
      m.overtime=true;
    }
  }
  if(!round.every(m=>m.finished))return;
  if(round.length>1)return start(room,round.map(m=>m.winner),now);
  room.finished=true;
  room.champion=round[0].winner;
  if(room.champion){
    const player=users.get(room.champion);
    player.wins++;
    if(room.size>2)player.cups++;
  }
}
function view(room,id,now){
  const rounds=room.rounds.map(round=>round.map(m=>({
    players:m.players.map(name),winner:m.winner&&name(m.winner),finished:m.finished,
    scores:m.scores,tries:m.tries,tickets:m.tickets||[3,3],pendingHint:m.pendingHint||[false,false],slug:m.slug,end:m.end,overtime:m.overtime,
    seat:m.players.indexOf(id),messages:m.players.includes(id)?m.messages:[]
  })));
  return {code:room.code,size:room.size,players:room.players.map(name),slug:room.slug,
    title:room.title,finished:room.finished,champion:room.champion&&name(room.champion),rounds,now};
}
export function handle(id,q,now=Date.now()){
  if(!users.has(id)){
    check(users.size<500,"Local player limit reached.");
    users.set(id,{name:id.startsWith("demo:")?"Guest-"+key().slice(0,5):id.slice(5),wins:0,cups:0,attempts:[]});
  }
  const user=users.get(id);
  for(const [code,r] of rooms){
    if(now-r.created>86400000)rooms.delete(code);
    else advance(r,now);
  }
  if(q.action==="stats")return {attempts:user.attempts,wins:user.wins,cups:user.cups,
    ranking:Array.from(users.values()).filter(u=>u.wins).sort((a,b)=>b.wins-a.wins)
      .slice(0,25).map(u=>({name:u.name,wins:u.wins})),name:user.name};
  if(q.action==="event"){
    check(["quick","weekly","monthly"].includes(q.series),"Unknown series.");
    const monthly=q.series==="monthly",quick=q.series==="quick";
    const period=monthly?new Date(now).toISOString().slice(0,7):Math.floor((now+3*86400000)/604800000);
    const series=q.series+period;
    const existing=Array.from(rooms.values()).filter(r=>r.series===series);
    const seat=existing.find(r=>r.players.includes(id)&&!r.finished)||existing.find(r=>r.players.length<r.size);
    if(seat)return handle(id,{action:"join",room:seat.code},now);
    const created=handle(id,{action:"create",size:quick?2:monthly?8:4,minutes:15,
      title:quick?"Quick match":(monthly?"Monthly Masters":"Weekly Sprint")+" · Heat "+(existing.length+1),
      slug:quick?"mirror-check":slugs[(monthly?new Date(now).getUTCMonth():period)%slugs.length]},now);
    rooms.get(created.code).series=series;
    return created;
  }
  if(q.action==="create"){
    check(slugs.includes(q.slug)&&[2,4,8].includes(q.size)&&[5,15,30].includes(q.minutes),"Choose a valid format.");
    check(rooms.size<200,"Local room limit reached.");
    let code=key();
    while(rooms.has(code))code=key();
    const room={code,size:q.size,players:[id],slug:q.slug,rounds:[],created:now,
      title:String(q.title||"").trim().slice(0,50),duration:q.minutes*60000};
    rooms.set(room.code,room);
    return view(room,id,now);
  }
  const room=rooms.get(q.room);
  if(q.action==="join"){
    check(room,"Room not found. Check your code.");
    if(!room.players.includes(id)){
      check(room.players.length<room.size,"That room is full.");
      room.players.push(id);
      if(room.players.length===room.size)start(room,room.players,now);
    }
  }
  if(q.room || q.action!=="attempt"){
    check(room?.players.includes(id),"Join this room first.");
    if(["join","state"].includes(q.action))return view(room,id,now);
  }
  const match=room?.rounds.at(-1)?.find(m=>m.players.includes(id));
  if(q.action==="chat"){
    const m=room.rounds[q.round]?.find(m=>m.players.includes(id));
    check(m && typeof q.text==="string" && q.text.trim() && q.text.length<=320,"Write a message of up to 320 characters.");
    const seat=m.players.indexOf(id),rival=1-seat;
    m.tickets??=[3,3];m.pendingHint??=[false,false];
    if(q.help===true){
      check(m.tickets[seat]>0,"No hint tickets left.");
      m.pendingHint[seat]=true;
    }else if(m.pendingHint[rival]){
      m.tickets[rival]=Math.max(0,m.tickets[rival]-1);
      m.pendingHint[rival]=false;
    }
    m.messages.push({from:name(id),text:q.text.trim(),help:q.help===true});
    m.messages=m.messages.slice(-60);
    return view(room,id,now);
  }
  if(q.action==="bench"){
    check(slugs.includes(q.slug),"Invalid problem.");
    check(typeof q.code==="string"&&q.code.trim()&&q.code.length<=50000,"Invalid solution.");
    return bench(q.slug,q.code);
  }
  check(q.action==="attempt" && slugs.includes(q.slug),"Invalid problem.");
  if(room)check(match&&!match.finished&&match.slug===q.slug&&q.round===room.rounds.length-1,"This round has ended.");
  check(typeof q.code==="string"&&q.code.trim()&&q.code.length<=50000,"Invalid solution.");
  const result=q.grade??grade(q.slug,q.code);
  if(match){
    const i=match.players.indexOf(id);
    match.tries[i]++;
    match.scores[i]=Math.max(match.scores[i],result.passed);
    if(result.verdict==="ACCEPTED"){match.winner=id;match.finished=true}
    advance(room,now);
  }
  user.attempts.push({...result,slug:q.slug,language:q.language||"JS",at:now,seconds:Math.min(86400,Math.max(0,Number(q.seconds)||0))});
  if(user.attempts.length>3000)user.attempts.shift();
  return result;
}
