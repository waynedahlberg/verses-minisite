import type { Metadata } from "next";
import { Blog138 } from "@/components/blog138";
import { Header } from "@/components/home/header";
import { formatDisplayDate, listBlogPosts } from "@/lib/content";

export const metadata: Metadata = {
  title: "Blog",
  description: "Notes on reading, listening, and keeping a place in the text.",
};

export default async function BlogPage() {
  const posts = await listBlogPosts();

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-6 sm:px-8">
      <Header />
      <Blog138
        heading="Blog"
        description="Notes on reading, listening, and keeping a place in the text."
        posts={posts.map((post) => ({
          id: post.slug,
          title: post.title,
          summary: post.summary,
          href: `/blog/${post.slug}`,
          date: formatDisplayDate(post.date),
        }))}
      />
    </div>
  );
}
