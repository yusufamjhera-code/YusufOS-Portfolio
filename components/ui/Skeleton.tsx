"use client";

import { FC } from "react";
import { motion } from "framer-motion";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

interface SkeletonProps {
  className?: string;
  variant?: "text" | "circular" | "rectangular";
  width?: string | number;
  height?: string | number;
}

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export const Skeleton: FC<SkeletonProps> = ({
  className,
  variant = "text",
  width,
  height,
}) => {
  const variantClasses = {
    text: "h-4 rounded",
    circular: "rounded-full",
    rectangular: "rounded-lg",
  };

  return (
    <motion.div
      className={cn(
        "bg-muted animate-pulse",
        variantClasses[variant],
        className
      )}
      style={{ width, height }}
      initial={{ opacity: 0.4 }}
      animate={{ opacity: [0.4, 0.8, 0.4] }}
      transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
    />
  );
};

export const SkeletonText: FC<{ lines?: number; className?: string }> = ({
  lines = 3,
  className,
}) => (
  <div className={cn("space-y-2", className)}>
    {Array.from({ length: lines }).map((_, i) => (
      <Skeleton key={i} variant="text" width={i === lines - 1 ? "60%" : "100%"} />
    ))}
  </div>
);

export const SkeletonCard: FC<{ className?: string }> = ({ className }) => (
  <div className={cn("space-y-4 p-4", className)}>
    <Skeleton variant="rectangular" height={200} width="100%" />
    <SkeletonText lines={2} />
    <div className="flex gap-2">
      <Skeleton variant="text" width="80px" />
      <Skeleton variant="text" width="80px" />
    </div>
  </div>
);