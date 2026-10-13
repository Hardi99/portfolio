"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

import { Button } from "@/components/ui/button";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  // Les deux icônes sont rendues et masquées en CSS selon la classe .dark,
  // pour éviter un décalage d'hydratation (le thème n'est connu qu'au client).
  return (
    <Button
      variant="ghost"
      size="icon"
      className="size-11"
      aria-label="Basculer entre thème clair et sombre"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
    >
      <Sun className="hidden dark:block" />
      <Moon className="dark:hidden" />
    </Button>
  );
}
