import Link from "next/link";
import { cacheLife } from "next/cache";
import { ContactDialog } from "@/components/site/contact-dialog";

const linkClass =
  "text-muted-foreground transition-colors hover:text-foreground";

export async function Footer() {
  "use cache";
  cacheLife("days");
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center gap-3 px-6 py-8 pb-[max(2rem,env(safe-area-inset-bottom))] text-sm sm:flex-row sm:justify-between sm:px-8">
      <p className="text-center text-muted-foreground sm:text-left">
        © {year} Wayne Dahlberg
      </p>
      <nav aria-label="Legal" className="flex items-center gap-5">
        <Link href="/privacy" className={linkClass}>
          Privacy
        </Link>
        <Link href="/cookies" className={linkClass}>
          Cookies
        </Link>
        <ContactDialog />
      </nav>
    </footer>
  );
}
