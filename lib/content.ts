import fs from "node:fs/promises";
import path from "node:path";
import { cacheLife } from "next/cache";
import matter from "gray-matter";
import { compileMDX, type MDXRemoteProps } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import { mdxComponents } from "@/components/mdx/components";
import {
  isListed,
  parseContentMeta,
  type ListedPost,
} from "@/lib/content-meta";

export {
  formatDisplayDate,
  isListed,
  parseContentMeta,
  type ContentMeta,
  type ListedPost,
} from "@/lib/content-meta";

function contentRoot(...parts: string[]) {
  return path.join(process.cwd(), "content", ...parts);
}

async function readIndex(dir: string) {
  return fs.readFile(path.join(dir, "index.mdx"), "utf8");
}

const mdxOptions: MDXRemoteProps["options"] = {
  parseFrontmatter: true,
  mdxOptions: {
    remarkPlugins: [remarkGfm],
    rehypePlugins: [rehypeSlug],
  },
};

export async function listBlogPosts(env?: string): Promise<ListedPost[]> {
  "use cache";
  cacheLife("hours");
  const root = contentRoot("blog");
  const entries = await fs.readdir(root, { withFileTypes: true });
  const posts: ListedPost[] = [];

  for (const entry of entries) {
    if (!entry.isDirectory()) continue;
    const source = await readIndex(path.join(root, entry.name));
    const { data } = matter(source);
    const meta = parseContentMeta(data, entry.name);
    if (!isListed(meta, env ?? process.env.NODE_ENV)) continue;
    posts.push({ ...meta, slug: entry.name });
  }

  return posts.sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
}

export async function getBlogPost(slug: string, env?: string) {
  "use cache";
  cacheLife("hours");
  const source = await readIndex(contentRoot("blog", slug));
  const compiled = await compileMDX<Record<string, unknown>>({
    source,
    options: mdxOptions,
    components: mdxComponents,
  });
  const meta = parseContentMeta(compiled.frontmatter, slug);
  if (!isListed(meta, env ?? process.env.NODE_ENV)) return null;
  return { meta, content: compiled.content };
}

export async function getPage(name: "privacy" | "cookies") {
  "use cache";
  cacheLife("hours");
  const source = await readIndex(contentRoot(name));
  const compiled = await compileMDX<Record<string, unknown>>({
    source,
    options: mdxOptions,
    components: mdxComponents,
  });
  return {
    meta: parseContentMeta(compiled.frontmatter, name),
    content: compiled.content,
  };
}
