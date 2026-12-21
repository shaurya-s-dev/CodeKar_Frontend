// VS Code Live Server cannot serve the Spring endpoints.
if (location.port === "5500" && ["localhost", "127.0.0.1"].includes(location.hostname)) {
    location.replace("http://127.0.0.1:8094/" + location.hash);
}
import * as api from "./api.js";
const $ = id => document.getElementById(id);
const field=$("source"), lang=$("lang"), form=$("credentials");
const languages={
    JS:["JavaScript","js","function solve(input) {\n    \n}"],
    PYTHON:["Python","py","def solve(data):\n    pass"],
    JAVA:["Java","java","class Solution {\n    // Write your solution here\n}"],
    CPP:["C++","cpp","#include <iostream>\n\nint main() {\n    return 0;\n}"],
    C:["C","c","#include <stdio.h>\n\nint main(void) {\n    return 0;\n}"]
};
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
const drafts=new Map();
function resetPrivateData(){
    revision++;
    $("expiry").hidden=true;
    target=expired && /^#(history|problems|problem\/[a-z0-9-]+)$/i.test(location.hash)
        ? location.hash.slice(1) : "problems";
    drafts.clear();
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
    const pending=api.logout();
    api.clearSession();
    resetPrivateData();
    await pending.catch(()=>{});
};
$("show").onclick=()=>{
    const password=form.elements.password;
    password.type=password.type==="password"?"text":"password";
    $("show").textContent=password.type==="password"?"Show":"Hide";
    $("show").setAttribute("aria-label",$("show").textContent+" password");
};
form.onsubmit=async event=>{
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
            await api.register(data);
            if(version!==revision)return;
            registered=true;
            location.hash="login";
            form.elements.password.value="";
        }else{
            await api.login(data.username,data.password);
            if(version!==revision){api.clearSession();return;}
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
        const link=node("a","","row");
        link.href="#problem/"+p.slug;
        link.append(node("strong",p.title),node("span",p.difficulty,p.difficulty),node("span","→"));
        results.append(link);
    }
    list.replaceChildren(results);
    const count=list.childElementCount;
    $("count").textContent=count+" of "+catalog.length+(catalog.length===1?" problem":" problems");
    $("clear").hidden=!($("search").value || $("level").value);
    if(!count)list.append(node("p",catalog.length?"No matches. Try a different title or clear the filters.":"No problems published yet.", "empty"));
}
$("clear").onclick=()=>{
    $("search").value=$("level").value="";
    renderCatalog();
    $("search").focus();
};
$("search").oninput=$("level").onchange=renderCatalog;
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
    field.value=drafts.get(current+":"+lang.value) ?? languages[lang.value][2];
    editorSync?.();
    showFile();
    $("result").textContent="Drafts stay in this tab until refresh or logout. Download to keep a copy.";
}
field.oninput=()=>{
    showFile();
    if(current)drafts.set(current+":"+lang.value,field.value);
    $("result").textContent="Edited · Download to keep a copy.";
};
lang.onchange=restore;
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
    $("result").textContent="Submitting…";
    try{
        await api.submit(current,language,source);
        if(revision===version)$("result").textContent=source===field.value && language===lang.value?
            "Solution stored. No judge result yet.":"Earlier version stored. Current edits have not been submitted.";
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
            const [module]=await Promise.all([import("../assets/monaco.js"),loadEditorStyles()]);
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
    const page=path.startsWith("problem/")?"studio":path;
    if(["problems","studio","history"].includes(page)&&!api.username){
        target=path;
        location.replace("#login");
        return;
    }
    const signup=page==="signup",auth=signup||page==="login";
    if(auth && api.username){location.replace("#problems");return;}
    const section=auth?"auth":(["problems","studio","history"].includes(page)?page:"home");
    document.querySelectorAll("main > section").forEach(el=>el.hidden=(el.id||"home")!==(section==="problems"?"library":section));
    document.querySelectorAll(".guest").forEach(el=>el.hidden=!!api.username);
    for(const link of document.querySelectorAll(".links a")){
        if(link.hash==="#"+(section==="studio"?"problems":section))link.setAttribute("aria-current","page");
        else link.removeAttribute("aria-current");
    }
    $("logout").hidden=!api.username;
    $("user").textContent=api.username;
    document.title=({home:"Practice",auth:signup?"Create account":"Log in",studio:"Editor",problems:"Practice",history:"My submissions"})[section]+" | CodeKar";
    expand(false);
    window.scrollTo(0,0);
    form.elements.password.value="";
    if(auth){
        $("auth-title").textContent=$("authenticate").textContent=signup?"Create account":"Log in";
        $("intro").textContent=signup?"Choose a username with letters, numbers or underscores.":"Welcome back. Use your username to log in.";
        $("email-row").hidden=form.elements.email.disabled=!signup;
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
    if(version>1 && section!=="studio"){
        const heading=document.querySelector("main > section:not([hidden]) h1");
        if(heading){heading.tabIndex=-1;heading.focus({preventScroll:true});}
    }
    try{
        if(section==="problems"){
            $("search").disabled=$("level").disabled=true;
            $("count").textContent="";
            $("clear").hidden=true;
            loading($("problems"),"Loading problems…");
            const rows=await api.listProblems();
            if(version!==revision)return;
            $("search").disabled=$("level").disabled=false;
            catalog=rows;
            renderCatalog();
        }else if(section==="studio") await openProblem(path.slice(8),version);
        else if(section==="history")await loadHistory(version);
    }catch(error){
        if(version===revision)failure($(section==="history"?"records":section==="studio"?"problem-status":"problems"),error,route);
    }
}
window.addEventListener("hashchange",route);
route();
