import type { Metadata } from "next";
import { Blogpost10 } from "@/components/blogpost10";
import { Header } from "@/components/home/header";
import { formatDisplayDate, getPage } from "@/lib/content";

export async function generateMetadata(): Promise<Metadata> {
  const page = await getPage("privacy");
  return {
    title: page.meta.title,
    description: page.meta.summary ?? "How Verses handles personal information.",
  };
}

export default async function PrivacyPage() {
  const page = await getPage("privacy");

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-6 sm:px-8">
      <Header />
      <Blogpost10
        title={page.meta.title}
        kicker="LEGAL"
        date={formatDisplayDate(page.meta.updated ?? page.meta.date)}
        datePrefix="Updated"
      >
        {page.content}
      </Blogpost10>
    </div>
  );
}
