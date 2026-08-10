"use client";

import { FC, ReactNode, useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { Check } from "lucide-react";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

interface DropdownMenuProps {
  trigger: ReactNode;
  children: ReactNode;
  align?: "start" | "center" | "end";
  sideOffset?: number;
  className?: string;
}

export const DropdownMenu: FC<DropdownMenuProps> = ({
  trigger,
  children,
  align = "end",
  sideOffset = 8,
  className,
}) => {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const alignClasses = {
    start: "left-0",
    center: "left-1/2 -translate-x-1/2",
    end: "right-0",
  };

  return (
    <div className="relative inline-block" ref={containerRef}>
      <div
        className="cursor-pointer"
        onClick={() => setOpen(!open)}
        role="button"
        aria-haspopup="true"
        aria-expanded={open}
      >
        {trigger}
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            className={cn(
              "absolute z-50 mt-2 min-w-[12rem] rounded-md border border-border bg-popover p-1 shadow-md",
              alignClasses[align],
              className
            )}
            style={{ top: sideOffset }}
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

interface DropdownMenuItemProps {
  children: ReactNode;
  icon?: ReactNode;
  shortcut?: string;
  onSelect?: () => void;
  disabled?: boolean;
  className?: string;
}

export const DropdownMenuItem: FC<DropdownMenuItemProps> = ({
  children,
  icon,
  shortcut,
  onSelect,
  disabled = false,
  className,
}) => (
  <div
    className={cn(
      "flex items-center gap-2 rounded-sm px-2 py-1.5 text-sm hover:bg-accent/10 cursor-pointer",
      "focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring",
      disabled && "cursor-not-allowed opacity-50",
      className
    )}
    onClick={disabled ? undefined : onSelect}
  >
    {icon && <span className="w-4">{icon}</span>}
    <span className="flex-1">{children}</span>
    {shortcut && <kbd className="ml-auto text-xs text-muted-foreground">{shortcut}</kbd>}
  </div>
);

interface DropdownMenuCheckboxItemProps {
  children: ReactNode;
  checked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  className?: string;
}

export const DropdownMenuCheckboxItem: FC<DropdownMenuCheckboxItemProps> = ({
  children,
  checked = false,
  onCheckedChange,
  className,
}) => (
  <div
    className={cn(
      "flex items-center gap-2 rounded-sm px-2 py-1.5 text-sm hover:bg-accent/10 cursor-pointer",
      className
    )}
    onClick={() => onCheckedChange?.(!checked)}
  >
    <span className="w-4 flex items-center justify-center">
      {checked && <Check className="h-3 w-3" />}
    </span>
    <span>{children}</span>
  </div>
);

export const DropdownMenuSeparator: FC = () => (
  <div className="my-1 h-px bg-border" />
);

export const DropdownMenuLabel: FC<{ children: ReactNode; className?: string }> = ({
  children,
  className,
}) => (
  <div className={cn("px-2 py-1.5 text-xs font-semibold text-muted-foreground", className)}>
    {children}
  </div>
);