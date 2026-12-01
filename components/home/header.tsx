function Mark() {
  return (
    <span
      aria-hidden="true"
      className="size-6 shrink-0 rounded-md bg-brand-solid"
    />
  );
}

function StarIcon() {
  return (
    <svg viewBox="0 0 16 16" className="size-3.5" aria-hidden="true">
      <path
        fill="currentColor"
        d="M8 1.4 9.9 5.3l4.2.6-3.1 3 0.7 4.2L8 11.1 4.3 13.1l0.7-4.2-3.1-3 4.2-.6L8 1.4Z"
      />
    </svg>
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
          <a href="/" className="opacity-45 hover:underline max-sm:hidden">
            home
          </a>
          <span
            aria-hidden="true"
            className="inline-flex size-4 items-center justify-center text-[15px] leading-none font-normal opacity-40 max-sm:hidden"
          >
            /
          </span>
          <span aria-current="page">page</span>
        </nav>
      </div>
      <div className="flex items-center gap-2">
        <a
          href="#source"
          className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[#ebebed] px-3.5 text-sm font-medium transition-colors hover:bg-neutral-200"
        >
          <StarIcon />
          <span>
            Star
            <span className="max-sm:hidden"> on GitHub</span>
          </span>
        </a>
        <a
          href="#sponsor"
          className="inline-flex h-9 items-center gap-1.5 rounded-full bg-brand-solid px-3.5 text-sm font-medium text-brand-950 transition-colors hover:bg-brand-solid_hover"
        >
          <HeartIcon />
          Sponsor
        </a>
      </div>
    </header>
  );
}
