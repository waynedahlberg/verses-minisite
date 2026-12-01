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
    <footer className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-3 px-6 py-8 text-sm sm:px-8">
      <p className="text-muted-foreground">© {year} Wayne Dahlberg</p>
      <div className="ml-auto flex flex-wrap items-center justify-end gap-x-5 gap-y-3">
        <nav aria-label="Legal" className="flex items-center gap-5">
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
