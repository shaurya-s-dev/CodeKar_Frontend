import { test, expect } from "vitest";
import { draftKey, personalKey, belongsTo } from "../src/drafts";
import { parseInputs } from "../src/localRun";
test("storage cleanup matches the exact owner across all personal records", () => {
  const owner = "account:dev";
  for (const key of [
    draftKey(owner, "two-sum", "JS"),
    draftKey(owner, "two-sum", "JS", true),
    personalKey(owner, "review"),
    personalKey(owner, "bookmarks"),
    personalKey(owner, "last"),
    "codekar:revision:" + owner,
  ]) {
    expect(belongsTo(key, owner)).toBe(true);
    for (const other of ["guest", "account:d", "account:dev2"])
      expect(belongsTo(key, other)).toBe(false);
  }
  expect(draftKey(owner, "two-sum", "JS", true)).not.toBe(
    draftKey(owner, "two-sum", "JS"),
  );
  expect(belongsTo("codekar:theme", owner)).toBe(false);
});
test("custom input is an argument array with the signature's arity", () => {
  expect(parseInputs("[[5,6],11]", 2)).toEqual([[5, 6], 11]);
  for (const bad of [
    "",
    "null",
    "{}",
    "[[5,6]]",
    "[5,6,11]",
    " ".repeat(50001),
  ])
    expect(() => parseInputs(bad, 2)).toThrow();
});
