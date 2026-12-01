import type { Metadata } from "next";
import { Header } from "@/components/home/header";

export const metadata: Metadata = {
  title: "Cookies",
  description: "How Verses uses cookies.",
};

export default function CookiesPage() {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-6 sm:px-8">
      <Header />
      <main className="reveal-landing-subtle max-w-prose py-12">
        <div className="flex flex-col gap-3">
          <h1 className="animate-none! text-title font-semibold tracking-tight">
            Cookies
          </h1>
          <p className="text-muted-foreground">
            Verses stores one first-party cookie, cookie_consent, after you accept
            or reject optional cookies. Optional cookies are used only when you
            accept.
          </p>
        </div>
      </main>
    </div>
  );
}
