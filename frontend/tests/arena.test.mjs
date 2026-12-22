import test from "node:test";
import assert from "node:assert/strict";
import {handle} from "../arena/arena.mjs";
import {grade} from "../arena/judge.mjs";
const solve="function solve(s){return s===s.split('').reverse().join('')}";
const coin="function solve(c,n){let d=[0];for(let i=1;i<=n;i++)d.push(Math.min(...c.map(x=>d[i-x]+1||Infinity)));return isFinite(d[n])?d[n]:-1}";
const start=1000000;
function setup(size){
  const room=handle("user:0",{action:"create",slug:"mirror-check",minutes:5,size},start).code;
  for(let i=1;i<size;i++)handle("user:"+i,{action:"join",room},start);
  return (i,action="state",extra={},ms=1)=>handle("user:"+i,{action,room,...extra},start+ms);
}
test("isolated checks, reverse indices, wrong answer and interrupt",()=>{
  assert.equal(grade("mirror-check",solve).verdict,"ACCEPTED");
  assert.equal(grade("two-sum","function solve(a,t){for(let i in a)for(let j in a)if(i!==j&&a[i]+a[j]===t)return [+j,+i]}").verdict,"ACCEPTED");
  assert.equal(grade("mirror-check","function solve(){return true}").verdict,"WRONG_ANSWER");
  assert.equal(grade("tree-depth","function solve(){return process.env}").verdict,"RUNTIME_ERROR");
  assert.equal(grade("mirror-check","function solve(){while(true){}}").verdict,"TLE");
});
test("private messages, match validation, timeout and draw",()=>{
  const act=setup(2);
  assert.throws(()=>act(4));
  assert.throws(()=>act(0,"attempt",{round:0,slug:"coin-change",code:coin}));
  act(1,"attempt",{round:0,slug:"mirror-check",code:"function solve(){return true}"});
  assert.equal(act(0,"state",{},300001).champion,"1");
  assert.throws(()=>act(0,"attempt",{slug:"mirror-check",round:0,code:solve},300002));
  const draw=setup(2)(0,"state",{},300010);
  assert.equal(draw.finished,true);
  assert.equal(draw.champion,null);
});
test("private round chat, advancement, final, archived messages",()=>{
  const act=setup(4);
  act(0,"chat",{round:0,text:"Hint?",help:true});
  assert.equal(act(1).rounds[0][0].messages.length,1);
  assert.equal(act(2).rounds[0][0].messages.length,0);
  for(const i of [1,3])act(i,"attempt",{slug:"mirror-check",round:0,code:solve});
  assert.equal(act(0).rounds.length,2);
  assert.throws(()=>act(0,"attempt",{slug:"coin-change",round:1,code:coin}));
  act(3,"attempt",{slug:"coin-change",round:1,code:coin});
  assert.equal(act(3).champion,"3");
  assert.equal(act(0).rounds[0][0].messages.length,1);
});
test("eight players get four matches and overtime when tied",()=>{
  const act=setup(8);
  const state=act(0,"state",{},300010);
  assert.equal(state.rounds[0].length,4);
  assert.ok(state.rounds[0].every(m=>m.overtime));
});
test("periodic heats group players by series and prevent duplicate seats",()=>{
  const enter=(id,series)=>handle("user:"+id,{action:"event",series},start);
  const weekly=enter("p","weekly");
  assert.equal(weekly.size,4);
  assert.equal(enter("p","weekly").players.length,1);
  assert.equal(enter("q","weekly").code,weekly.code);
  assert.equal(enter("p","monthly").size,8);
  enter("r","weekly");
  assert.equal(enter("s","weekly").rounds[0].length,2);
  assert.notEqual(enter("t","weekly").code,weekly.code);
});

test("hint tickets punch only on rival reply, disable at 0, and break ties",()=>{
  const act=setup(2);
  act(0,"chat",{round:0,text:"Hint?",help:true});
  assert.deepEqual(act(0).rounds[0][0].tickets,[3,3]);
  assert.deepEqual(act(0).rounds[0][0].pendingHint,[true,false]);
  act(1,"chat",{round:0,text:"Try a map.",help:false});
  assert.deepEqual(act(0).rounds[0][0].tickets,[2,3]);
  assert.deepEqual(act(0).rounds[0][0].pendingHint,[false,false]);
  assert.equal(act(0,"state",{},300001).champion,"1");
});
