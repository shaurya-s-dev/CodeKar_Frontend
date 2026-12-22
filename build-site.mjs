import { execSync } from "node:child_process";
import { cpSync, readFileSync, writeFileSync, mkdirSync, rmSync } from "node:fs";

execSync("npm ci && npm run build", { cwd: "frontend", stdio: "inherit" });
rmSync("dist", { recursive: true, force: true });
mkdirSync("dist", { recursive: true });
for (const folder of ["assets", "css", "js"]) {
  cpSync("frontend/" + folder, "dist/" + folder, { recursive: true });
}
const html = readFileSync("frontend/index.html", "utf8");
writeFileSync(
  "dist/index.html",
  process.env.CODEKAR_API_ORIGIN
    ? html
    : html.replace('<html lang="en">', '<html lang="en" data-preview="true">'),
);
