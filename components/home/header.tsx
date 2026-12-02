import Image from "next/image";
import Link from "next/link";
import { IconMail } from "@tabler/icons-react";
import { ContactDialog } from "@/components/site/contact-dialog";
import { TestFlightLink } from "@/components/home/testflight-link";

function Mark() {
  return (
    <Image
      src="/images/favicon96-ico.png"
      alt=""
      width={48}
      height={48}
      className="size-6 shrink-0"
      aria-hidden
    />
  );
}

export function Header() {
  return (
    <header className="relative z-10 flex h-20 items-center justify-between gap-3 sm:gap-4">
      <Link
        href="/"
        className="flex items-center gap-2.5 text-[17px] font-semibold tracking-tight whitespace-nowrap"
      >
        <Mark />
        <span className="hover:underline">Verses</span>
      </Link>
      <div className="flex items-center gap-2 sm:gap-8">
        <Link
          href="/blog"
          className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          Blog
        </Link>
        <ContactDialog>
          <button
            type="button"
            aria-label="Contact"
            className="inline-flex size-9 touch-manipulation items-center justify-center rounded-full bg-muted text-foreground transition-colors hover:bg-[color-mix(in_oklab,var(--muted),var(--foreground)_8%)] sm:h-9 sm:w-auto sm:gap-1.5 sm:px-3.5 sm:text-sm sm:font-medium"
          >
            <IconMail className="size-4 sm:hidden" stroke={2} aria-hidden="true" />
            <span className="max-sm:hidden">Contact</span>
          </button>
        </ContactDialog>
        <TestFlightLink compactOnMobile />
      </div>
    </header>
  );
}
