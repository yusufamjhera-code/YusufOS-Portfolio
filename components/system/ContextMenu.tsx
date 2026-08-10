"use client";

import { FC, useState, useRef, useEffect, ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useMotion } from "@/components/providers/MotionProvider";
import { Copy } from "lucide-react";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

interface ContextMenuItem {
  label: string;
  icon?: ReactNode;
  onClick: (e?: React.MouseEvent) => void | Promise<void>;
  disabled?: boolean;
  shortcut?: string;
  danger?: boolean;
}

interface ContextMenuProps {
  children: ReactNode;
  items: ContextMenuItem[];
  className?: string;
}

export const ContextMenu: FC<ContextMenuProps> = ({ children, items, className }) => {
  const { reducedMotion } = useMotion();
  const [position, setPosition] = useState<{ x: number; y: number } | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleContextMenu = (e: MouseEvent) => {
      e.preventDefault();
      setPosition({ x: e.clientX, y: e.clientY });
    };

    const handleClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setPosition(null);
      }
    };

    document.addEventListener("contextmenu", handleContextMenu);
    document.addEventListener("click", handleClick);
    return () => {
      document.removeEventListener("contextmenu", handleContextMenu);
      document.removeEventListener("click", handleClick);
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPosition(null);
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  if (!position) return <>{children}</>;

  return (
    <>
      {children}
      <AnimatePresence>
        <motion.div
          ref={menuRef}
          style={{ left: position.x, top: position.y }}
          className={cn(
            "fixed z-[99] min-w-[160px] rounded-lg border border-border bg-popover p-1 shadow-lg",
            className
          )}
          initial={reducedMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95, y: 8 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.95, y: 8 }}
          transition={{ duration: reducedMotion ? 0 : 0.15, ease: "easeOut" }}
          role="menu"
        >
          {items.map((item, index) => (
            <motion.button
              key={index}
              onClick={(e) => {
                item.onClick(e);
                setPosition(null);
              }}
              disabled={item.disabled}
              className={cn(
                "flex w-full items-center gap-2 rounded-sm px-2 py-1.5 text-sm",
                "hover:bg-accent/10 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring",
                "disabled:cursor-not-allowed disabled:opacity-50",
                item.danger && "text-red-500 hover:bg-red-500/10"
              )}
              role="menuitem"
              tabIndex={-1}
              whileHover={{ x: 4 }}
              whileTap={{ scale: 0.98 }}
            >
              {item.icon && <span className="h-4 w-4 flex-shrink-0">{item.icon}</span>}
              <span className="flex-1 text-left">{item.label}</span>
              {item.shortcut && (
                <kbd className="ml-auto text-xs text-muted-foreground font-mono">{item.shortcut}</kbd>
              )}
            </motion.button>
          ))}
        </motion.div>
      </AnimatePresence>
    </>
  );
};

interface CopyableTextProps {
  text: string;
  label?: string;
  children?: ReactNode;
  className?: string;
}

export const CopyableText: FC<CopyableTextProps> = ({ text, label = "Copy", children, className }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async (e?: React.MouseEvent) => {
    e?.preventDefault();
    e?.stopPropagation();
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <ContextMenu items={[
      { label: copied ? "Copied!" : label, icon: <Copy className="h-4 w-4" />, onClick: handleCopy },
    ]}>
      <span className={cn("cursor-pointer", className)} onContextMenu={e => e.preventDefault()}>
        {children ?? text}
      </span>
    </ContextMenu>
  );
};

interface DropdownMenuProps {
  trigger: ReactNode;
  items: ContextMenuItem[];
  align?: "start" | "center" | "end";
  className?: string;
}

export const DropdownMenu: FC<DropdownMenuProps> = ({ trigger, items, align = "end", className }) => {
  const [open, setOpen] = useState(false);
  const { reducedMotion } = useMotion();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (triggerRef.current && !triggerRef.current.contains(e.target as Node) &&
          contentRef.current && !contentRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative inline-block" ref={wrapperRef}>
      <button
        ref={triggerRef}
        onClick={() => setOpen(!open)}
        className="flex items-center gap-1"
        aria-haspopup="true"
        aria-expanded={open}
      >
        {trigger}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            ref={contentRef}
            className={cn(
              "absolute z-50 mt-2 min-w-[160px] rounded-lg border border-border bg-popover p-1 shadow-lg",
              align === "start" && "left-0",
              align === "center" && "left-1/2 -translate-x-1/2",
              align === "end" && "right-0",
              className
            )}
            initial={reducedMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.95, y: 8 }}
            transition={{ duration: reducedMotion ? 0 : 0.15, ease: "easeOut" }}
            role="menu"
          >
            {items.map((item, index) => (
              <motion.button
                key={index}
                onClick={() => {
                  item.onClick();
                  setOpen(false);
                }}
                disabled={item.disabled}
                className={cn(
                  "flex w-full items-center gap-2 rounded-sm px-2 py-1.5 text-sm",
                  "hover:bg-accent/10 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring",
                  "disabled:cursor-not-allowed disabled:opacity-50",
                  item.danger && "text-red-500 hover:bg-red-500/10"
                )}
                role="menuitem"
                tabIndex={-1}
                whileHover={{ x: 4 }}
                whileTap={{ scale: 0.98 }}
              >
                {item.icon && <span className="h-4 w-4 flex-shrink-0">{item.icon}</span>}
                <span className="flex-1 text-left">{item.label}</span>
                {item.shortcut && <kbd className="ml-auto text-xs text-muted-foreground font-mono">{item.shortcut}</kbd>}
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};