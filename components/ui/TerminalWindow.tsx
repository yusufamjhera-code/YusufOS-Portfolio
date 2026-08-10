"use client";

import { FC, ReactNode } from "react";
import { cn } from "@/lib/utils";

interface TerminalWindowProps {
  children: ReactNode;
  title?: string;
  className?: string;
  bodyClassName?: string;
  dots?: boolean;
}

export const TerminalWindow: FC<TerminalWindowProps> = ({
  children,
  title = "yusuf@yusufos: ~",
  className,
  bodyClassName,
  dots = true,
}) => {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-lg border border-border/60 bg-card shadow-xl terminal-panel",
        className
      )}
    >
      {/* Title Bar */}
      <div className="flex items-center gap-3 border-b border-border/60 bg-muted px-4 py-2.5 terminal-titlebar">
        {dots && (
          <div className="win-dots" aria-hidden="true">
            <span className="win-dot-red" />
            <span className="win-dot-yellow" />
            <span className="win-dot-green" />
          </div>
        )}
        <div className="flex flex-1 items-center justify-center gap-2 font-mono text-xs text-text-muted select-none">
          <span className="text-token-mint" aria-hidden="true">
            $
          </span>
          {title}
        </div>
        <div className="w-14" aria-hidden="true" />
      </div>

      {/* Body */}
      <div className={cn("relative font-mono", bodyClassName)}>{children}</div>
    </div>
  );
};
