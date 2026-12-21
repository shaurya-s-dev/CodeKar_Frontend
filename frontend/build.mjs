import {build} from "esbuild";
import {copyFileSync} from "node:fs";
await build({bundle:true,minify:true,format:"esm",outdir:"assets",loader:{".ttf":"dataurl"},legalComments:"eof",
    entryPoints:{monaco:"src/monaco.js",editorWorker:"node_modules/monaco-editor/esm/vs/editor/editor.worker.js"}});
for(const name of ["LICENSE","ThirdPartyNotices.txt"])copyFileSync("node_modules/monaco-editor/"+name,"assets/"+name);
