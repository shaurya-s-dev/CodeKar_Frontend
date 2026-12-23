import { chromium, expect } from "@playwright/test";
const browser = await chromium.launch({ channel: "msedge" });
const errors = [];
try {
  for (const [width, height] of [
    [1920, 1080],
    [1366, 768],
    [768, 1024],
    [390, 844],
  ])
    for (const theme of ["light", "dark"]) {
      const p = await browser.newPage({
        viewport: { width, height },
        reducedMotion: "reduce",
      });
      p.setDefaultTimeout(9000);
      p.on("pageerror", (e) => errors.push(e.message));
      p.on("request", (r) => {
        if (r.url().includes("/api/")) errors.push(r.url());
      });
      p.on("console", (m) => {
        if (m.type() === "error") errors.push(m.text());
      });
      await p.addInitScript(
        (t) => localStorage.setItem("codekar:theme", t),
        theme,
      );
      for (const [route, selector] of Object.entries({
        home: ".hero",
        signup: "#email-row",
        login: "#credentials",
        problems: "#library tbody",
        history: "#records",
        "metro/strings": ".station-link",
        dashboard: ".metrics",
        profile: ".awards",
        tournaments: "#extra form",
        battles: "#extra form",
        "problem/two-sum": "#monaco .view-lines",
      })) {
        await p.goto("http://127.0.0.1:8094/#" + route);
        await p.locator(selector).first().waitFor();
        await p.evaluate(() => document.fonts.ready);
        const extra = await p.evaluate(
          () => document.documentElement.scrollWidth - innerWidth,
        );
        if (extra > 0) errors.push([route, width, theme, extra]);
        if (route === "problems") {
          const head = await p
            .locator(".practice-table thead th")
            .first()
            .boundingBox();
          const row = await p.locator(".practice-row").first().boundingBox();
          expect(head.y + head.height).toBeLessThanOrEqual(row.y + 1);
        }
        if (route === "home") {
          await expect(
            p.getByText("Try a battle", { exact: true }),
          ).toHaveAttribute("href", "#battles");
          await p.screenshot({
            path: "checks/" + width + "-" + theme + "-landing.png",
            fullPage: true,
          });
        }
        if (route === "battles") {
          await p.getByText("Play a sample match").click();
          await p.locator(".battle-platforms").waitFor();
          expect(
            await p.evaluate(() => document.documentElement.scrollWidth),
          ).toBeLessThanOrEqual(width);
        }
      }
      await p.close();
      console.log(width, theme);
    }
  expect(errors).toEqual([]);
} finally {
  await browser.close();
}
