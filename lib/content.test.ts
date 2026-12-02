import { expect, test } from "bun:test";
import { formatDisplayDate, isListed, parseContentMeta } from "./content-meta";

test("ISO dates format without constructing Date", () => {
  expect(formatDisplayDate("2026-03-12")).toBe("March 12, 2026");
  expect(formatDisplayDate("2025-12-04")).toBe("December 4, 2025");
});

test("drafts stay off the public list and show in development", () => {
  expect(isListed({}, "production")).toBe(true);
  expect(isListed({ draft: false }, "production")).toBe(true);
  expect(isListed({ draft: true }, "production")).toBe(false);
  expect(isListed({ draft: true }, "development")).toBe(true);
});

test("frontmatter requires a title and an ISO date", () => {
  expect(() => parseContentMeta({}, "demo")).toThrow(/title/);
  expect(() => parseContentMeta({ title: "Hello" }, "demo")).toThrow(/date/);
  expect(
    parseContentMeta(
      {
        title: "From YAML",
        date: new Date("2026-03-04T00:00:00.000Z"),
      },
      "yaml-date",
    ).date,
  ).toBe("2026-03-04");
  expect(
    parseContentMeta(
      {
        title: "Hello",
        date: "2026-03-12",
        summary: "A note.",
        draft: true,
        cover: "./cover.jpg",
      },
      "hello",
    ),
  ).toEqual({
    title: "Hello",
    date: "2026-03-12",
    summary: "A note.",
    category: undefined,
    kicker: undefined,
    updated: undefined,
    draft: true,
    cover: "./cover.jpg",
  });
});
