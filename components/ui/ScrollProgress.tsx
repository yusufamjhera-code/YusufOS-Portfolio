"use client";

import { motion, type SpringOptions, useScroll, useSpring, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";

export interface ScrollProgressProps {
  className?: string;
  springOptions?: SpringOptions;
  label?: boolean;
}

const DEFAULT_SPRING_OPTIONS: SpringOptions = {
  damping: 50,
  restDelta: 0.001,
  stiffness: 200,
};

export function ScrollProgress({ className, springOptions, label = true }: ScrollProgressProps) {
  const { scrollYProgress } = useScroll();

  const scaleX = useSpring(scrollYProgress, {
    ...DEFAULT_SPRING_OPTIONS,
    ...(springOptions ?? {}),
  });

  const percentage = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const width = useSpring(percentage, { damping: 50, restDelta: 0.001, stiffness: 200 });

  return (
    <div
      className={cn(
        "fixed inset-x-0 top-0 z-[90] flex items-center gap-3 px-4 py-1.5",
        "bg-background/60 backdrop-blur-md border-b border-border/40",
        label === false && "justify-center",
        className
      )}
      role="progressbar"
      aria-label="Scroll progress"
      aria-valuemin={0}
      aria-valuemax={100}
    >
      {label && (
        <span className="shrink-0 font-mono text-[10px] uppercase tracking-widest text-text-muted select-none">
          yusuf@yusufos
        </span>
      )}
      <motion.div
        className="h-[3px] flex-1 origin-left rounded-full bg-[#2d2d2d] overflow-hidden"
        aria-hidden="true"
      >
        <motion.div
          className="h-full w-full origin-left bg-gradient-to-r from-[#27c93f] via-[#4ec9b0] to-[#569cd6]"
          style={{ scaleX }}
        />
      </motion.div>
      {label && (
        <motion.span
          className="shrink-0 font-mono text-[10px] tabular-nums text-text-muted select-none"
          aria-hidden="true"
        >
          {width}
        </motion.span>
      )}
    </div>
  );
}
