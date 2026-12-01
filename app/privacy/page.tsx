import type { Metadata } from "next";
import { Header } from "@/components/home/header";

export const metadata: Metadata = {
  title: "Privacy",
  description: "How Verses handles personal information.",
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-6 sm:px-8">
      <Header />
      <main className="reveal-landing-subtle max-w-prose py-12">
        <div className="flex flex-col gap-3">
          <h1 className="animate-none! text-title font-semibold tracking-tight">
            Privacy
          </h1>
          <p className="text-muted-foreground">
            This page will describe what Verses collects and how it is used.
          </p>
        </div>
      </main>
    </div>
  );
}
