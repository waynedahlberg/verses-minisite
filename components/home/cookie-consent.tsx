"use client";

import { useState } from "react";

export function CookieConsent() {
  const [visible, setVisible] = useState(true);
  if (!visible) return null;

  return (
    <section
      aria-label="Cookie consent"
      className="fixed inset-x-4 bottom-4 z-50 flex flex-col gap-3 rounded-2xl bg-primary p-4 text-sm text-primary shadow-lg ring-1 ring-neutral-950/10 sm:left-auto sm:w-80"
    >
      <p>A short note about cookies and how this site uses them.</p>
      <div className="flex justify-end gap-2">
        <button
          type="button"
          onClick={() => setVisible(false)}
          className="inline-flex h-8 cursor-pointer items-center rounded-full bg-neutral-950/8 px-3.5 font-medium transition-colors hover:bg-neutral-950/12 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-400"
        >
          Reject
        </button>
        <button
          type="button"
          onClick={() => setVisible(false)}
          className="inline-flex h-8 cursor-pointer items-center rounded-full bg-primary-solid px-3.5 font-medium text-white transition-colors hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-400"
        >
          Accept
        </button>
      </div>
    </section>
  );
}
