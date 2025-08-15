import { Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTheme } from "@/components/theme-provider";
import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [effectiveTheme, setEffectiveTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    setEffectiveTheme(theme === "system" ? (prefersDark ? "dark" : "light") : theme);
  }, [theme]);

  return (
    <div className="inline-flex items-center rounded-md overflow-hidden border border-border">
      <Button
        variant="ghost"
        size="icon"
        title="Light mode"
        onClick={() => setTheme("light")}
        className={cn(
          "rounded-none",
          effectiveTheme === "light" && "bg-accent text-accent-foreground"
        )}
      >
        <Sun className="h-5 w-5" />
        <span className="sr-only">Light</span>
      </Button>
      <Button
        variant="ghost"
        size="icon"
        title="Dark mode"
        onClick={() => setTheme("dark")}
        className={cn(
          "rounded-none border-l border-border",
          effectiveTheme === "dark" && "bg-accent text-accent-foreground"
        )}
      >
        <Moon className="h-5 w-5" />
        <span className="sr-only">Dark</span>
      </Button>
    </div>
  );
}