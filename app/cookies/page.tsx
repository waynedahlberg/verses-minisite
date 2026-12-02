import type { Metadata } from "next";
import { Blogpost10 } from "@/components/blogpost10";
import { Header } from "@/components/home/header";
import { formatDisplayDate, getPage } from "@/lib/content";

export async function generateMetadata(): Promise<Metadata> {
  const page = await getPage("cookies");
  return {
    title: page.meta.title,
    description: page.meta.summary ?? "How Verses uses cookies.",
  };
}

export default async function CookiesPage() {
  const page = await getPage("cookies");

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
