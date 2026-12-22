import test, {afterEach, beforeEach} from "node:test";
import assert from "node:assert/strict";
import * as api from "../js/api.js";

const originalFetch = globalThis.fetch;
beforeEach(() => { globalThis.window = new EventTarget(); });
afterEach(() => {
    api.clearSession();
    globalThis.fetch = originalFetch;
    delete globalThis.window;
});

// A synthetic timestamp for the client clock. No server or real credentials.
async function signIn(exp = Math.floor(Date.now()/1000) + 1800) {
    const payload = Buffer.from(JSON.stringify({exp})).toString("base64url");
    globalThis.fetch = async () => Response.json({username:"reader",token:"fixture."+payload+".test"});
    await api.login("reader","fixture");
}

test("warns before clearing the session and cancelling future requests", async t => {
    t.mock.timers.enable({apis:["Date","setTimeout"],now:100000});
    const events = [];
    for (const type of ["session-warning","signed-out"]) {
        window.addEventListener(type, () => events.push(type));
    }
    await signIn(400);
    t.mock.timers.tick(180000);
    assert.deepEqual(events,["session-warning"]);
    t.mock.timers.tick(120010);
    assert.deepEqual(events,["session-warning","signed-out"]);
    assert.equal(api.username,"");
    await assert.rejects(api.history(),/Log in/);
});

test("rejects an expired login response", async () => {
    await assert.rejects(signIn(1),/expired/);
    assert.equal(api.username,"");
});

test("clears an invalid session on 401 but keeps it on temporary failures", async () => {
    await signIn();
    globalThis.fetch = async () => new Response(null,{status:503});
    await assert.rejects(api.history(),/could not complete/);
    assert.equal(api.username,"reader");
    globalThis.fetch = async () => new Response(null,{status:401});
    await assert.rejects(api.history(),/sign in/);
    assert.equal(api.username,"");
});

test("drops a history response that arrives after logout", async () => {
    await signIn();
    let finish;
    globalThis.fetch = () => new Promise(resolve => { finish = resolve; });
    const pending = api.history();
    api.clearSession();
    finish(Response.json([]));
    await assert.rejects(pending,/Session changed/);
});

test("rejects malformed data and invalid links", async () => {
    await signIn();
    globalThis.fetch = async () => Response.json([null]);
    await assert.rejects(api.listProblems(),/Unexpected data/);
    await assert.rejects(api.problem("two sum"),/Invalid problem/);
    await assert.rejects(api.submission(0),/Invalid submission/);
    globalThis.fetch = async () => new Response("{",{headers:{"Content-Type":"application/json"}});
    await assert.rejects(api.history(),/Invalid server response/);
});

test("submits the expected JSON and only reports success after a 201", async () => {
    await signIn();
    let sent;
    globalThis.fetch = async (url, options) => {
        sent = {url, options};
        return new Response(null,{status:201});
    };
    await api.submit("two-sum","CPP","sample");
    assert.equal(sent.url,"/api/problems/two-sum/submissions");
    assert.equal(sent.options.method,"POST");
    assert.equal(sent.options.credentials,"omit");
    assert.equal(sent.options.redirect,"error");
    assert.equal(sent.options.cache,"no-store");
    assert.match(sent.options.headers.Authorization,/^Bearer /);
    assert.deepEqual(JSON.parse(sent.options.body),{language:"CPP",code:"sample"});
    globalThis.fetch = async () => new Response("Unexpected page");
    await assert.rejects(api.submit("two-sum","C","sample"),/did not confirm/);
    globalThis.fetch = async () => {throw Error("offline");};
    await assert.rejects(api.submit("two-sum","C","sample"),/Check My submissions/);
});

test("navigating away during login ignores the late response", async () => {
    const payload = Buffer.from(JSON.stringify({exp: Math.floor(Date.now()/1000)+600})).toString("base64url");
    globalThis.fetch = async () => Response.json({username:"late",token:"fixture."+payload+".test"});
    await api.login("late","fixture",()=>false);
    assert.equal(api.username,"");
});
