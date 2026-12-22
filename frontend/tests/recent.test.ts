import { test, expect } from "vitest";
import { remember } from "../src/types";
test("polls update the latest result without duplicating rooms", () => {
  const room = { code: "12345678", size: 2 };
  expect(remember([room], { ...room, finished: true })).toEqual([
    { ...room, finished: true },
  ]);
});
