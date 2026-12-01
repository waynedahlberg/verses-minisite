import Link from "next/link";
import { IconPropeller } from '@tabler/icons-react';

function Mark() {
  return (
    <span
      aria-hidden="true"
      className="size-6 shrink-0 rounded-md bg-brand-solid"
    />
  );
}

function HeartIcon() {
  return (
    <svg viewBox="0 0 16 16" className="size-3.5" aria-hidden="true">
      <path
        fill="currentColor"
        d="M8 13.2 2.7 8.1C1.5 6.9 1.6 4.9 2.9 3.8a2.9 2.9 0 0 1 4-.1L8 4.7l1.1-1a2.9 2.9 0 0 1 4 .1c1.3 1.1 1.4 3.1.2 4.3L8 13.2Z"
      />
    </svg>
  );
}

export function Header() {
  return (
    <header className="relative z-10 flex h-20 items-center justify-between gap-4">
      <div className="flex items-center gap-2.5">
        <Mark />
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-0 text-[17px] font-semibold tracking-tight whitespace-nowrap"
        >
          <Link href="/" className="hover:underline max-sm:hidden">
            Verses
          </Link>
          {/* <span
            aria-hidden="true"
            className="inline-flex size-4 items-center justify-center text-[15px] leading-none font-normal opacity-40 max-sm:hidden"
          >
            /
          </span>
          <span aria-current="page">TestFlight</span> */}
        </nav>
      </div>
      <div className="flex items-center gap-2">
        <a
          href="#source"
          className="inline-flex h-9 items-center gap-1.5 rounded-full bg-muted px-3.5 text-sm font-medium text-foreground transition-colors hover:bg-[color-mix(in_oklab,var(--muted),var(--foreground)_8%)]"
        >
          {/* <IconMail className="size-3.5" aria-hidden="true" stroke={2} /> */}
          Contact
        </a>
        <a
          href="#sponsor"
          className="inline-flex h-9 items-center gap-1.5 rounded-full bg-brand-solid px-3.5 text-sm font-medium text-brand-950 transition-colors hover:bg-brand-solid_hover"
        >
          <IconPropeller className="size-3.5" aria-hidden="true" stroke={2} />
          Join TestFlight
        </a>
      </div>
    </header>
  );
}
