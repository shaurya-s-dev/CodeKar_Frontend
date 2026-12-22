// VS Code Live Server cannot serve the Spring endpoints.
if (location.port === "5500" && ["localhost", "127.0.0.1"].includes(location.hostname)) {
    location.replace("http://127.0.0.1:8094/" + location.hash);
}
import * as server from "./api.js";
import * as guest from "./guest.js";
import {show,display} from "./arena.js";
import "./motion.js";
import {starter} from "./starter.js";
import {contracts} from "./contracts.js";
const preview=document.documentElement.dataset.preview==="true";
let api = server;
const $ = id => document.getElementById(id);
const field=$("source"), lang=$("lang"), form=$("credentials");
const languages={JS:["JavaScript","js"],PYTHON:["Python","py"],JAVA:["Java","java"],CPP:["C++","cpp"],C:["C","c"]};
for(const [key,[name]] of Object.entries(languages))lang.add(new Option(name,key));
function node(tag,text,css=""){
    const el=document.createElement(tag);
    el.textContent=text;
    el.className=css;
    return el;
}
function theme(value){
    const light=value==="light";
    document.documentElement.dataset.theme=light?"light":"dark";
    $("theme").setAttribute("aria-label",light?"Switch to dark mode":"Switch to light mode");
}
try{theme(localStorage.getItem("codekar:theme"));}catch{theme("dark");}
const root=document.documentElement;
// Reveal the new snapshot in square tiles. Merge adjacent tiles into one
// rectangle per run so each frame needs only one clip and no DOM elements.
function pixelFrames(button) {
    const width = innerWidth, height = innerHeight;
    const size = Math.max(18, Math.ceil(Math.max(width, height) / 52));
    const x = button.left + button.width / 2, y = button.top + button.height / 2;
    const radius = Math.hypot(Math.max(x, width - x), Math.max(y, height - y));
    const frames = 26;
    const rows = Array.from({length: Math.ceil(height / size)}, (_, row) =>
        Array.from({length: Math.ceil(width / size)}, (_, col) => {
            const distance = Math.hypot((col + .5) * size - x, (row + .5) * size - y);
            return Math.min(1, .74 * distance / radius + .26 * Math.random());
        })
    );
    return Array.from({length: frames + 1}, (_, frame) => {
        let path = "M0 0Z";
        rows.forEach((row, r) => {
            let start = -1;
            for (let c = 0; c <= row.length; c++) {
                if (c < row.length && row[c] <= frame / frames) {
                    if (start < 0) start = c;
                } else if (start >= 0) {
                    path += "M" + start * size + " " + r * size + "H" + c * size + "v" + size + "H" + start * size + "Z";
                    start = -1;
                }
            }
        });
        return {clipPath: 'path("' + path + '")', easing: "steps(1, end)"};
    });
}

let themeTransition;
$("theme").onclick=()=>{
    if(themeTransition)return;
    const next=root.dataset.theme==="light"?"dark":"light";
    const apply=()=>{
        theme(next);
        try{localStorage.setItem("codekar:theme",next);}catch{}
    };
    if(!document.startViewTransition || !CSS.supports('clip-path: path("M0 0Z")') || matchMedia("(prefers-reduced-motion: reduce)").matches){
        apply();
        return;
    }
    const frames = pixelFrames($("theme").getBoundingClientRect());
    themeTransition=document.startViewTransition(apply);
    themeTransition.ready.then(() => {
        root.animate(frames, {
            duration: 580,
            pseudoElement: "::view-transition-new(root)"
        });
    }).catch(() => { /* The browser can skip transitions when the tab is hidden. */ });
    themeTransition.finished.finally(()=>{themeTransition=null;});
};

$("skip").onclick = event => {
    event.preventDefault();
    $("main").focus();
};
$("top").onclick = () => {
    document.querySelector(".brand").focus();
    window.scrollTo(0, 0);
};

function loading(el, message) {
    const status=node("span", message, "loading");
    status.setAttribute("role","status");
    el.replaceChildren(status);
}
function failure(el, error, retry) {
    const button = node("button", "Try again", "action");
    button.onclick = retry;
    const message=node("p", error.message);
    message.setAttribute("role","alert");
    el.replaceChildren(message, button);
}
let registered=false, expired=false;
let revision=0, target="problems", catalog=[], current="", editorSync;
const drafts=new Map(),saved=new Set();

let room=null, stats={attempts:[]}, poll, generation=0;
let arenaReady=true;
let spent=0, lastActivity=0;
const extraPages=["dashboard","battles","tournaments","profile"];
const protectedPages=["problems","studio","history",...extraPages];
for(const topic of new Set(Object.values(contracts).map(c=>c.topic)))$("topic").add(new Option(topic,topic));

async function request(payload){
    const before=generation;
    const response=await api.arena(payload,"");
    if(before!==generation)throw Error("Session ended.");
    return response;
}
function clearArena(){
    generation++;

    arenaReady=true;
    stats={attempts:[]};
    updateRoom(null);
    show("extra",null);
    $("topic").value=$("progress").value="";
}
function renderExtra(){
    const page=location.hash.slice(1);
    if(extraPages.includes(page)&&!stats.ranking){
        show("extra","loading");
        return;
    }
    const inRoom=room && page===(room.size>2?"tournaments":"battles");
    const props={room,request,catalog,stats,update:updateRoom,join:next=>{
        updateRoom(next);
        location.hash=next.size>2?"tournaments":"battles";
    }};
    show("extra",extraPages.includes(page)?(inRoom?"room":page):null,props);
    const m=myMatch();
    show("match",m&&page==="problem/"+m.slug?"room":null,{...props,compact:true});
}
function myMatch(){
    return room?.rounds.at(-1)?.find(m=>m.seat>=0);
}
function updateRoom(next){
    clearTimeout(poll);
    room=next;
    $("connection").textContent="";
    renderExtra();
    if(!next)return;
    poll=setTimeout(async()=>{
        try{
            const data=await request({action:"state",room:next.code});
            if(room===next)updateRoom(data);
        }catch(e){
            if(room!==next)return;
            $("connection").textContent=e.message;
            poll=setTimeout(()=>{if(room===next)updateRoom(next)},3000);
        }
    },next.finished?2500:1000);
}
function stateOf(slug){
    if(!arenaReady)return "Unrated";
    const rows=stats.attempts.filter(a=>a.slug===slug);
    return rows.some(a=>a.verdict==="ACCEPTED")?"Solved":(rows.length||saved.has(slug))?"Attempted":"Unsolved";
}
for(const event of ["keydown","pointerdown","wheel","input"])
    document.addEventListener(event,()=>lastActivity=Date.now(),{passive:true});
setInterval(()=>{
    if(!$("studio").hidden&&!document.hidden&&Date.now()-lastActivity<60000)spent++;
},1000);

function resetPrivateData(){
    clearArena();
    revision++;
    $("expiry").hidden=true;
    target=expired && /^#(history|problems|problem\/[a-z0-9-]+)$/i.test(location.hash)
        ? location.hash.slice(1) : "problems";
    drafts.clear();saved.clear();
    current="";
    catalog=[];
    field.value="";
    editorSync?.();
    for(const id of ["statement","title","limits","difficulty","records","problems","result","count","filename","length"])$(id).replaceChildren();
    $("search").value="";
    $("level").value="";
    form.reset();
    location.replace("#login");
}
window.addEventListener("session-warning",()=>{$("expiry").hidden=false;});
window.addEventListener("signed-out",()=>{
    expired=true;
    resetPrivateData();
});
window.addEventListener("pageshow",api.checkExpiry);
document.addEventListener("visibilitychange",api.checkExpiry);
$("logout").onclick=async()=>{
    if(drafts.size && !confirm("Log out and clear your unsaved drafts? Download any code you want to keep first."))return;
    const wasGuest=api===guest;
    const pending=api.logout();
    api.clearSession();
    api=server;
    resetPrivateData();
    if(wasGuest)location.replace("#home");
    await pending.catch(()=>{});
};
$("show").onclick=()=>{
    const password=form.elements.password;
    password.type=password.type==="password"?"text":"password";
    $("show").textContent=password.type==="password"?"Show":"Hide";
    $("show").setAttribute("aria-label",$("show").textContent+" password");
};
form.onsubmit=async event=>{
    if(preview){event.preventDefault();return;}
    event.preventDefault();
    if($("authenticate").disabled)return;
    const data=Object.fromEntries(new FormData(form));
    const signup=location.hash==="#signup";
    if(!data.password.trim() || data.password.length<8 || new TextEncoder().encode(data.password).length>72){
        $("auth-status").textContent="Use 8–24 characters, including at least one non-space character, within 72 bytes.";
        form.elements.password.focus();
        return;
    }
    const version=revision;
    $("authenticate").disabled=true;
    $("authenticate").textContent=signup?"Creating account…":"Logging in…";
    $("auth-status").textContent="";
    try{
        if(signup){
            await server.register(data);
            if(version!==revision)return;
            registered=true;
            location.hash="login";
            form.elements.password.value="";
        }else{
            await server.login(data.username,data.password);
            if(version!==revision){server.clearSession();return;}
            if(api===guest){
                guest.clearSession();api=server;clearArena();drafts.clear();saved.clear();
                current="";field.value="";editorSync?.();$("records").replaceChildren();
            }
            form.reset();
            location.hash=target;
            target="problems";
        }
    }catch(error){if(version===revision)$("auth-status").textContent=error.message;}
    finally{
        $("authenticate").disabled=false;
        $("authenticate").textContent=location.hash==="#signup"?"Create account":"Log in";
    }
};

function renderCatalog(){
    const list=$("problems");
    const q=$("search").value.trim().toLowerCase();
    const results=document.createDocumentFragment();
    for(const p of catalog){
        if(!p.title.toLowerCase().includes(q) || ($("level").value && p.difficulty!==$("level").value)) continue;
        const topic=contracts[p.slug]?.topic||"Other", status=stateOf(p.slug);
        if(($("topic").value && topic!==$("topic").value)||($("progress").value && status!==$("progress").value))continue;
        const link=node("a","","row");
        link.href="#problem/"+p.slug;
        const title=node("strong",p.title);
        title.append(node("small",topic+" · "+status));
        link.append(title,node("span",p.difficulty,p.difficulty),node("span","→"));
        results.append(link);
    }
    list.replaceChildren(results);
    const count=list.childElementCount;
    $("count").textContent=count+" of "+catalog.length+(catalog.length===1?" problem":" problems");
    $("clear").hidden=!($("search").value || $("level").value || $("topic").value || $("progress").value);
    if(!count)list.append(node("p",catalog.length?"No matches. Try a different title or clear the filters.":"No problems published yet.", "empty"));
}
$("clear").onclick=()=>{
    $("search").value=$("level").value=$("topic").value=$("progress").value="";
    renderCatalog();
    $("search").focus();
};
$("search").oninput=$("level").onchange=$("topic").onchange=$("progress").onchange=renderCatalog;
async function loadHistory(version){
    const list=$("records");
    loading(list,"Loading submissions…");
    const rows=await api.history();
    if(version!==revision)return;
    list.replaceChildren();
    for(const item of rows.sort((a,b)=>b.id-a.id)){
        const details=node("details","");
        const stamp=item.createdAt?new Date(item.createdAt).toLocaleString():"";
        const label=node("summary","");
        label.append(node("strong","#"+item.id),node("span",languages[item.language]?.[0]||item.language),
            node("time",stamp),node("span",item.verdict,"verdict"));
        const content=node("div","");
        let loaded=false;
        details.append(label,content);
        list.append(details);
        details.ontoggle=async()=>{
            if(!details.open || loaded)return;
            loaded=true;
            loading(content,"Loading code…");
            try{
                const record=await api.submission(item.id);
                if(version!==revision)return;
                const link=node("a","Open problem · "+record.problemSlug);
                if(api.validSlug(record.problemSlug))link.href="#problem/"+record.problemSlug;
                content.replaceChildren(link,node("pre",record.code));
            }catch(error){
                loaded=false;
                if(version===revision)failure(content,error,()=>details.ontoggle());
            }
        };
    }
    if(!rows.length){
        const link=node("a","Browse problems →","action primary");
        link.href="#problems";
        const empty=node("div","","empty");
        empty.append(node("strong","No submissions yet"),node("p","Your saved solutions will appear here."),link);
        list.append(empty);
    }
}

function showFile(){
    $("filename").textContent="solution."+languages[lang.value][1];
    $("length").textContent=field.value.length.toLocaleString()+" / 50,000";
}
function restore(){
    field.value=drafts.get(current+":"+lang.value) ?? (contracts[current]?starter(current,lang.value):"");
    editorSync?.();
    showFile();
    $("result").textContent=api===guest?"Guest editor · Attempts are saved without grading. Download to keep your code.":"Drafts stay in this tab until refresh or logout. Download to keep a copy.";
}
field.oninput=()=>{
    showFile();
    if(current)drafts.set(current+":"+lang.value,field.value);
    $("result").textContent="Edited · Download to keep a copy.";
};
lang.onchange=restore;
$("reset-code").onclick=()=>{
    if(!current||!confirm("Replace this draft with the starter code?"))return;
    drafts.delete(current+":"+lang.value);restore();
};
$("copy-code").onclick=async()=>{
    try{await navigator.clipboard.writeText(field.value);$("result").textContent="Code copied."}
    catch{$("result").textContent="Clipboard unavailable. Select your code and copy it manually."}
};
$("download").onclick=()=>{
    const anchor=document.createElement("a");
    anchor.download=current+"."+languages[lang.value][1];
    anchor.href=URL.createObjectURL(new Blob([field.value],{type:"text/plain"}));
    anchor.click();
    setTimeout(()=>URL.revokeObjectURL(anchor.href),10000);
};
$("submit").onclick=async()=>{
    const version=revision,source=field.value,language=lang.value;
    if(!source.trim()||source.length>50000){$("result").textContent="Enter 1–50,000 characters.";return;}
    $("submit").disabled=true;
    $("result").textContent=api===guest?"Saving…":language==="JS"?"Submitting…":"Checking "+languages[language][0]+" locally…";
    try{
        const m=myMatch(), playing=m&&!m.finished&&m.slug===current;
        if(contracts[current]&&(arenaReady||playing)){
            const slug=current;
            const result=await request({action:"attempt",slug,language,code:source,seconds:spent,
                ...(playing?{room:room.code,round:room.rounds.length-1}:{})});
            if(api===guest){
                await guest.submit(slug,language,source,"UNGRADED");
                if(version===revision){
                    spent=0;
                    $("result").textContent=playing?"Sample round complete · Code saved without grading. View the room for results.":"Saved in guest history · Code was not graded.";
                    if(playing){
                        updateRoom(guest.arena({action:"state",room:room.code}));
                        const link=node("a",room.finished?" View results →":" Next round →");
                        link.href=room.size>2?"#tournaments":"#battles";
                        $("result").append(link);
                    }
                }
                return;
            }
            if(version===revision){
                spent=0;
                $("result").textContent=result.verdict.replaceAll("_"," ")+" · "+result.passed+"/"+result.total+" tests passed."+(field.value!==source||language!==lang.value?" Graded the previous draft.":"");
            }
            return;
        }
        const savedSlug=current,session=generation;
        await api.submit(savedSlug,language,source);
        if(session===generation)saved.add(savedSlug);
        if(revision===version)$("result").textContent=source===field.value && language===lang.value?
            (api===guest?"Saved in guest submissions until refresh or exit.":"Solution stored. No judge result yet."):"Earlier version stored. Current edits have not been submitted.";
    }catch(error){if(revision===version)$("result").textContent=error.message;}
    finally{$("submit").disabled=false;}
};
function expand(on){
    if(on!==$("editor").classList.contains("full")){
        (on ? $("editor") : $("main")).prepend($("expiry"));
        for(const el of document.querySelectorAll("header,#skip,#split article,#divider,#studio > a"))el.inert=on;
    }
    $("expand").setAttribute("aria-pressed",String(on));
    $("editor").classList.toggle("full",on);
    $("expand").textContent=on?"Exit fullscreen":"Fullscreen";
}
$("expand").onclick=()=>expand(!$("editor").classList.contains("full"));
document.addEventListener("keydown",e=>{if(e.key==="Escape" && !e.defaultPrevented && $("editor").classList.contains("full")){
    expand(false);
    $("expand").focus();
}});
const divider=$("divider");
function resize(n){
    const size=Math.max(28,Math.min(60,Math.round(n)));
    $("split").style.setProperty("--left",size+"%");
    divider.setAttribute("aria-valuenow",size);
}
divider.onpointerdown=e=>divider.setPointerCapture(e.pointerId);
divider.onpointermove=e=>{
    if(!divider.hasPointerCapture(e.pointerId))return;
    const box=$("split").getBoundingClientRect();
    resize(100*(e.clientX-box.left)/box.width);
};
divider.onkeydown=e=>{
    if(!["ArrowLeft","ArrowRight"].includes(e.key))return;
    e.preventDefault();
    resize(Number(divider.getAttribute("aria-valuenow"))+(e.key==="ArrowLeft"?-2:2));
};
let editorStyles;
function loadEditorStyles(){
    if(!editorStyles){
        editorStyles=new Promise((resolve,reject)=>{
            const link=document.createElement("link");
            link.rel="stylesheet";
            link.href="assets/monaco.css";
            link.onload=resolve;
            link.onerror=()=>{editorStyles=null;link.remove();reject(Error("Editor styles unavailable."));};
            document.head.append(link);
        });
    }
    return editorStyles;
}
async function openProblem(slug,version){
    $("split").hidden=true;
    loading($("problem-status"),"Loading problem…");
    const item=await api.problem(slug);
    if(version!==revision)return;
    current=slug;
    spent=0;lastActivity=Date.now();

    $("example").textContent=contracts[slug]?"Example · "+contracts[slug].example:"";
    $("title").textContent=item.title;
    $("difficulty").textContent=item.difficulty;
    $("difficulty").className=item.difficulty;
    $("limits").textContent=item.timeLimitMs+" ms  ·  "+item.memoryLimitMb+" MB";
    $("statement").textContent=item.statement;
    $("problem-status").textContent="";
    $("split").hidden=false;
    $("title").tabIndex=-1;
    $("title").focus({preventScroll:true});
    restore();
    if(!editorSync){
        try{
            const [module]=await Promise.all([import("../assets/monaco.js"),loadEditorStyles(),
                // Measure the editor grid with the same font used for rendering.
                document.fonts.load('15px "JetBrains Mono"').catch(()=>[])
            ]);
            if(version!==revision)return;
            $("monaco").hidden=false;
            editorSync=module.mount($("monaco"),field,lang,()=>$("download").click());
        }catch{
            $("monaco").hidden=true;
            field.hidden=false;
            $("result").textContent="Basic editor active. You can still download and submit code.";
        }
    }
}
async function route(){
    const version=++revision;
    const path=location.hash.slice(1)||"home";

    if(!api.username&&(path.startsWith("problem/")||protectedPages.includes(path))){
        guest.startGuest();
        api=guest;
    }
    if(path==="guest"){
        if(!server.username && !guest.username){

            guest.startGuest();
            api=guest;
        }
        location.replace("#problems");
        return;
    }
    $("logout").textContent=api===guest?"Exit guest":"Log out";
    $("submit").textContent=api===guest?"Save attempt":"Submit solution";
    document.querySelector("#history > p").textContent=api===guest
        ?"Guest mode · Sample history and your ungraded attempts reset on refresh or exit."
        :"Open a submission to see your code. Pending solutions are saved but haven’t been graded.";
    const page=path.startsWith("problem/")?"studio":path;
    if(protectedPages.includes(page)&&!api.username){
        target=path;
        location.replace("#login");
        return;
    }
    const signup=page==="signup",auth=signup||page==="login";
    if(auth && server.username){location.replace("#problems");return;}
    const section=auth?"auth":(protectedPages.includes(page)?page:"home");
    display(section);
    document.querySelectorAll(".guest").forEach(el=>el.hidden=el.hash==="#login"?!!server.username:!!api.username);
    for(const link of document.querySelectorAll(".links a")){
        if(link.hash==="#"+(section==="studio"?"problems":section))link.setAttribute("aria-current","page");
        else link.removeAttribute("aria-current");
    }
    $("logout").hidden=!api.username;
    $("user").textContent=api.username;
    document.title=({profile:"Profile",home:"Practice & compete",dashboard:"Progress",battles:"Battles",tournaments:"Tournaments",auth:signup?"Create account":"Log in",studio:"Editor",problems:"Practice",history:"My submissions"})[section]+" | CodeKar";
    expand(false);
    window.scrollTo(0,0);
    form.elements.password.value="";
    if(auth){
        $("auth-title").textContent=signup?"Create account":"Welcome back.";
        $("authenticate").textContent=signup?"Create account":"Log in";
        $("intro").textContent=signup?"Choose a username with letters, numbers or underscores.":"Log in to pick up where you left off.";
        $("email-row").hidden=!signup;
        form.elements.email.disabled=preview||!signup;
        if(preview)$("intro").textContent="Account preview · Sign-in is unavailable here. Continue as a guest to explore every page.";
        form.elements.password.autocomplete=signup?"new-password":"current-password";
        form.elements.password.type="password";
        $("show").textContent="Show";
        $("show").setAttribute("aria-label","Show password");
        $("prompt").textContent=signup?"Already have an account?":"New to CodeKar?";
        $("switch").href=signup?"#login":"#signup";
        $("switch").textContent=signup?"Log in":"Create account";
        $("auth-status").textContent=registered?"Account created. Log in with your new password.":"";
        if(expired)$("auth-status").textContent="Your session expired. Log in again to continue.";
        registered=expired=false;
    }
    renderExtra();
    if(version>1 && section!=="studio"){
        const heading=document.querySelector("main > section:not([hidden]) h1");
        if(heading){heading.tabIndex=-1;heading.focus({preventScroll:true});}
    }
    try{

        if(section==="problems"||extraPages.includes(section)){
            $("search").disabled=$("level").disabled=true;
            $("count").textContent="";
            $("clear").hidden=true;
            loading($("problems"),"Loading problems…");
            const [rows,activity]=await Promise.all([api.listProblems(),request({action:"stats"}).catch(error=>{
                if(section!=="problems")throw error;
                return null;
            })]);
            if(version!==revision)return;
            $("search").disabled=$("level").disabled=false;
            arenaReady=!!activity;
            catalog=rows;stats=activity||{attempts:[]};
            $("progress").disabled=!arenaReady;
            if(!arenaReady)$("progress").value="";
            document.querySelector("#library > p").textContent=api===guest?"Guest mode · Sample progress. Your edits and ungraded attempts stay in this tab.":arenaReady
                ?"All five languages are graded locally. Choose a problem to start."
                :preview?"Guest · Edit in five languages. Submissions are ungraded and reset when you refresh or exit.":"Local grading is offline. You can still edit and save solutions.";
            renderExtra();
            renderCatalog();
        }else if(section==="studio") await openProblem(path.slice(8),version);
        else if(section==="history")await loadHistory(version);
    }catch(error){
        if(version!==revision)return;
        if(extraPages.includes(section))show("extra","error",{message:error.message,retry:route});
        else failure($(section==="history"?"records":section==="studio"?"problem-status":"problems"),error,route);
    }
}
window.addEventListener("hashchange",route);
route();
