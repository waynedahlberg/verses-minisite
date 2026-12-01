"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Tabs, TabsItem } from "@/components/ui/tabs";
import { spring } from "@/lib/springs";

const STAGE_DELAY_MS = 200;
const STAGE_ID = "stage-styles";

const stages = [
  { label: "pixel", color: "oklch(0.78 0.14 55)" },
  { label: "duotone", color: "oklch(0.62 0.16 255)" },
  { label: "notdog", color: "oklch(0.74 0.16 145)" },
  { label: "whiteboard", color: "oklch(0.9 0.04 95)" },
  { label: "slab", color: "oklch(0.58 0.16 25)" },
  { label: "vellum", color: "oklch(0.68 0.14 320)" },
];

const stageSpring = {
  type: spring.moderate.type,
  duration: spring.moderate.duration,
  bounce: spring.moderate.bounce,
};

export function Stage() {
  const [selected, setSelected] = useState(0);
  const pending = useRef<number | null>(null);
  const reduceMotion = useReducedMotion();

  useEffect(
    () => () => {
      if (pending.current != null) window.clearTimeout(pending.current);
    },
    [],
  );

  function select(index: number) {
    if (pending.current != null) {
      window.clearTimeout(pending.current);
      pending.current = null;
    }
    if (index === selected) return;
    if (reduceMotion) {
      setSelected(index);
      return;
    }
    pending.current = window.setTimeout(() => {
      pending.current = null;
      setSelected(index);
    }, STAGE_DELAY_MS);
  }

  return (
    <div className="mx-auto flex w-full max-w-sm flex-col items-center gap-8 lg:max-w-none">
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
          <TabsItem key={stage.label} index={index} label={stage.label} />
        ))}
      </Tabs>
    </div>
  );
}
