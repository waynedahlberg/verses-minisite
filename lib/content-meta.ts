const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

export type ContentMeta = {
  title: string;
  summary?: string;
  date: string;
  updated?: string;
  category?: string;
  kicker?: string;
  draft?: boolean;
  cover?: string;
};

export type ListedPost = ContentMeta & {
  slug: string;
};

const DATE = /^\d{4}-\d{2}-\d{2}$/;

export function formatDisplayDate(iso: string) {
  const [year, month, day] = iso.split("-").map(Number);
  if (!year || !month || !day) return iso;
  return `${MONTHS[month - 1]} ${day}, ${year}`;
}

export function isListed(
  meta: { draft?: boolean },
  env: string | undefined = process.env.NODE_ENV,
) {
  if (!meta.draft) return true;
  return env !== "production";
}

function asIsoDate(value: unknown): string | undefined {
  if (typeof value === "string") return value.trim();
  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    return value.toISOString().slice(0, 10);
  }
  return undefined;
}

export function parseContentMeta(raw: Record<string, unknown>, slug: string): ContentMeta {
  const title = typeof raw.title === "string" ? raw.title.trim() : "";
  const date = asIsoDate(raw.date) ?? "";
  if (!title) throw new Error(`Missing title in ${slug}`);
  if (!DATE.test(date)) throw new Error(`date must be YYYY-MM-DD in ${slug}`);

  const updated = asIsoDate(raw.updated);
  if (updated && !DATE.test(updated)) {
    throw new Error(`updated must be YYYY-MM-DD in ${slug}`);
  }

  return {
    title,
    date,
    updated,
    summary: typeof raw.summary === "string" ? raw.summary : undefined,
    category: typeof raw.category === "string" ? raw.category : undefined,
    kicker: typeof raw.kicker === "string" ? raw.kicker : undefined,
    draft: raw.draft === true,
    cover: typeof raw.cover === "string" ? raw.cover : undefined,
  };
}
