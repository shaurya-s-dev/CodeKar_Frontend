import { execFileSync } from "node:child_process";
import { unlinkSync } from "node:fs";
import { chromium } from "@playwright/test";
const browser = await chromium.launch({ channel: "msedge" });
try {
  for (const theme of ["dark", "light"]) {
    const page = await browser.newPage({
      viewport: { width: 1100, height: 740 },
      reducedMotion: "reduce",
    });
    page.setDefaultTimeout(7000);
    await page.addInitScript(
      (t) => localStorage.setItem("codekar:theme", t),
      theme,
    );
    const base = "http://127.0.0.1:8094/";
    const shot = async (name) => {
      await page.evaluate(() => document.fonts.ready);
      const tmp = "assets/" + name + "-" + theme + ".tmp.png";
      const out = "assets/" + name + "-" + theme + ".webp";
      await page.screenshot({ path: tmp });
      execFileSync("python", [
        "-c",
        `from PIL import Image; Image.open(${JSON.stringify(tmp)}).save(${JSON.stringify(out)}, 'WEBP', quality=88, method=6)`,
      ]);
      unlinkSync(tmp);
    };
    await page.goto(base + "#problems");
    await page.locator("#library tbody a").first().waitFor();
    await shot("practice");
    await page.goto(base + "#battles");
    await page.getByLabel("Room code").fill("CAFE2026");
    await page.getByText("Join room →").click();
    await page.locator(".battle-platforms").waitFor();
    await shot("compete");
    await page.getByText("Ask for help").click();
    await page.getByText(/Compare characters/).waitFor();
    await page
      .locator(".messages")
      .evaluate((el) => el.scrollIntoView({ block: "center" }));
    await shot("collaborate");
    await page.close();
  }
} finally {
  await browser.close();
}
