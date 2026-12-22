import { test, expect } from "vitest";
import { readFileSync } from "node:fs";
test("Spring index uses only public script and stylesheet paths", () => {
  const html = readFileSync("index.html", "utf8");
  expect(html).toContain('href="css/site.css"');
  expect(html).toMatch(/src="js\/(script|arena)\.js"/);
  expect(html).not.toContain("monaco.js");
});

test("retired controller is absent from the production entry", () => {
  expect(readFileSync("index.html", "utf8")).toContain('src="js/arena.js"');
  expect(readFileSync("index.html", "utf8")).not.toContain("js/script.js");
});
