import { expect, test } from "bun:test";
import { buttonVariants } from "./button";

test("primary and secondary are the Fluid Functionalism variants", () => {
  expect(buttonVariants({ variant: "primary" })).toContain("text-background");
  expect(buttonVariants({ variant: "secondary" })).toContain("text-foreground");
  expect(buttonVariants({ variant: "ghost" })).toContain("hover:text-foreground");
});
