import { chromium, expect } from "@playwright/test";
import { randomUUID } from "node:crypto";
const base = "http://127.0.0.1:18094/";
const browser = await chromium.launch({ channel: "msedge" });
const run = randomUUID().slice(0, 7);
const errors = [];
async function user(i, page) {
  const p = page ?? (await browser.newPage({ reducedMotion: "reduce" }));
  p.setDefaultTimeout(18000);
  p.on("pageerror", (e) => errors.push(e.message));
  const name = "test" + run + i,
    password = randomUUID().slice(0, 18);
  await p.goto(base + "#signup");
  await p.fill("[name=username]", name);
  await p.fill("[name=email]", name + "@example.com");
  await p.fill("#password", password);
  await p.dblclick("#authenticate");
  await p.waitForURL("**/#login");
  await p.fill("[name=username]", name);
  await p.fill("#password", password);
  await p.click("#authenticate");
  await p.locator("#library tbody a").first().waitFor();
  return p;
}
async function start(players) {
  const size = players.length,
    route = size === 2 ? "battles" : "tournaments";
  const p = players[0];
  await Promise.all(players.map((page) => page.goto(base + "#" + route)));
  if (size > 2) {
    await p.fill("[name=title]", "Practice Cup");
    await p.selectOption("[name=size]", String(size));
  }
  await p.selectOption("[name=slug]", "two-sum");
  await p.selectOption("[name=minutes]", "5");
  await p.getByText("Create room →").click();
  const room = await p.locator(".matchHead code").innerText();
  for (const q of players.slice(1)) {
    await q.fill("[name=room]", room);
    await q.getByText("Join room →").click();
    await q.locator(".matchHead").waitFor();
  }
  await Promise.all(
    players.map((q) => q.locator(".battle-platforms").waitFor()),
  );
  console.log("started", size, new Date().toISOString());
}
async function editor(p, code) {
  await p.locator(".match a.primary").click();
  await p.locator("#monaco .view-line").first().click();
  await p.keyboard.press("Control+a");
  await p.keyboard.insertText(code);
  await expect(p.locator("#source")).toHaveValue(code);
  await p.click("#submit");
  await p.getByText(/tests passed\./).waitFor();
  return p.locator("#result").innerText();
}
if (process.argv[2] === "accounts") {
  try {
    const p = await user(11);
    await p.goto(base + "#history");
    await p.getByText(/No submissions yet/).waitFor();
    await p.goto(base + "#problem/two-sum");
    await p.locator("#monaco .view-line").first().click();
    await p.keyboard.press("Control+a");
    await p.keyboard.insertText("firstAccountDraft");
    await expect(p.locator("#source")).toHaveValue("firstAccountDraft");
    await p.click(".profile-trigger");
    await p.click("#logout");
    await p.waitForURL("**/#login");
    await user(12, p);
    await p.goto(base + "#problem/two-sum");
    await p.locator("#monaco .view-line").first().waitFor();
    await expect(p.locator("#source")).not.toHaveValue("firstAccountDraft");
    await p.goBack();
    await p.locator("#library tbody").waitFor();
    await p.route("**/api/problems", async (r) => {
      await new Promise((resolve) => setTimeout(resolve, 800));
      await r.continue();
    });
    await p.goto(base + "#history");
    await p.goto(base + "#problems");
    await p.getByText("Loading…").waitFor();
    await p.goto(base + "#history");
    await p.waitForTimeout(1100);
    await p.locator("#records").waitFor();
    await p.unroute("**/api/problems");
    await p.context().setOffline(true);
    await p.goto(base + "#problems");
    await p.locator("main [role=alert]").waitFor();
    await p.context().setOffline(false);
    await p.getByText("Retry").click();
    await p.locator("#library tbody").waitFor();
    await p.reload();
    await p.locator("#library tbody").waitFor();
    await expect(p.locator(".profile-trigger")).toContainText("Guest");
    await p.goto(base + "#problem/two-sum");
    await p.locator("#monaco .view-line").first().waitFor();
    await expect(p.locator("#source")).not.toHaveValue("firstAccountDraft");
    expect(errors).toEqual([]);
    console.log("account, navigation and outage checks passed");
  } finally {
    await browser.close();
  }
} else if (process.argv[2] === "brackets") {
  const solutions = {
    "two-sum":
      "function solve(a,t){for(let i=0;i<a.length;i++)for(let j=i+1;j<a.length;j++)if(a[i]+a[j]===t)return [i,j];return []}",
    "mirror-check":
      "function solve(s){return s===s.split('').reverse().join('')}",
    "coin-change":
      "function solve(c,n){let d=Array(n+1).fill(Infinity);d[0]=0;for(let i=1;i<=n;i++)for(let x of c)if(i>=x)d[i]=Math.min(d[i],d[i-x]+1);return isFinite(d[n])?d[n]:-1}",
  };
  try {
    const participants = [];
    for (let i = 0; i < 8; i++) participants.push(await user(i));
    for (const size of [4, 8]) {
      const players = participants.slice(0, size);
      await start(players);
      for (let step = 2; step <= size; step *= 2) {
        for (let i = 0; i < size; i += step) {
          const p = players[i];
          const expected = ["two-sum", "mirror-check", "coin-change"][
            Math.log2(step) - 1
          ];
          await expect(p.locator(".match a.primary")).toHaveAttribute(
            "href",
            "#problem/" + expected,
            { timeout: 12000 },
          );
          const slug = (
            await p.locator(".match a.primary").getAttribute("href")
          ).split("/")[1];
          console.log("round", step, i, slug);
          if (!solutions[slug]) throw Error("Unexpected problem");
          expect(await editor(p, solutions[slug])).toContain("ACCEPTED");
          await p.goto(base + "#tournaments");
        }
      }
      await players[0].getByText(/wins!/).waitFor();
      console.log(size, "complete");
      await Promise.all(players.map((p) => p.getByText("Leave view").click()));
    }
    expect(errors).toEqual([]);
  } finally {
    await browser.close();
  }
} else {
  try {
    const a = await user(0),
      b = await user(1);
    console.log("signed in");
    await start([a, b]);
    await a.getByText("Ask for help").click();
    await b.getByText(/Could I get a hint/).waitFor();
    await b.getByLabel("Message opponent").fill("Remember complements");
    await expect(a.getByText("Ask for help")).toBeDisabled();
    await expect(b.getByText("Send", { exact: true })).toBeDisabled();
    await b.getByLabel(/Send as a hint/).check();
    await b.getByText("Send", { exact: true }).click();
    await a.getByText(/Remember complements/).waitFor();
    console.log("hint delivered");
    await editor(a, "function solve(a,t){return [0,1]}");
    await editor(b, "function solve(a,t){return [1,2]}");
    await Promise.all(
      [a, b].map((p) => p.locator(".match-strip-actions button").click()),
    );
    await a.getByText("Post-match discussion").waitFor({ timeout: 325000 });
    await a.getByLabel("Message opponent").fill("Compare solutions");
    await a.getByText("Send", { exact: true }).click();
    await b.getByText(/Compare solutions/).waitFor();
    console.log("timer and thread passed");
    expect(errors).toEqual([]);
  } finally {
    await browser.close();
  }
}
