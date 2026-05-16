"use client";

import { Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useTheme } from "@/components/layout/ThemeProvider";

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const Icon = theme === "dark" ? Sun : Moon;

  return (
    <Button aria-label="Toggle theme" variant="ghost" size="icon" onClick={toggleTheme} title="Toggle theme">
      <Icon className="h-4 w-4" />
    </Button>
  );
}
