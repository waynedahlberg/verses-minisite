"use client";

import { useEffect, useId, useRef, useState } from "react";
import Image from "next/image";

const command = "npx example add your-org/app --name sample";

function CopyIcon() {
  return (
    <svg viewBox="0 0 16 16" className="size-3.5" aria-hidden="true">
      <rect
        x="5.5"
        y="5.5"
        width="8"
        height="8"
        rx="1.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <path
        d="M4.5 10.5H3.8A1.3 1.3 0 0 1 2.5 9.2V3.8A1.3 1.3 0 0 1 3.8 2.5h5.4a1.3 1.3 0 0 1 1.3 1.3V4.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

function InfoIcon() {
  return (
    <svg viewBox="0 0 16 16" className="size-3.5" aria-hidden="true">
      <circle
        cx="8"
        cy="8"
        r="6.25"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <path
        d="M8 7.2V11"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <circle cx="8" cy="5.1" r="0.7" fill="currentColor" />
    </svg>
  );
}

export function Intro() {
  const [copied, setCopied] = useState(false);
  const [open, setOpen] = useState(false);
  const sponsorRef = useRef<HTMLDivElement>(null);
  const titleId = useId();

  useEffect(() => {
    if (!copied) return;
    const timeout = window.setTimeout(() => setCopied(false), 1600);
    return () => window.clearTimeout(timeout);
  }, [copied]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const onPointer = (event: PointerEvent) => {
      if (!sponsorRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  async function copyCommand() {
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);
      return;
    } catch {
      // The clipboard API rejects when the document is not focused.
    }

    const area = document.createElement("textarea");
    area.value = command;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.left = "-9999px";
    document.body.append(area);
    area.select();
    const copiedCommand = document.execCommand("copy");
    area.remove();
    setCopied(copiedCommand);
  }

  return (
    <section className="flex animate-none! flex-col gap-10">
      <div className="flex flex-col gap-6">
        <Image
          src="/images/app-icon-27-1024.png"
          alt="Verses"
          width={80}
          height={80}
          priority
          className="size-20"
        />
        <h1 className="font-display text-[clamp(2.25rem,5vw,3.75rem)] leading-tight tracking-tight font-bold">
          <span className="block">Read the Scriptures</span>
          <span className="block">Every Day</span>
        </h1>
      </div>
      <div className="reveal-items">
        <div className="flex flex-col gap-10">
          <p className="max-w-md text-lg leading-relaxed">
            The goal of Verses is to help you spend time in the Scriptures every day. Read quietly, listen on the go, and keep your place as progress toward a reading goal.
          </p>
          <div className="mt-2 flex max-w-135 items-center gap-2 rounded-full bg-muted p-1.5 pl-5 text-sm shadow-sm">
            <code className="min-w-0 flex-1 truncate py-2 font-mono font-semibold tracking-tight">
              <span className="opacity-40 select-none">$ </span>
              <span className="text-brand-secondary">npx</span>
              <span> example add </span>
              <span className="text-emerald-700 dark:text-emerald-400">your-org/app</span>
              <span className="text-sky-700 dark:text-sky-400"> --name </span>
              <span className="text-emerald-700 dark:text-emerald-400">sample</span>
            </code>
            <button
              type="button"
              onClick={copyCommand}
              className="inline-flex h-9 shrink-0 cursor-pointer items-center gap-1.5 rounded-full bg-background px-3.5 font-medium transition-colors hover:bg-[color-mix(in_oklab,var(--background),var(--foreground)_6%)] focus-visible:outline-2 focus-visible:outline-ring"
            >
              <CopyIcon />
              {copied ? "Copied" : "Copy"}
            </button>
          </div>
          <p className="-mb-9 text-sm opacity-50">
            A quieter line of helper text.
          </p>
          <div className="flex items-baseline gap-1.25">
            <span className="text-sm opacity-50">Not affiliated with</span>
            <span ref={sponsorRef} className="relative">
              <span className="font-semibold text-sm opacity-65">
                The Church of Jesus Christ of Latter-day Saints.{' '}
                <span className="text-xs opacity-50">
              <InfoIcon />
                </span>
              </span>
              {open ? (
                <div
                  role="dialog"
                  aria-labelledby={titleId}
                  className="absolute bottom-full left-1/2 z-20 mb-3 w-80 origin-bottom -translate-x-1/2 scale-100 rounded-2xl bg-foreground/80 p-4 text-sm leading-relaxed text-background opacity-100 shadow-lg backdrop-blur-md transition-[scale,opacity] duration-150 ease-out starting:scale-95 starting:opacity-0"
                >
                  <h2 id={titleId} className="font-semibold">
                    This spot is open
                  </h2>
                  <p className="mt-1 opacity-70">
                    A short explanation of what this label means when someone
                    opens it.
                  </p>
                </div>
              ) : null}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
