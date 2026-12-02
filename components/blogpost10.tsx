import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface Blogpost10Props {
  title: string;
  kicker?: string;
  date?: string;
  datePrefix?: string;
  children: ReactNode;
  className?: string;
}

const Blogpost10 = ({
  className,
  title,
  kicker,
  date,
  datePrefix,
  children,
}: Blogpost10Props) => {
  const dated = date
    ? datePrefix
      ? `${datePrefix} ${date}`
      : date
    : null;

  return (
    <section className={cn("relative py-16 md:py-24", className)}>
      <div className="mx-auto w-full max-w-xl">
        {kicker ? (
          <p className="text-xs font-medium tracking-widest text-muted-foreground uppercase">
            {kicker}
          </p>
        ) : null}
        <h1
          className={cn(
            "text-3xl leading-tight font-semibold text-balance md:text-4xl",
            kicker && "mt-4",
          )}
        >
          {title}
        </h1>
        {dated ? (
          <p className="mt-3 text-sm text-muted-foreground">{dated}</p>
        ) : null}

        <div className="reveal-items">
          <article className="prose mt-10">{children}</article>
        </div>
      </div>
    </section>
  );
};

export { Blogpost10 };
