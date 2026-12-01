import { expect, test } from "bun:test";
import { parseTheme, resolveDark } from "./theme";

test("an unknown appearance falls back to the system", () => {
  expect(parseTheme(null)).toBe("system");
  expect(parseTheme(undefined)).toBe("system");
  expect(parseTheme("sepia")).toBe("system");
  expect(parseTheme("light")).toBe("light");
  expect(parseTheme("dark")).toBe("dark");
});

test("light and dark override the device preference", () => {
  expect(resolveDark("light", true)).toBe(false);
  expect(resolveDark("dark", false)).toBe(true);
  expect(resolveDark("system", true)).toBe(true);
  expect(resolveDark("system", false)).toBe(false);
});
