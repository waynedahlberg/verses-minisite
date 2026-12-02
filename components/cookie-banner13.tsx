"use client";

import { useEffect } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { cn } from "cn";
import { getConsent, setConsent, type ConsentChoice } from "@/lib/consent";

interface CookieBanner13Props {
  title?: string;
  description?: string;
  rejectText?: string;
  acceptText?: string;
  className?: string;
}

const TOAST_ID = "cookie-consent";

function CookieCard({
  id,
  title,
  description,
  rejectText,
  acceptText,
  className,
}: Required<Omit<CookieBanner13Props, "className">> & {
  id: string | number;
  className?: string;
}) {
  function choose(choice: ConsentChoice) {
    setConsent(choice);
    toast.dismiss(id);
  }

  return (
    <div
      className={cn(
        "relative z-10 w-[min(24rem,calc(100vw-2rem))] overflow-hidden rounded-xl bg-muted p-4 text-foreground shadow-2xl shadow-black/10",
        className,
      )}
    >
      <p className="text-sm font-semibold text-foreground">{title}</p>
      <p className="mt-1 text-sm text-muted-foreground">{description}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        <Button size="sm" variant="secondary" onClick={() => choose("rejected")}>
          {rejectText}
        </Button>
        <Button size="sm" variant="primary" onClick={() => choose("accepted")}>
          {acceptText}
        </Button>
      </div>
    </div>
  );
}

function CookieBanner13({
  title = "We use cookies",
  description = "We use cookies to improve your experience on our website.",
  rejectText = "Reject",
  acceptText = "Accept",
  className,
}: CookieBanner13Props) {
  useEffect(() => {
    if (getConsent()) return;

    toast.custom(
      (id) => (
        <CookieCard
          id={id}
          title={title}
          description={description}
          rejectText={rejectText}
          acceptText={acceptText}
          className={className}
        />
      ),
      {
        id: TOAST_ID,
        duration: Infinity,
        position: "bottom-left",
        unstyled: true,
        dismissible: false,
        className: "bg-transparent p-0 shadow-none",
        style: { marginBottom: 72 },
      },
    );
  }, [acceptText, className, description, rejectText, title]);

  return null;
}

export { CookieBanner13 };
