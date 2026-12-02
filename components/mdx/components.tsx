import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

function headingClass(extra = "") {
  return ["scroll-mt-24", extra].filter(Boolean).join(" ");
}

export function Callout({ children }: { children: ReactNode }) {
  return (
    <aside className="not-prose my-6 rounded-xl bg-muted p-4 text-sm leading-relaxed text-foreground">
      {children}
    </aside>
  );
}

export const mdxComponents = {
  Callout,
  a: ({ href, children, ...props }: ComponentPropsWithoutRef<"a">) => {
    if (href?.startsWith("/") && !href.startsWith("//")) {
      return (
        <Link href={href} {...props}>
          {children}
        </Link>
      );
    }
    return (
      <a href={href} {...props}>
        {children}
      </a>
    );
  },
  h2: (props: ComponentPropsWithoutRef<"h2">) => (
    <h2 {...props} className={headingClass(props.className)} />
  ),
  h3: (props: ComponentPropsWithoutRef<"h3">) => (
    <h3 {...props} className={headingClass(props.className)} />
  ),
  img: (props: ComponentPropsWithoutRef<"img">) => (
    <img {...props} className="aspect-video w-full rounded-md object-cover" />
  ),
};
