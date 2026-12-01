import { expect, test } from "bun:test";
import { canSend, isEmailValid, messageState, MESSAGE_MAX } from "./contact-form";

test("message counter stays valid through the limit and flags anything past it", () => {
  expect(messageState("")).toEqual({ count: 0, over: false });
  expect(messageState("a".repeat(MESSAGE_MAX))).toEqual({
    count: MESSAGE_MAX,
    over: false,
  });
  expect(messageState("a".repeat(MESSAGE_MAX + 1)).over).toBe(true);
});

test("email is optional and must be a real address when it is filled in", () => {
  expect(isEmailValid("")).toBe(true);
  expect(isEmailValid("  ")).toBe(true);
  expect(isEmailValid("wayne@example.com")).toBe(true);
  expect(isEmailValid("not-an-email")).toBe(false);
});

test("send requires a topic and a message inside the limit", () => {
  const ready = {
    topic: "issue",
    email: "",
    message: "The stage does not switch.",
  };
  expect(canSend(ready)).toBe(true);
  expect(canSend({ ...ready, topic: "" })).toBe(false);
  expect(canSend({ ...ready, message: "   " })).toBe(false);
  expect(canSend({ ...ready, message: "a".repeat(MESSAGE_MAX + 1) })).toBe(false);
  expect(canSend({ ...ready, email: "nope" })).toBe(false);
});
