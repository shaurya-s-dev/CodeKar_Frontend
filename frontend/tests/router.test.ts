import { test, expect } from "vitest";
import { parseHash } from "../src/router";
test("recognises deep links and rejects malformed slugs", () => {
  expect(parseHash("#problems")).toBe("problems");
  expect(parseHash("#problem/two-sum")).toBe("problem/two-sum");
  for (const hash of ["#problem/", "#problem/../user", "#studio", "#unknown"])
    expect(parseHash(hash)).toBe("home");
});
