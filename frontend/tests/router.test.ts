import { test, expect } from "vitest";
import { parseHash, stationFor, topicPaths } from "../src/router";
test("recognises deep links and rejects malformed slugs", () => {
  expect(parseHash("#problems")).toBe("problems");
  expect(parseHash("#problem/two-sum")).toBe("problem/two-sum");
  for (const hash of ["#problem/", "#problem/../user", "#studio", "#unknown"])
    expect(parseHash(hash)).toBe("home");
});
test("topic paths open their own station and reject unknown stations", () => {
  for (const [slug, name] of Object.entries(topicPaths))
    expect(stationFor(parseHash("#metro/" + slug))).toBe(name);
  expect(parseHash("#metro/unknown")).toBe("home");
});
