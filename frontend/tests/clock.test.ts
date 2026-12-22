import { test, expect } from "vitest";
import { phaseForHour } from "../src/theme";

test("city clock maps hours to sunrise, day, sunset, and night", () => {
  expect(phaseForHour(5)).toBe("sunrise");
  expect(phaseForHour(7)).toBe("sunrise");
  expect(phaseForHour(8)).toBe("day");
  expect(phaseForHour(16)).toBe("day");
  expect(phaseForHour(17)).toBe("sunset");
  expect(phaseForHour(18)).toBe("sunset");
  expect(phaseForHour(19)).toBe("night");
  expect(phaseForHour(23)).toBe("night");
  expect(phaseForHour(0)).toBe("night");
  expect(phaseForHour(4)).toBe("night");
});
