import { test, expect } from "vitest";
import { topicStamps } from "../src/Profile";

test("topic stamp is earned only when every problem in that topic is solved", () => {
  const catalog = [
    { slug: "a", title: "A", difficulty: "EASY" },
    { slug: "b", title: "B", difficulty: "EASY" },
    { slug: "c", title: "C", difficulty: "MEDIUM" },
  ];
  const topics = {
    a: { topic: "Arrays" },
    b: { topic: "Arrays" },
    c: { topic: "Trees" },
  };
  const partial = topicStamps(catalog, new Set(["a"]), topics);
  expect(partial.find((s) => s.topic === "Arrays")?.earned).toBe(false);
  expect(partial.find((s) => s.topic === "Trees")?.earned).toBe(false);

  const complete = topicStamps(catalog, new Set(["a", "b"]), topics);
  expect(complete.find((s) => s.topic === "Arrays")?.earned).toBe(true);
  expect(complete.find((s) => s.topic === "Trees")?.earned).toBe(false);
});
