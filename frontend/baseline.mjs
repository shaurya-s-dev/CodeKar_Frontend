import { chromium } from "@playwright/test";
import assert from "node:assert/strict";

const base = "http://127.0.0.1:8094/";
const folder = process.argv[2] || "baseline";
const browser = await chromium.launch({ channel: "msedge" });
const errors = [];
try {
  for (const [width, height, theme] of [
    [1366, 768, "dark"],
    [1366, 768, "light"],
    [390, 844, "dark"],
    [390, 844, "light"],
  ]) {
    const page = await browser.newPage({
      viewport: { width, height },
      reducedMotion: "reduce",
      timezoneId: "UTC",
    });
    page.setDefaultTimeout(6000);
    page.on("pageerror", (e) => errors.push(String(e)));
    page.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text());
    });
    page.on("request", (r) => {
      if (r.url().includes("/api/")) errors.push(r.url());
    });
    await page.clock.setFixedTime(new Date("2026-12-20T12:00:00Z"));
    await page.addInitScript((t) => {
      localStorage.setItem("codekar:theme", t);
      Math.random = () => 0.42;
      Object.defineProperty(crypto, "randomUUID", {
        value: () => "cafe2026-0000-4000-8000-000000000001",
      });
    }, theme);
    const response = await page.goto(base + "#home");
    assert.match(
      response.headers()["content-security-policy"],
      /script-src 'self'/,
    );
    const capture = async (name, selector) => {
      await page.locator(selector).first().waitFor();
      await page.evaluate(() => document.fonts.ready);
      assert(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        name + " overflow " + width,
      );
      await page.screenshot({
        path: folder + "/" + width + "-" + theme + "-" + name + ".png",
        animations: "disabled",
        caret: "hide",
      });
    };
    for (const [path, selector] of Object.entries({
      home: ".hero-title",
      login: "#credentials",
      signup: "#email-row",
      problems: 'a[href="#problem/two-sum"]',
      dashboard: ".metrics",
      profile: ".awards",
      history: "#records",
      battles: "#extra form",
      tournaments: "#extra form",
      "problem/two-sum": "#monaco .view-lines",
    })) {
      if (path === "problem/two-sum")
        assert(
          !(await page.evaluate(() =>
            performance
              .getEntriesByType("resource")
              .some((r) => r.name.endsWith("/monaco.js")),
          )),
        );
      await page.goto(base + "#" + path);
      await capture(path.split("/")[0], selector);
      if (path === "battles") {
        await page.getByText("Play a sample match").click();
        await capture("room", ".battle-platforms");
      }
    }
    await page.close();
    console.log(width, theme, "captured");
  }
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
