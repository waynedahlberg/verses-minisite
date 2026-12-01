export const CONSENT_COOKIE = "cookie_consent";

/** Six months. Long enough to avoid nagging, short enough to ask again. */
export const CONSENT_MAX_AGE = 60 * 60 * 24 * 180;

export type ConsentChoice = "accepted" | "rejected";

export function consentCookie(choice: ConsentChoice, secure: boolean) {
  const securePart = secure ? "; Secure" : "";
  return `${CONSENT_COOKIE}=${choice}; Path=/; Max-Age=${CONSENT_MAX_AGE}; SameSite=Lax${securePart}`;
}

export function readConsent(cookieHeader: string): ConsentChoice | null {
  const match = cookieHeader.match(
    /(?:^|; )cookie_consent=(accepted|rejected)(?=;|$)/,
  );
  if (match?.[1] === "accepted" || match?.[1] === "rejected") return match[1];
  return null;
}

export function getConsent(): ConsentChoice | null {
  if (typeof document === "undefined") return null;
  return readConsent(document.cookie);
}

export function setConsent(choice: ConsentChoice) {
  const secure = window.location.protocol === "https:";
  document.cookie = consentCookie(choice, secure);
}

/** Optional cookies (analytics, marketing) are allowed only after an explicit accept. */
export function allowsOptionalCookies() {
  return getConsent() === "accepted";
}
