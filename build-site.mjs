import {cpSync, readFileSync, writeFileSync, mkdirSync} from "node:fs";

mkdirSync("dist", {recursive:true});
for (const folder of ["assets","css","js"]) {
    cpSync("frontend/"+folder,"dist/"+folder,{recursive:true});
}
let html = readFileSync("frontend/index.html","utf8");
if (!process.env.CODEKAR_API_ORIGIN) {
    html = html.replace('<form method="post" id="credentials">','<p role="status">Preview only. Account access and practice require the CodeKar server.</p><form hidden method="post" id="credentials">')
        .replace('<p id="intro">','<p hidden id="intro">');
}
writeFileSync("dist/index.html",html);
