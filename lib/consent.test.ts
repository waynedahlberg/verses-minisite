import { describe, expect, test } from "bun:test";
import {
  CONSENT_MAX_AGE,
  allowsOptionalCookies,
  consentCookie,
  readConsent,
} from "./consent";

describe("consent cookie", () => {
  test("records an explicit accept", () => {
    const value = consentCookie("accepted", false);
    expect(value).toContain("cookie_consent=accepted");
    expect(value).toContain("Path=/");
    expect(value).toContain(`Max-Age=${CONSENT_MAX_AGE}`);
    expect(value).toContain("SameSite=Lax");
    expect(value).not.toContain("Secure");
    expect(readConsent(value.split(";")[0] ?? "")).toBe("accepted");
  });

  test("records an explicit reject and keeps the cookie essential-only", () => {
    const value = consentCookie("rejected", true);
    expect(value).toContain("cookie_consent=rejected");
    expect(value).toContain("Secure");
    expect(readConsent("cookie_consent=rejected")).toBe("rejected");
  });

  test("ignores a missing or unknown choice", () => {
    expect(readConsent("")).toBeNull();
    expect(readConsent("cookie_consent=maybe")).toBeNull();
    expect(readConsent("other=1; cookie_consent=accepted")).toBe("accepted");
  });

  test("optional cookies stay off until the document says accepted", () => {
    const previous = globalThis.document;
    Object.defineProperty(globalThis, "document", {
      configurable: true,
      value: { cookie: "cookie_consent=rejected" },
    });
    expect(allowsOptionalCookies()).toBe(false);

    Object.defineProperty(globalThis, "document", {
      configurable: true,
      value: { cookie: "cookie_consent=accepted" },
    });
    expect(allowsOptionalCookies()).toBe(true);

    if (previous === undefined) {
      Reflect.deleteProperty(globalThis, "document");
    } else {
      Object.defineProperty(globalThis, "document", {
        configurable: true,
        value: previous,
      });
    }
  });
});
