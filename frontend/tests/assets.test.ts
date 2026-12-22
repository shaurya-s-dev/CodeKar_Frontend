import { test, expect } from "vitest";
import { readFileSync, readdirSync } from "node:fs";

test("frontend sources only reference webp raster assets", () => {
  const files = [
    ...readdirSync("src")
      .filter((f) => /\.(ts|tsx|js)$/.test(f))
      .map((f) => "src/" + f),
    "css/guest.css",
    "css/style.css",
  ];
  for (const file of files) {
    const text = readFileSync(file, "utf8");
    expect(text).not.toMatch(/assets\/[^"'`\s]+\.(png|jpe?g)\b/i);
  }
});

test("Scene only renders one theme image at a time", () => {
  const scene = readFileSync("src/Scene.tsx", "utf8");
  const guide = readFileSync("src/Guide.tsx", "utf8");
  expect(scene).toContain("useActiveTheme");
  expect(scene).toContain("midnight-clean.webp");
  expect(scene).toContain("sunrise.webp");
  expect(scene).not.toContain('className="day" src=');
  expect(guide).not.toContain('["dark", "light"]');
});
