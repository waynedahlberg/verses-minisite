import { IconAlertCircle } from "@tabler/icons-react";

export function AffiliationNote() {
  return (
    <div className="flex items-start gap-3 rounded-md bg-slate-200 p-4 dark:bg-slate-900 sm:items-center">
      <IconAlertCircle
        className="mt-0.5 size-6 shrink-0 text-slate-600 sm:mt-0 sm:size-6 dark:text-slate-400"
        aria-hidden="true"
        stroke={2}
      />
      <p className="text-pretty text-sm leading-relaxed text-muted-foreground">
        Important note: Verses is not endorsed by or affiliated with{" "}
        <span className="font-semibold text-foreground">
          The Church of Jesus Christ of{" "}
          <span className="whitespace-nowrap">Latter-day Saints.</span>
        </span>
      </p>
    </div>
  );
}
