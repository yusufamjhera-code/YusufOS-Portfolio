"use client";

import { FC } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { useMotion } from "@/components/providers/MotionProvider";

interface SectionHeaderProps {
  label: string;
  title?: string;
  description?: string;
  align?: "left" | "center";
  headingId?: string;
  className?: string;
}

export const SectionHeader: FC<SectionHeaderProps> = ({
  label,
  title,
  description,
  align = "left",
  headingId,
  className,
}) => {
  const { reducedMotion } = useMotion();

  return (
    <motion.div
      initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: reducedMotion ? 0 : 0.6, ease: "easeOut" }}
      className={cn("mb-6", align === "center" && "text-center", className)}
    >
      <span
        className={cn(
          "inline-flex items-center gap-2 mb-3 font-mono text-xs font-semibold uppercase tracking-[0.22em]",
          "text-token-mint",
          align === "center" && "justify-center"
        )}
      >
        <span className="text-text-muted select-none" aria-hidden="true">
          $
        </span>
        <span className="text-text-muted select-none" aria-hidden="true">
          cat
        </span>
        {label}
      </span>
      <h2
        id={headingId}
        className="font-mono text-3xl sm:text-4xl font-bold tracking-tight text-foreground"
      >
        {title ?? label}
        <span className="text-token-mint select-none" aria-hidden="true">
          _
        </span>
      </h2>
      {description && (
        <p
          className={cn(
            "mt-3 text-base text-muted-foreground max-w-2xl leading-relaxed",
            align === "center" && "mx-auto"
          )}
        >
          {description}
        </p>
      )}
    </motion.div>
  );
};
