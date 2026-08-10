"use client";

import { FC, HTMLAttributes } from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

interface SectionContainerProps extends HTMLAttributes<HTMLDivElement> {
  className?: string;
  children: React.ReactNode;
}

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

/**
 * Full-bleed desktop wrapper. No boxes — the section's content lives
 * inside an AppWindow that floats over the desktop wallpaper.
 */
export const SectionContainer: FC<SectionContainerProps> = ({
  className,
  children,
  ...props
}) => {
  return (
    <div className={cn("relative mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8", className)} {...props}>
      {children}
    </div>
  );
};
