"use client";

import { FC } from "react";
import { motion } from "framer-motion";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export const ProgressBar: FC<{
  value: number;
  max?: number;
  status?: "success" | "warning" | "error";
}> = ({ value, max = 100, status = "success" }) => {
  const progressPercent = (value / max) * 100;
  const statusClasses: Record<string, string> = {
    success: "bg-success",
    warning: "bg-amber",
    error: "bg-error",
  };

  return (
    <div className="relative h-4 rounded-sm overflow-hidden bg-neutral-200">
      <div
        className={cn(
          "h-full bg-primary transition-all duration-300",
          statusClasses[status],
          "w-[0%]",
          `scale-x-${progressPercent / 100}`
        )}
      />
    </div>
  );
};

export const Progress: FC = () => {
  return (
    <div className="w-full bg-neutral-100 rounded-md p-1 flex items-center animate-bounce-y">
      <motion.div
        className="absolute inset-0 bg-opacity-20 rounded-md"
        animate={{ y: 2 }}
      />
      <div className="h-1.5 bg-primary rounded-md">
        <span className="sr-only">Loading...</span>
      </div>
    </div>
  );
};