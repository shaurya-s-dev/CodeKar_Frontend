// The bearer token stays in this tab's memory. Never put it in a URL or local storage.
let token = "";
export let username = "";
let expiresAt = 0, warningTimer, expiryTimer;

function expire() {
    if (!token) return;
    clearSession();
    window.dispatchEvent(new Event("signed-out"));
}

export function checkExpiry() {
    if (token && Date.now() >= expiresAt) expire();
}

// Only use the JWT timestamp to schedule the UI. Spring verifies the token.
function expiration(jwt) {
    try {
        const payload = jwt.split(".")[1].replaceAll("-", "+").replaceAll("_", "/");
        const {exp} = JSON.parse(atob(payload));
        if (Number.isSafeInteger(exp) && exp * 1000 > Date.now()) return exp * 1000;
    } catch { /* Handle malformed login responses below. */ }
    throw Error("Invalid or expired session. Please log in again.");
}

export function clearSession() {
    clearTimeout(warningTimer);
    clearTimeout(expiryTimer);
    expiresAt = 0;
    token = "";
    username = "";
}
async function request(path, body, authenticated = true, guest = "") {
    if (authenticated) checkExpiry();
    const bearer = token;
    const headers = {Accept: "application/json, text/plain"};
    if (authenticated) {
        if (!bearer) throw Error("Log in to continue.");
        headers.Authorization = "Bearer " + bearer;
    }
    if (guest) headers["X-Demo"]=guest;
    if (body) headers["Content-Type"] = "application/json";
    let response;
    try {
        response = await fetch("/api/" + path, {
            method: body ? "POST" : "GET", body: JSON.stringify(body), headers,
            cache: "no-store", redirect: "error", credentials: "omit", signal: AbortSignal.timeout(path==="arena"&&body?.action==="attempt"?32000:15000)
        });
    } catch {
        if (path==="arena") throw Error("Local arena unavailable.");
        if (body && authenticated) throw Error("Could not confirm submission. Check My submissions before retrying.");
        throw Error("Could not reach CodeKar. Check your connection and try again.");
    }
    if (authenticated && bearer !== token) throw Error("Session changed.");
    if (!response.ok) {
        if (authenticated && response.status === 401) {
            expire();
        }
        const message = {400:"Check the fields and try again.",401:authenticated?"Please sign in again.":"Incorrect username or password.",
            403:"Access denied.",404:"This item is no longer available.",409:"That username or email is already registered.",
            429:"Too many attempts. Please wait before retrying."};
        throw Error(message[response.status] || "The server could not complete this request.");
    }
    if (path === "auth/logout") return;
    if (body && path !== "auth/login" && path!=="arena") {
        if (response.status !== 201) throw Error("The server did not confirm the save. Check before retrying.");
        return;
    }
    if (!response.headers.get("content-type")?.includes("json")) throw Error("Expected a CodeKar API response. Open the Spring app.");
    let data;
    try { data = await response.json(); }
    catch { throw Error("Invalid server response. Please try again."); }
    if (authenticated && bearer !== token) throw Error("Session changed.");
    return data;
}
export async function arena(payload,guest){
    const response=await request("arena",payload,!guest,guest);
    if(response.error)throw Error(response.error);
    return response;
}
export async function login(usernameInput,password,active=()=>true){
    const result = await request("auth/login",{username:usernameInput,password},false);
    if(typeof result?.token !== "string" || typeof result.username !== "string" || !result.username)
        throw Error("Incomplete login response.");
    if(!active())return;
    const end = expiration(result.token);
    clearSession();
    expiresAt = end;
    const remaining = end - Date.now();
    warningTimer = setTimeout(() => window.dispatchEvent(new Event("session-warning")), Math.max(0, remaining - 120000));
    expiryTimer = setTimeout(checkExpiry, remaining + 10);
    token=result.token;
    username=result.username;
}
export const register = data => request("auth/register",data,false);
export const logout = () => request("auth/logout",{});
function requireData(valid) {
    if (!valid) throw Error("Unexpected data from CodeKar. Try again.");
}
const validId = id => Number.isSafeInteger(id) && id > 0;
const validProblem = item => validSlug(item?.slug) && typeof item.title === "string" &&
    ["EASY", "MEDIUM", "HARD"].includes(item.difficulty);
export async function listProblems() {
    const list = await request("problems");
    requireData(Array.isArray(list) && list.every(validProblem));
    return list;
}
export async function history() {
    const list = await request("users/me/submissions");
    requireData(Array.isArray(list) && list.every(item => validId(item?.id) &&
        typeof item.language === "string" && typeof item.verdict === "string"));
    return list;
}
export async function submission(id) {
    if(!validId(id)) throw Error("Invalid submission.");
    const item = await request("submissions/"+id);
    requireData(item?.id === id && validSlug(item.problemSlug) && typeof item.code === "string");
    return item;
}
export function validSlug(value) {
    return typeof value==="string" && /^[a-z0-9-]{1,220}$/i.test(value);
}
export async function problem(slug) {
    if(!validSlug(slug))throw Error("Invalid problem link.");
    const item = await request("problems/"+slug);
    requireData(validProblem(item) && item.slug === slug && typeof item.statement === "string");
    return item;
}
// The create endpoint returns the source and language, not a verdict or ID.
export async function submit(slug,language,code){
    if(!validSlug(slug)) throw Error("Invalid problem.");
    await request("problems/"+slug+"/submissions",{language,code});
}
