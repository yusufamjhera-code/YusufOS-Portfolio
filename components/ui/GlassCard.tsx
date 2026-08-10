"use client";

import { FC, HTMLAttributes } from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

interface GlassCardProps extends HTMLAttributes<HTMLDivElement> {
  className?: string;
  children: React.ReactNode;
  elevation?: 0 | 1 | 2 | 3;
  padding?: string;
}

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export const GlassCard: FC<GlassCardProps> = ({
  className,
  children,
  elevation = 1,
  padding = "p-4",
  ...props
}) => {
  // Elevation levels
  const elevationClasses = {
    0: "shadow-none",
    1: "shadow-sm",
    2: "shadow-md",
    3: "shadow-lg",
  }[elevation];

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-lg border border-border/60 bg-card/80 bg-clip-padding backdrop-blur-md",
        "transition-all duration-200 ease-linear hover:shadow-md",
        "hover:border-[#4ec9b0]/30",
        elevationClasses,
        padding,
        className
      )}
      {...props}
    >
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-transparent to-transparent/10" />
      {children}
    </div>
  );
};