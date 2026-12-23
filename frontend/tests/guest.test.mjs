import test from "node:test";
import assert from "node:assert/strict";
import * as guest from "../js/guest.js";

test("guest bracket, hints, progress and clean exit",async()=>{
  guest.startGuest();
  const call=(action,props={})=>guest.arena({action,...props});
  const room=call("event",{series:"monthly"}).code;
  assert.equal(call("chat",{room,round:0,help:true,text:"Hint?"}).rounds[0][0].messages.length,3);
  for(let round=0;round<3;round++){
    const {slug}=call("state",{room}).rounds[round][0];
    assert.equal(call("attempt",{room,round,slug,seconds:5}).verdict,"SIMULATED");
  }
  assert.equal(call("state",{room}).champion,"Guest");
  assert.equal(call("stats").cups,2);
  await guest.submit("mirror-check","JS","example","UNGRADED");
  assert.equal((await guest.history())[0].verdict,"UNGRADED");
  guest.clearSession();
  guest.startGuest();
  assert.equal((await guest.history()).length,2);
  assert.equal(call("stats").cups,1);
  assert.throws(()=>call("state",{room}));
  guest.clearSession();
});

test("guest hints follow the room slug regardless of catalog order",()=>{
 guest.startGuest()
 try{
 const {code}=guest.arena({action:"event",series:"quick"})
 const match=guest.arena({action:"chat",room:code,round:0,text:"Hint?",help:true}).rounds[0][0]
 assert.equal(match.slug,"mirror-check")
 assert.match(match.messages.at(-1).text,/Compare characters/)
 }finally{guest.clearSession()}
})
