"use client";

import { FC } from "react";
import { motion } from "framer-motion";
import { useTheme } from "@/components/providers/ThemeProvider";
import { Sun, Moon, Monitor } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export const ThemeToggle: FC = () => {
  const { theme, setTheme } = useTheme();

  const themes = [
    { value: "system", label: "System", icon: Monitor },
    { value: "dark", label: "Dark", icon: Moon },
    { value: "light", label: "Light", icon: Sun },
  ] as const;

  return (
    <div className="relative inline-flex items-center">
      <button
        className="relative flex items-center gap-2 rounded-full p-2 text-muted-foreground hover:text-foreground hover:bg-accent/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background transition-all"
        onClick={() => {
          const currentIndex = themes.findIndex(t => t.value === theme);
          const nextIndex = (currentIndex + 1) % themes.length;
          setTheme(themes[nextIndex].value);
        }}
        aria-label={`Current theme: ${theme}. Click to cycle.`}
      >
        {themes.map((t) => (
          <motion.span
            key={t.value}
            className={cn(
              "flex items-center justify-center w-5 h-5 rounded-lg transition-all",
              theme === t.value
                ? "bg-primary/10 text-primary"
                : "text-muted-foreground/50"
            )}
            animate={theme === t.value ? { scale: 1 } : { scale: 0.8 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
          >
            <t.icon className="h-4 w-4" />
          </motion.span>
        ))}
      </button>
    </div>
  );
};