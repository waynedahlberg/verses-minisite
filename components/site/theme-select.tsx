"use client";

import { useEffect, useState } from "react";
import { Monitor, Moon, Sun } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
} from "@/components/ui/select";
import {
  applyTheme,
  parseTheme,
  THEME_STORAGE_KEY,
  type Theme,
} from "@/lib/theme";

const themeIcons = { light: Sun, dark: Moon, system: Monitor };

export function ThemeSelect() {
  const [theme, setTheme] = useState<Theme>("system");
  const ThemeIcon = themeIcons[theme] ?? Monitor;

  useEffect(() => {
    const stored = parseTheme(localStorage.getItem(THEME_STORAGE_KEY));
    setTheme(stored);
    applyTheme(stored);

    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => {
      const current = parseTheme(localStorage.getItem(THEME_STORAGE_KEY));
      if (current === "system") applyTheme("system");
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return (
    <Select
      size="compact"
      value={theme}
      onValueChange={(next) => {
        const value = parseTheme(next);
        setTheme(value);
        applyTheme(value);
      }}
    >
      <SelectTrigger icon={ThemeIcon} placeholder="Theme" aria-label="Appearance" />
      <SelectContent>
        <SelectItem index={0} value="system" icon={Monitor}>
          System
        </SelectItem>
        <SelectItem index={1} value="light" icon={Sun}>
          Light
        </SelectItem>
        <SelectItem index={2} value="dark" icon={Moon}>
          Dark
        </SelectItem>
      </SelectContent>
    </Select>
  );
}
