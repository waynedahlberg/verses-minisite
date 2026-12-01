import Link from "next/link";
import { cacheLife } from "next/cache";
import { ContactDialog } from "@/components/site/contact-dialog";
import { ThemeSelect } from "@/components/site/theme-select";

const linkClass =
  "text-muted-foreground transition-colors hover:text-foreground";

export async function Footer() {
  "use cache";
  cacheLife("days");
  const year = new Date().getFullYear();

  return (
    <footer className="mx-auto flex w-full max-w-6xl flex-col items-center gap-3 px-6 py-8 text-sm sm:flex-row sm:justify-between sm:px-8">
      <p className="text-center text-muted-foreground sm:text-left">
        © {year} Wayne Dahlberg
      </p>
      <div className="flex w-full items-center justify-between sm:ml-auto sm:w-auto sm:justify-end sm:gap-5">
        <nav aria-label="Legal" className="contents sm:flex sm:items-center sm:gap-5">
          <Link href="/privacy" className={linkClass}>
            Privacy
          </Link>
          <Link href="/cookies" className={linkClass}>
            Cookies
          </Link>
          <ContactDialog />
        </nav>
        <ThemeSelect />
      </div>
    </footer>
  );
}
