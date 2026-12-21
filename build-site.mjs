import {cpSync, readFileSync, writeFileSync, mkdirSync} from "node:fs";

mkdirSync("dist", {recursive:true});
for (const folder of ["assets","css","js"]) {
    cpSync("frontend/"+folder,"dist/"+folder,{recursive:true});
}
let html = readFileSync("frontend/index.html","utf8");
if (!process.env.CODEKAR_API_ORIGIN) {
    cpSync("demo.mjs","dist/js/api.js");
    html = html.replace('<form method="post" id="credentials">', `
        <p>Explore four problems and sample submissions without an account. Demo changes reset on refresh or exit.</p>
        <a class="action primary" href="#problems">Try demo →</a>
        <form hidden method="post" id="credentials">`)
        .replace('<p id="intro">','<p hidden id="intro">')
        .replace('<span id="prompt">','<span hidden id="prompt">')
        .replace('<a id="switch"','<a hidden id="switch"')
        .replace('href="#signup">Create account','href="#problems">Try demo')
        .replace('Start practicing →','Try demo →')
        .replace('Log out</button>', 'Exit demo</button>')
        .replace('Submit to save a copy in your account.', 'Submit to save a copy for this demo session.')
        .replace('Choose a problem to open it in the editor.', 'Demo mode · Try a problem without signing in. Changes reset on refresh or exit.')
        .replace('Pending solutions are saved but haven’t been graded.', 'Sample solutions and your demo entries are ungraded. Refresh or exit to reset.')
        .replace('Submit solution</button>', 'Submit demo</button>');
}
writeFileSync("dist/index.html",html);
