"use client";

import { FC } from "react";
import { cn } from "@/lib/utils";
import { useMotion } from "@/components/providers/MotionProvider";
import { motion } from "framer-motion";

interface MarqueeItem {
  label: string;
  role?: "primary" | "secondary" | "accent";
}

interface TerminalMarqueeProps {
  items: MarqueeItem[];
  className?: string;
}

export const TerminalMarquee: FC<TerminalMarqueeProps> = ({ items, className }) => {
  const { reducedMotion } = useMotion();
  const row = [...items, ...items];

  return (
    <div
      className={cn(
        "relative w-full overflow-hidden border-y border-border/50 bg-surface-secondary/60 py-4",
        className
      )}
      aria-hidden="true"
    >
      <div
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-background to-transparent"
      />
      <div
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-background to-transparent"
      />
      <div className={cn("flex w-max", !reducedMotion && "animate-marquee-x")}>
        {row.map((item, index) => (
          <span
            key={index}
            className={cn(
              "mx-6 inline-flex items-center gap-2 whitespace-nowrap font-mono text-sm",
              item.role === "primary" && "text-token-mint",
              item.role === "secondary" && "text-token-blue",
              item.role === "accent" && "text-token-orange",
              !item.role && "text-text-muted"
            )}
          >
            <span className="text-text-disabled select-none">$</span>
            {item.label}
          </span>
        ))}
      </div>
    </div>
  );
};

// Convenience row builder with reduced motion support
export const TechMarquee: FC<{ tech: string[]; className?: string }> = ({ tech, className }) => {
  const items: MarqueeItem[] = tech.flatMap((name, i) => [
    { label: name, role: (["primary", "secondary", "accent"] as const)[i % 3] },
    { label: "git commit -m \"ship\"", role: undefined },
  ]);
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <TerminalMarquee items={items} className={className} />
    </motion.div>
  );
};
