import { chromium, expect } from "@playwright/test";
const browser = await chromium.launch({ channel: "msedge" });
try {
  const page = await browser.newPage();
  page.setDefaultTimeout(6000);
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e)));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  page.on("request", (r) => {
    if (r.url().includes("/api/")) errors.push(r.url());
  });
  const base = "http://127.0.0.1:8094/";
  await page.addInitScript(() => {
    if (!localStorage.getItem("codekar:theme"))
      localStorage.setItem("codekar:theme", "dark");
  });
  const response = await page.goto(base + "#home");
  expect(response.headers()["content-security-policy"]).toContain(
    "script-src 'self'",
  );
  const start = page.locator(".hero .btn-primary");
  await start.focus();
  await expect(page.locator(".robot-gaze")).toHaveCSS("opacity", "1");
  await page.click("#motion-toggle");
  await start.hover();
  await expect(page.locator(".robot-gaze")).toHaveCSS("opacity", "0");
  await page.click("#motion-toggle");
  await page.click("#theme");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await page.waitForTimeout(700);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.click("#theme");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.setViewportSize({ width: 390, height: 844 });
  await page.focus(".mobile-toggle");
  await page.keyboard.press("Enter");
  await page.keyboard.press("Escape");
  await expect(page.locator(".mobile-toggle")).toBeFocused();
  for (const [route, selector] of Object.entries({
    login: ".google:disabled",
    signup: "#email-row",
    problems: 'a[href="#problem/two-sum"]',
    dashboard: ".metrics",
    profile: ".awards",
    battles: "#extra form",
    tournaments: "#extra form",
    history: "#records",
    "problem/two-sum": "#monaco .view-lines",
  })) {
    await page.goto(base + "#" + route);
    await page.locator(selector).first().waitFor();
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(390);
  }
  await page.locator("#lang").selectOption("CPP");
  await page.locator("#monaco .view-lines").waitFor();
  await page.locator(".mobile-tabs button").first().click();
  await page.getByRole("button", { name: "Submissions", exact: true }).click();
  await page.locator("#studio #records").waitFor();
  await page.goto(base + "#problems");
  await page.getByRole("searchbox").fill("no-such-problem");
  await page.getByText(/No matching problems/).waitFor();
  await page.getByText("Clear all").click();
  await page.getByLabel("Filter by difficulty").selectOption("EASY");
  await expect(page.locator("#library tbody tr").first()).toBeVisible();
  await expect(page.locator("#library tbody")).not.toContainText(/Hard|Medium/);
  await expect(page.locator("#library tbody .HARD")).toHaveCount(0);
  await page.goto(base + "#battles");
  await page.getByText("Play a sample match").click();
  await page.getByText("Ask for help").dblclick();
  await expect(page.getByText(/Could I get a hint/)).toHaveCount(1);
  await page.getByText(/Compare characters/).waitFor();
  await page.locator(".battle-platforms summary").last().click();
  await page
    .getByText(/Sample badges/)
    .last()
    .waitFor();
  await page.locator(".match a.primary").click();
  await page.locator("#monaco .view-lines").waitFor();
  await page.click("#submit");
  await page.locator(".mobile-tabs button").first().click();
  await page.locator(".match-strip-actions button").click();
  await page.getByText("Post-match discussion").waitFor();
  await page.getByLabel("Message opponent").fill("Two pointers");
  await page.getByRole("button", { name: "Send", exact: true }).click();
  await page.getByText(/Two pointers/).waitFor();
  await page.goto(base + "#battles");
  await page.getByText("Leave view").click();
  await page.getByText(/Rooftop duel/).waitFor();
  await page.goto(base + "#tournaments");
  for (const [event, count] of [
    ["Weekly Sprint", 2],
    ["Monthly Masters", 4],
  ]) {
    await page.getByText(event, { exact: false }).first().click();
    await expect(page.locator(".bracket p")).toHaveCount(count);
    await page.getByText("Leave view").click();
  }
  await page.goto(base + "#history");
  await page.getByLabel("Verdict filter").selectOption("UNGRADED");
  await page.locator("#records tbody button").first().click();
  await page.locator("#records pre").waitFor();
  await page.goto(base + "#problem/two-sum");
  await page.locator("#monaco .view-lines").waitFor();
  await page.locator("#monaco .view-line").first().click();
  await page.keyboard.press("Control+a");
  await page.keyboard.insertText("draftMarker");
  await page.getByText("Draft saved locally.").waitFor();
  await page.locator("#lang").selectOption("PYTHON");
  await expect(page.locator("#source")).not.toHaveValue("draftMarker");
  await page.reload();
  await expect(page.locator("#source")).toHaveValue("draftMarker");
  await page.click(".profile-trigger");
  page.once("dialog", (d) => d.accept());
  await page.click("#logout");
  await page.locator(".hero-title").waitFor();
  await expect(page.locator(".profile-trigger")).toContainText("Account");
  await page.goto(base + "#login");
  await expect(page.locator(".google")).toBeDisabled();
  await page.getByRole("button", { name: "Show password" }).click();
  await expect(page.locator("#password")).toHaveAttribute("type", "text");
  await page.goto(base + "#home");
  await page.setViewportSize({ width: 320, height: 720 });
  await page.locator(".guide footer").scrollIntoViewIfNeeded();
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth),
  ).toBeLessThanOrEqual(320);
  await page.getByText("Is code really judged?").click();
  await page.getByText(/Local accounts can run/).waitFor();
  await page.setViewportSize({ width: 1366, height: 768 });
  await page.goto(base + "#problems");
  await page.locator("#library tbody a").first().waitFor();
  await expect(page.locator("#library aside.practice-sidebar")).toBeVisible();
  await expect(
    page.locator("#library button").filter({ hasText: "Filters" }),
  ).toBeHidden();
  await page.goto(base + "#history");
  await expect(page.locator("#records thead")).toBeVisible();
  await page.setViewportSize({ width: 390, height: 844 });
  await expect(page.locator("#records tbody tr").first()).toHaveCSS(
    "display",
    "grid",
  );
  await page.goto(base + "#home");
  await page.locator(".departure").focus();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#problem\/two-sum$/);
  await page.locator("#monaco .view-lines").waitFor();
  expect(errors).toEqual([]);
} finally {
  await browser.close();
}
