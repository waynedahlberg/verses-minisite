import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface BlogListPost {
  id?: string;
  title: string;
  summary?: string;
  href?: string;
  date?: string;
}

interface Blog138Props {
  heading: string;
  description?: string;
  posts: BlogListPost[];
  className?: string;
}

const MAX_POSTS = 10;

const Blog138 = ({ heading, description, posts, className }: Blog138Props) => {
  const visible = posts.slice(0, MAX_POSTS);

  return (
    <section className={cn("relative py-16 md:py-24", className)}>
      <div className="mx-auto w-full max-w-xl">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-balance md:text-4xl">
            {heading}
          </h1>
          {description && (
            <p className="mt-4 text-base text-pretty text-muted-foreground md:text-lg">
              {description}
            </p>
          )}
        </div>

        <ol className="mt-10 border-t sm:mt-12">
          {visible.map((post, index) => (
            <li
              key={post.id ?? post.href ?? post.title}
              className="animate-in border-b duration-500 fill-mode-both fade-in slide-in-from-bottom-2 motion-reduce:animate-none"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <Link
                href={post.href ?? "#"}
                className="group/issue flex flex-col gap-1 py-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--focus-ring,#6B97FF)] focus-visible:ring-offset-4 sm:py-6"
              >
                {post.date ? (
                  <time className="text-sm text-muted-foreground tabular-nums">
                    {post.date}
                  </time>
                ) : null}
                <div className="flex items-start justify-between gap-3">
                  <h2 className="min-w-0 text-lg leading-snug font-medium text-pretty underline-offset-4 group-hover/issue:underline group-focus-visible/issue:underline md:text-xl">
                    {post.title}
                  </h2>
                  <ArrowRight
                    aria-hidden="true"
                    className="mt-0.5 hidden size-5 shrink-0 -translate-x-2 text-muted-foreground opacity-0 transition-all duration-300 group-hover/issue:translate-x-0 group-hover/issue:opacity-100 group-focus-visible/issue:translate-x-0 group-focus-visible/issue:opacity-100 motion-reduce:translate-x-0 sm:block"
                  />
                </div>
                {post.summary && (
                  <p className="line-clamp-2 text-sm text-pretty text-muted-foreground transition-colors group-hover/issue:text-foreground/80 md:text-base">
                    {post.summary}
                  </p>
                )}
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export { Blog138 };
