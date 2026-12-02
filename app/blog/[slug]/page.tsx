import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Blogpost10 } from "@/components/blogpost10";
import { Header } from "@/components/home/header";
import { formatDisplayDate, getBlogPost, listBlogPosts } from "@/lib/content";

type PostParams = { slug: string };

export async function generateStaticParams() {
  const posts = await listBlogPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<PostParams>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPost(slug).catch(() => null);
  if (!post) return { title: "Blog" };
  return {
    title: post.meta.title,
    description: post.meta.summary,
  };
}

async function Post({ params }: { params: Promise<PostParams> }) {
  const { slug } = await params;
  const post = await getBlogPost(slug).catch(() => null);
  if (!post) notFound();

  return (
    <Blogpost10
      title={post.meta.title}
      kicker={post.meta.category}
      date={formatDisplayDate(post.meta.date)}
    >
      {post.content}
    </Blogpost10>
  );
}

export default function BlogPostPage({
  params,
}: {
  params: Promise<PostParams>;
}) {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-6 sm:px-8">
      <Header />
      <Suspense fallback={<div className="py-24" />}>
        <Post params={params} />
      </Suspense>
    </div>
  );
}
