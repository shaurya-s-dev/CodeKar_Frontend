import React from "react";
import {Outlet} from "./views.jsx";

const preview=document.documentElement.dataset.preview==="true";
function Navigation(){
  return (<header><nav>
    <a className="brand" href="#home"><img width="32" height="32" alt="" src="assets/byte.svg"/> CodeKar</a>
    <div className="links"><a href="#problems">Practice</a><a href="#dashboard">Progress</a><a href="#battles">Battles</a><a href="#tournaments">Tournaments</a><a href="#history">Submissions</a><a href="#profile">Profile</a></div>
    <div className="account">
        <button className="action" id="theme" aria-label="Switch theme">
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <g className="sun"><circle cx="12" cy="12" r="4"/>
                    <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5"/>
                </g>
                <path className="moon" d="M20.8 14.1A9 9 0 0 1 9.9 3.2a9 9 0 1 0 10.9 10.9Z"/>
            </svg>
        </button>
        <a className="guest action" href="#login">Log in</a>
        <a className="guest primary action" href="#guest">Guest mode ↗</a>
        <span id="user"></span><button className="action" id="logout" hidden>Log out</button>
    </div>
</nav></header>);
}

function Hero({page}){
  return (<section className="hero" hidden={page!=="home"}>

        <div className="city" aria-hidden="true">
            <img className="night" src="assets/midnight.png" alt="" fetchPriority="high"/>
            <img className="day" src="assets/sunrise.png" alt=""/>
            <canvas id="world" width="1672" height="941"></canvas>
        </div>
        <button type="button" id="motion-toggle" aria-label="Pause animation" title="Pause animation">Ⅱ</button>
        <div className="hero-content">
            <div className="hero-badge"><span aria-hidden="true"></span><b id="motivation">One problem closer.</b></div>
            <h1 className="hero-title"><strong>Less scroll.</strong> <span>More code.</span></h1>
            <p className="hero-description">{preview?"Practice in five languages. Try a simulated battle or chase a new badge.":"Practice DSA. Race a friend. Trade hints when you get stuck."}</p>
            <div className="hero-actions">
                <a href="#problems" className="btn-primary">Start practicing →</a>
                {preview?<a href="#history" className="btn-secondary">View submissions</a>:<a href="#battles" className="btn-secondary">1v1 battles</a>}
            </div>

        </div>
    </section>);
}

function Guide({page}){
  return (<section className="guide" hidden={page!=="home"}>
        <div className="page">
            <ul className="languages" aria-label="Supported languages">
                <li>JavaScript</li><li>Python</li><li>Java</li><li>C++</li><li>C</li>
            </ul>
            <h2>The CodeKar <span>loop.</span></h2>
            <ol>
                <li><img className="glyph" width="40" height="40" alt="" src="assets/mountain.svg"/><h3>Practice</h3><p>Pick a topic and difficulty. Check your solution against test cases and track your progress.</p></li>
                <li><img className="glyph" width="40" height="40" alt="" src="assets/terminal.svg"/><h3>Compete</h3><p>Race the same problem on a shared clock. Take on a friend or start a knockout bracket.</p></li>
                <li><img className="glyph" width="40" height="40" alt="" src="assets/disk.svg"/><h3>Collaborate</h3><p>Ask for a hint mid-match. Stick around after the timer to compare approaches.</p></li>
            </ol>
            <a className="action primary" href="#problems">Browse problems →</a>
            <footer><a className="brand" href="#home"><img width="32" height="32" alt="" src="assets/byte.svg"/> CodeKar</a>
                <a href="#problems">Practice</a><a href="#history">Submissions</a>
                <a href="#home" id="top">Back to top ↑</a>
            </footer>
        </div>
    </section>);
}

function Account({page}){
  return (<section id="auth" hidden={page!=="auth"}>
        <div className="auth-card">
        <div className="ticket-line">
            <img width="36" height="36" src="assets/byte.svg" alt=""/>
            <span>Practice club</span>
        </div>
        <h1 id="auth-title"></h1>
        <p id="intro"></p>
        <button type="button" className="action google" disabled><b aria-hidden="true">G</b> Sign in with Google <small>Preview</small></button>
        <form method="post" id="credentials">
        <fieldset disabled={preview}>
            <label>Username<input name="username" pattern="[A-Za-z0-9_]+" title="Use letters, numbers or underscores" required maxLength="32" autoComplete="username" placeholder="Your username"/></label>
            <label id="email-row">Email<input name="email" type="email" required autoComplete="email" maxLength="200" placeholder="you@example.com"/></label>
            <label htmlFor="password">Password</label><span className="password"><input id="password" type="password" required name="password" minLength="8" maxLength="24" placeholder="8–24 characters" autoComplete="current-password"/>
            <button type="button" id="show" aria-controls="password" aria-label="Show password">Show</button></span>
            <button className="action primary" id="authenticate"></button>
            </fieldset><p role="status" id="auth-status"></p>
        </form>
        <span id="prompt"></span> <a id="switch"></a>
        <div className="ticket-bottom"><a className="action primary" href="#guest">Continue as guest ↗</a></div>
        </div>
    </section>);
}

function Practice({page}){
  return (<section id="library" className="page" hidden={page!=="problems"}>
        <img className="glyph" width="40" height="40" alt="" src="assets/mountain.svg"/>
        <div className="kicker">Problem library</div>
        <h1>Practice</h1>
        <p>All five languages are graded locally. Choose a problem to start.</p>
        <div className="tools">
            <input type="search" id="search" placeholder="Search problems" aria-label="Search problems"/>
            <select id="topic" aria-label="Topic"><option value="">All topics</option></select>
            <select id="progress" aria-label="Progress"><option value="">All statuses</option><option>Solved</option><option>Attempted</option><option>Unsolved</option></select>
            <select id="level" aria-label="Filter difficulty"><option value="">All difficulties</option><option value="EASY">Easy</option><option value="MEDIUM">Medium</option><option value="HARD">Hard</option></select>
        </div>
        <div className="list-head"><span id="count" role="status"></span><button id="clear" hidden>Clear filters</button></div>
        <div className="panel" id="problems"></div>
    </section>);
}

function Studio({page}){
  return (<section id="studio" className="page" hidden={page!=="studio"}>
        <a href="#problems">← All problems</a>
        <p id="problem-status" role="status"></p>
        <div id="split" hidden>
            <article className="panel"><div className="kicker">Problem statement</div><span id="difficulty"></span><h1 id="title"></h1><p id="limits"></p><div id="statement"></div><p id="example"></p><div id="match"><Outlet name="match"/></div></article>
            <div role="separator" tabIndex="0" aria-orientation="vertical" aria-valuemin="28" aria-valuemax="60" aria-valuenow="40" id="divider" aria-controls="statement" aria-label="Resize problem panel"></div>
            <section className="panel" id="editor">
                <div className="kicker">Code editor</div>
                <div className="tools"><select id="lang" aria-label="Programming language"></select>
                    <button className="action" id="copy-code">Copy</button><button className="action" id="reset-code">Reset</button><button className="action" id="download">Download</button>
                    <button className="action" id="expand" aria-pressed="false">Fullscreen</button>
                </div>
                <div className="file-bar"><span id="filename"></span><span id="length"></span></div>
                <div id="monaco" hidden></div><textarea id="source" aria-label="Solution" spellCheck="false" maxLength="50000"></textarea>
                <div className="tools"><button className="primary action" id="submit">Submit solution</button><a href="#history">My submissions →</a></div>
                <p id="result" role="status" aria-atomic="true"></p>
            </section>
        </div>
    </section>);
}

function History({page}){
  return (<section className="page" id="history" hidden={page!=="history"}>
        <img className="glyph" width="40" height="40" alt="" src="assets/disk.svg"/>
        <div className="kicker">Code archive</div><h1>My submissions</h1>
        <p>Open a submission to see your code. Pending solutions are saved but haven’t been graded.</p>
        <div id="records" className="panel" aria-label="Submission history" role="region"></div>
    </section>);
}

export function App({page}){
  return <>
<a className="skip" href="#main" id="skip">Skip to content</a>
<Navigation/>
<main id="main" tabIndex="-1">
    <p id="expiry" role="status" hidden>Session ending soon. Download drafts before sign-out clears them.</p>

    <Hero page={page}/>
    <Guide page={page}/>
    <Account page={page}/>
    <div id="connection" role="status"></div><section id="extra" className="page" hidden={!["dashboard","battles","tournaments","profile"].includes(page)}><Outlet name="extra"/></section>
    <Practice page={page}/>
    <Studio page={page}/>
    <History page={page}/>
</main>
</>;
}
