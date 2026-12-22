import { test, expect } from "vitest";
import { draftKey } from "../src/drafts";
test("draft identities cannot collide", () => {
  expect(
    new Set([
      draftKey("guest", "two", "C"),
      draftKey("account:guest", "two", "C"),
      draftKey("guest", "two", "CPP"),
      draftKey("guest", "one", "C"),
    ]).size,
  ).toBe(4);
});
