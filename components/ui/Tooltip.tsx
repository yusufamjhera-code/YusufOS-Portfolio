"use client";

import { FC, ReactNode } from "react";
import { clsx } from "clsx";

interface TooltipProps {
  content: ReactNode;
  children: ReactNode;
  className?: string;
  side?: "top" | "bottom" | "left" | "right";
  align?: "start" | "center" | "end";
}

export const Tooltip: FC<TooltipProps> = ({
  content,
  children,
  className,
  side = "top",
  align = "center",
}) => {
  const sideClasses = {
    top: "bottom-full mb-2",
    bottom: "top-full mt-2",
    left: "right-full mr-2 top-1/2 -translate-y-1/2",
    right: "left-full ml-2 top-1/2 -translate-y-1/2",
  }[side];

  const alignClasses = {
    start: side === "top" || side === "bottom" ? "left-0" : "top-0",
    center: side === "top" || side === "bottom" ? "left-1/2 -translate-x-1/2" : "top-1/2 -translate-y-1/2",
    end: side === "top" || side === "bottom" ? "right-0" : "bottom-0",
  }[align];

  return (
    <div className="group relative inline-flex">
      {children}
      <div
        role="tooltip"
        className={clsx(
          "pointer-events-none absolute z-50 hidden group-hover:block group-focus-within:block",
          "px-2 py-1 text-xs font-medium text-white bg-gray-900 rounded-md shadow-lg",
          "whitespace-nowrap opacity-0 transition-opacity duration-150",
          "group-hover:opacity-100 group-focus-within:opacity-100",
          sideClasses,
          alignClasses,
          className
        )}
      >
        {content}
        <div
          className="absolute h-1.5 w-1.5 bg-gray-900 rotate-45"
          style={{
            [side === "top" ? "top" : side === "bottom" ? "bottom" : side === "left" ? "left" : "right"]: "-3px",
            ...(side === "top" || side === "bottom" ? { left: "50%", marginLeft: "-3px" } : { top: "50%", marginTop: "-3px" }),
          }}
          aria-hidden="true"
        />
      </div>
    </div>
  );
};
