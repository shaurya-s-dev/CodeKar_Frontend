import { chromium, expect } from "@playwright/test";
const browser = await chromium.launch({ channel: "msedge" });
try {
  for (const width of [1366, 390]) {
    const page = await browser.newPage({
      viewport: { width, height: 800 },
      reducedMotion: "reduce",
    });
    page.setDefaultTimeout(5000);
    const errors = [];
    page.on("pageerror", (e) => {
      console.log(e.message);
      errors.push(e.message);
    });
    page.on("request", (r) => {
      if (r.url().includes("/api/")) errors.push(r.url());
    });
    await page.goto("http://127.0.0.1:8094/#home");
    await page.locator('.metro-chips a[href="#metro/trees"]').click();
    await expect(page.locator(".metro-grid section[aria-live] h2")).toHaveText(
      "Trees",
    );
    await page.goto("http://127.0.0.1:8094/#problems");
    await expect(page.getByText("Suggested starting point")).toBeVisible();
    await page.locator('a[href="#metro"]').click();
    await page.locator(".rail button").filter({ hasText: "Strings" }).click();
    await page
      .locator(".station-link")
      .filter({ hasText: "Mirror Check" })
      .click();
    await page.locator(".studio-bar").waitFor();
    if (width === 1366) await page.locator(".monaco-editor").first().waitFor();
    await page.waitForTimeout(450);

    await page.getByText("Zen", { exact: true }).click();
    await expect(page.locator(".shell")).toBeHidden();
    await page.getByText("Rubber Duck").first().click();
    await page.getByLabel("Your explanation").fill("Try two pointers");
    await page.getByText("Next question").click();
    await page.getByText("Back", { exact: true }).click();
    await expect(page.getByLabel("Your explanation")).toHaveValue(
      "Try two pointers",
    );
    await page.keyboard.press("Escape");
    await page.keyboard.press("Control+k");
    await expect(page.getByRole("dialog")).toBeVisible();
    await page.keyboard.press("Escape");
    await page.getByText("Exit Zen").click();
    await page.keyboard.press("Control+k");
    await page
      .getByRole("combobox", { name: "Search pages and problems" })
      .fill("two sum");
    await page.keyboard.press("Enter");
    await expect(page.locator("#title")).toHaveText("Two Sum");
    await page.goto("http://127.0.0.1:8094/#problems");
    await expect(
      page.getByRole("button", {
        name: /Continue where you left off.*Two Sum/,
      }),
    ).toBeVisible();
    await page.goto("http://127.0.0.1:8094/#history");
    await page.getByLabel("Find problem").fill("no such item");
    await page.getByText("Clear filters", { exact: true }).click();
    await expect(page.locator("#records tbody tr").first()).toBeVisible();
    expect(errors).toEqual([]);
    console.log(width, "passed");
  }
} finally {
  await browser.close();
}
