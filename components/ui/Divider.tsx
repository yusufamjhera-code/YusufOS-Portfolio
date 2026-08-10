"use client";

import { FC, HTMLAttributes } from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export const Divider: FC<HTMLAttributes<HTMLDivElement>> = ({ className, ...props }) => {
  return (
    <div
      className={cn(
        "relative my-4 flex items-center",
        className
      )}
      {...props}
    >
      <div className="flex-grow border-t border-border" />
      <div className="flex-grow border-t border-border" />
    </div>
  );
};

export const VerticalDivider: FC<HTMLAttributes<HTMLDivElement>> = ({ className, ...props }) => {
  return (
    <div
      className={cn(
        "my-2 h-full w-px border-l border-border",
        className
      )}
      {...props}
    />
  );
};