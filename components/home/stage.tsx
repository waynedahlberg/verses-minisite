"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Tabs, TabsItem } from "@/components/ui/tabs";
import { spring } from "@/lib/springs";
import { STAGE_DWELL_MS, nextStageIndex } from "@/lib/stage";

const STAGE_DELAY_MS = 200;
const STAGE_ID = "stage-styles";

const stages = [
  { label: "Reading", color: "oklch(0.78 0.14 55)" },
  { label: "Listening", color: "oklch(0.62 0.16 255)" },
  { label: "Favorites", color: "oklch(0.74 0.16 145)" },
  { label: "Search", color: "oklch(0.9 0.04 95)" },
];

const stageSpring = {
  type: spring.moderate.type,
  duration: spring.moderate.duration,
  bounce: spring.moderate.bounce,
};

export function Stage() {
  const [selected, setSelected] = useState(0);
  const selectedRef = useRef(selected);
  const pending = useRef<number | null>(null);
  const dwell = useRef<number | null>(null);
  const reduceMotion = useReducedMotion();
  selectedRef.current = selected;

  function clearTimer(timer: typeof pending) {
    if (timer.current != null) {
      window.clearTimeout(timer.current);
      timer.current = null;
    }
  }

  function armDwell() {
    clearTimer(dwell);
    dwell.current = window.setTimeout(() => {
      dwell.current = null;
      select(nextStageIndex(selectedRef.current, stages.length));
    }, STAGE_DWELL_MS);
  }

  function select(index: number) {
    clearTimer(dwell);
    clearTimer(pending);
    if (index === selectedRef.current) {
      armDwell();
      return;
    }
    if (reduceMotion) {
      setSelected(index);
      return;
    }
    pending.current = window.setTimeout(() => {
      pending.current = null;
      setSelected(index);
    }, STAGE_DELAY_MS);
  }

  useEffect(() => {
    armDwell();
    const onVisibility = () => {
      if (document.hidden) clearTimer(dwell);
      else armDwell();
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      clearTimer(dwell);
      clearTimer(pending);
      document.removeEventListener("visibilitychange", onVisibility);
    };
    // Restart the dwell whenever the visible tab changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selected]);

  return (
    <div className="mx-auto flex w-full flex-col items-center gap-8 max-lg:-mx-4 max-lg:w-[calc(100%+2rem)]">
      <div
        role="tabpanel"
        id={`${STAGE_ID}-panel-${selected}`}
        aria-labelledby={`${STAGE_ID}-tab-${selected}`}
        className="relative aspect-square w-full"
      >
        <AnimatePresence initial={false}>
          <motion.div
            key={selected}
            aria-hidden="true"
            className="absolute inset-0 rounded-[1.75rem]"
            style={{ backgroundColor: stages[selected].color }}
            initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0, scale: 1.02 }}
            transition={reduceMotion ? { duration: 0 } : stageSpring}
          />
        </AnimatePresence>
      </div>
      <Tabs
        idPrefix={STAGE_ID}
        selectedIndex={selected}
        onSelect={select}
        className="max-w-full flex-wrap justify-center"
      >
        {stages.map((stage, index) => (
          <TabsItem key={stage.label} index={index} label={stage.label}  />
        ))}
      </Tabs>
    </div>
  );
}
