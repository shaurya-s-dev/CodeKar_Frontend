import { build } from "esbuild";
import { copyFileSync, writeFileSync } from "node:fs";
import { bank } from "./arena/cases.mjs";
// Ship only the sample case, keeping the rest of the suite on the server.
const contracts = Object.fromEntries(
  Object.entries(bank).map(([slug, [topic, args, [[input, expected]]]]) => {
    const example =
      "solve(" +
      input.map((v) => JSON.stringify(v)).join(", ") +
      ") → " +
      JSON.stringify(expected);
    return [slug, { topic, args, example, input, expected }];
  }),
);
writeFileSync(
  "js/contracts.js",
  "export const contracts=" + JSON.stringify(contracts, null, 2) + ";\n",
);
await build({
  bundle: true,
  minify: true,
  format: "esm",
  outdir: "assets",
  entryPoints: { localRun: "src/runner.worker.ts" },
  define: { process: "undefined" },
  external: ["module"],
  legalComments: "eof",
});
await build({
  bundle: true,
  minify: true,
  format: "esm",
  outdir: "assets",
  loader: { ".ttf": "dataurl" },
  legalComments: "eof",
  entryPoints: {
    monaco: "src/monaco.js",
    editorWorker: "node_modules/monaco-editor/esm/vs/editor/editor.worker.js",
  },
});
for (const name of ["LICENSE", "ThirdPartyNotices.txt"])
  copyFileSync("node_modules/monaco-editor/" + name, "assets/" + name);
