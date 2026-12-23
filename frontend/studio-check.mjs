import { chromium, expect } from "@playwright/test";
import { randomUUID } from "node:crypto";
const browser = await chromium.launch({ channel: "msedge" });
const base = "http://127.0.0.1:18094/";
const errors = [];
try {
  const p = await browser.newPage({ reducedMotion: "reduce" });
  p.setDefaultTimeout(15000);
  const calls = [];
  p.on("pageerror", (e) => errors.push(e.message));
  p.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  p.on("request", (r) => {
    if (r.url().includes("/api/")) calls.push(r.url());
  });
  const go = (path) => p.goto(base + "#" + path);
  async function write(code) {
    await p.locator("#monaco .view-line").first().click();
    await p.keyboard.press("Control+a");
    await p.keyboard.insertText(code);
    await expect(p.locator("#source")).toHaveValue(code);
  }
  const button = (name) => p.getByRole("button", { name, exact: true });
  await go("problem/two-sum");
  await write("function solve(a,t){return a[0]+t}");
  await button("Custom input").click();
  await p.fill("#custom-input", "[[20,21],22]");
  await p.click("#run");
  await p.getByText("42", { exact: true }).waitFor();
  await expect(p.locator("#result")).toContainText("Custom run");
  await expect(p.locator(".case-grid")).not.toContainText("Expected");
  await button("Custom input").click();
  await p.fill("#custom-input", "[1]");
  await p.click("#run");
  await expect(p.locator("#result")).toContainText("Expected 2");
  await button("Test cases").click();
  await p.click("#run");
  await p.getByText("11", { exact: true }).waitFor();
  await p.selectOption("#lang", "CPP");
  await p.click("#run");
  await expect(p.locator("#result")).toContainText("JavaScript only");
  expect(calls).toEqual([]);
  const name = "studio" + randomUUID().slice(0, 7),
    secret = randomUUID().slice(0, 16);
  await go("signup");
  await p.fill("[name=username]", name);
  await p.fill("[name=email]", name + "@example.com");
  await p.fill("#password", secret);
  await p.click("#authenticate");
  await p.waitForURL("**/#login");
  await p.fill("[name=username]", name);
  await p.fill("#password", secret);
  await p.click("#authenticate");
  await p.locator("#library tbody a").first().waitFor();
  await go("problem/two-sum");
  const solution =
    "function solve(a,t){const map=new Map();for(let i=0;i<a.length;i++){if(map.has(t-a[i]))return [map.get(t-a[i]),i];map.set(a[i],i)}return []}";
  await write(solution);
  const count = calls.length;
  await p.click("#run");
  await p.getByText("Sample run · ungraded").waitFor();
  expect(calls.length).toEqual(count);
  await p.click("#submit");
  await expect(p.locator("#result")).toContainText("ACCEPTED", {
    timeout: 15000,
  });
  await expect(
    p.getByRole("progressbar", { name: "Tests passed" }),
  ).toHaveAttribute("value", "4");
  await button("Speed check").click();
  const before = calls.length;
  await button("Run speed check").click();
  await p.locator(".speed-table tbody tr").first().waitFor();
  expect(calls.length).toEqual(before);
  await expect(p.locator(".speed-table tbody tr")).toHaveCount(5);
  await write("function solve(){return []}");
  await expect(button("Run speed check")).toBeDisabled();
  await expect(p.locator(".speed-table")).toHaveCount(0);
  await p.evaluate(
    (owner) =>
      sessionStorage.setItem(
        "codekar:personal:" + JSON.stringify(["account:" + owner, "review"]),
        "two-sum",
      ),
    name,
  );
  await go("problems");
  await p.locator("#library tbody a").first().waitFor();
  await go("problem/two-sum");
  await p.getByText(/Review mode ·/).waitFor();
  await write(solution);
  await p.click("#submit");
  await button("Restore original draft").waitFor();
  await expect(p.locator("#source")).toHaveValue(solution);
  await write(solution + " // after review");
  await p
    .getByText("Review draft saved separately.")
    .waitFor({ state: "attached" });
  await button("Restore original draft").click();
  await expect(p.locator("#source")).toHaveValue("function solve(){return []}");
  await button("Open review draft").click();
  await expect(p.locator("#source")).toHaveValue(solution + " // after review");
  await p.click(".profile-trigger");
  await p.getByRole("button", { name: /Settings/ }).click();
  await p.getByLabel(/Clear my drafts/).check();
  p.once("dialog", (d) => d.accept());
  await p.click("#logout");
  await p.waitForURL("**/#login");
  expect(
    await p.evaluate(
      (name) =>
        Object.keys(localStorage).filter((k) => k.includes("account:" + name)),
      name,
    ),
  ).toEqual([]);
  expect(errors).toEqual([]);
  console.log(
    "Local samples, custom input, no accidental submissions, benchmark, review, cleanup passed",
  );
} finally {
  await browser.close();
}
