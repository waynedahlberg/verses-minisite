"use client";

import { useEffect, useState } from "react";
import { Toaster } from "sonner";
import { parseTheme, THEME_STORAGE_KEY, type Theme } from "@/lib/theme";

export function AppToaster() {
  const [theme, setTheme] = useState<Theme>("system");

  useEffect(() => {
    const read = () => setTheme(parseTheme(localStorage.getItem(THEME_STORAGE_KEY)));
    read();
    window.addEventListener("verses-theme", read);
    return () => window.removeEventListener("verses-theme", read);
  }, []);

  return (
    <Toaster
      theme={theme}
      position="bottom-right"
      offset={16}
      style={{ fontFamily: "inherit" }}
    />
  );
}
