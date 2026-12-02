import { expect, test } from "bun:test";
import { nextStageIndex } from "./stage";

test("the next tab wraps from the last one back to the first", () => {
  expect(nextStageIndex(0, 4)).toBe(1);
  expect(nextStageIndex(2, 4)).toBe(3);
  expect(nextStageIndex(3, 4)).toBe(0);
});
