import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ContactDialog } from "@/components/site/contact-dialog";

export function Intro() {
  return (
    <section className="flex animate-none! flex-col gap-10">
      <div className="flex flex-col gap-6">
        <Image
          src="/images/app-icon-27-256.png"
          alt="Verses"
          width={80}
          height={80}
          priority
          className="size-20"
        />
        <h1 className="font-display text-[clamp(2.25rem,1.15rem_+_4.5vw,3.75rem)] leading-[1.1] tracking-tight opacity-90">
          <span className="block">Read the</span>
          <span className="block">Scriptures</span>
          <span className="block">every day.</span>
        </h1>
      </div>
      <div className="reveal-items">
        <div className="flex w-full max-w-md flex-col gap-8">
          <p className="text-pretty text-base leading-relaxed text-muted-foreground">
            Verses is a calm way to build a daily scripture reading habit.
            Swipe verse-by-verse, scroll whole chapters, or listen in
            Read-along mode. Set goals and reminders to see your progress, and
            find any passage in just a few taps.
          </p>
          <div className="flex flex-col items-start gap-3">
            <p className="text-pretty text-sm leading-relaxed text-muted-foreground">
              Help shape Verses by sharing your feedback and ideas.
            </p>
            <ContactDialog>
              <Button variant="secondary">Share feedback</Button>
            </ContactDialog>
          </div>
          <p className="text-pretty text-sm leading-relaxed text-muted-foreground">
            Verses is not affiliated with{" "}
            <span className="font-medium text-foreground">
              The Church of Jesus Christ of{" "}
              <span className="whitespace-nowrap">Latter-day Saints.</span>
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
