"use client";

import { useEffect, useId, useRef, useState } from "react";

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
  const [shown, setShown] = useState(false);
  const sponsorRef = useRef<HTMLDivElement>(null);
  const titleId = useId();

  useEffect(() => {
    if (!copied) return;
    const timeout = window.setTimeout(() => setCopied(false), 1600);
    return () => window.clearTimeout(timeout);
  }, [copied]);

  useEffect(() => {
    if (!open) return;
    const frame = window.requestAnimationFrame(() => setShown(true));
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const onPointer = (event: PointerEvent) => {
      if (!sponsorRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      window.cancelAnimationFrame(frame);
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  useEffect(() => {
    if (!open) setShown(false);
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
    <section className="flex flex-col gap-10">
      <h1 className="font-display text-[clamp(2.25rem,5vw,3.75rem)] leading-[1.08] font-semibold tracking-[-0.04em]">
        <span className="block">A short headline</span>
        <span className="block">on two lines</span>
      </h1>
      <p className="max-w-md text-lg leading-relaxed">
        A supporting paragraph that explains the product in a sentence or two,
        with a{" "}
        <a
          href="#details"
          className="underline decoration-dotted underline-offset-2 transition-[text-decoration-color] hover:decoration-current focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-400"
        >
          dotted link
        </a>{" "}
        and enough length to wrap the way the layout expects.
      </p>
      <div className="mt-2 flex max-w-135 items-center gap-2 rounded-full bg-[#ebebed] p-1.5 pl-5 text-sm shadow-sm">
        <code className="min-w-0 flex-1 truncate py-2 font-mono font-semibold tracking-tight">
          <span className="opacity-40 select-none">$ </span>
          <span className="text-brand-secondary">npx</span>
          <span> example add </span>
          <span className="text-emerald-700">your-org/app</span>
          <span className="text-sky-700"> --name </span>
          <span className="text-emerald-700">sample</span>
        </code>
        <button
          type="button"
          onClick={copyCommand}
          className="inline-flex h-9 shrink-0 cursor-pointer items-center gap-1.5 rounded-full bg-white px-3.5 font-medium transition-colors hover:bg-neutral-50 focus-visible:outline-2 focus-visible:outline-neutral-400"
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
          <button
            type="button"
            aria-expanded={open}
            aria-controls={titleId}
            onClick={() => setOpen((value) => !value)}
            className="inline-flex cursor-pointer items-baseline gap-1.25 rounded-md opacity-50 transition-opacity hover:opacity-75 focus-visible:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-400"
          >
            <span className="font-display text-sm font-black tracking-[-0.075em] uppercase italic">
              sample
            </span>
            <InfoIcon />
          </button>
          {open ? (
            <div
              role="dialog"
              aria-labelledby={titleId}
              className={`absolute bottom-full left-1/2 z-20 mb-3 w-80 origin-bottom -translate-x-1/2 rounded-2xl bg-neutral-950/65 p-4 text-sm leading-relaxed text-white shadow-lg backdrop-blur-md transition-[scale,opacity] duration-150 ease-out ${shown ? "scale-100 opacity-100" : "scale-95 opacity-0"}`}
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
    </section>
  );
}
