"use client";

import { Toaster } from "sonner";

export function AppToaster() {
  return (
    <Toaster
      theme="system"
      position="bottom-right"
      offset={16}
      style={{ fontFamily: "inherit" }}
    />
  );
}
