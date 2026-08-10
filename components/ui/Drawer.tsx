"use client";

import { FC, ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect } from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

interface DrawerProps {
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;
  side?: "left" | "right";
  className?: string;
}

export const Drawer: FC<DrawerProps> = ({
  isOpen,
  onClose,
  children,
  side = "left",
  className,
}) => {
  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
          />
          <motion.div
            className={cn(
              "fixed top-0 z-50 h-full w-80 bg-background border-r border-border shadow-xl",
              side === "right" ? "right-0" : "left-0",
              className
            )}
            initial={{ x: side === "left" ? -320 : 320 }}
            animate={{ x: 0 }}
            exit={{ x: side === "left" ? -320 : 320 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
          >
            {children}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

interface SheetTitleProps {
  className?: string;
  children: ReactNode;
}

export const SheetTitle: FC<SheetTitleProps> = ({ className, children }) => {
  return (
    <h2 className={cn("text-lg font-semibold text-foreground", className)}>
      {children}
    </h2>
  );
};

interface SheetDescriptionProps {
  className?: string;
  children: ReactNode;
}

export const SheetDescription: FC<SheetDescriptionProps> = ({ className, children }) => {
  return (
    <p className={cn("text-sm text-muted-foreground", className)}>
      {children}
    </p>
  );
};

interface SheetHeaderProps {
  className?: string;
  children?: ReactNode;
}

export const SheetHeader: FC<SheetHeaderProps> = ({ className, children }) => {
  return (
    <div className={cn("flex flex-col space-y-2 border-b border-border p-4", className)}>
      {children}
    </div>
  );
};

interface SheetContentProps {
  className?: string;
  children?: ReactNode;
}

export const SheetContent: FC<SheetContentProps> = ({ className, children }) => {
  return (
    <div className={cn("flex-1 overflow-y-auto p-4", className)}>
      {children}
    </div>
  );
};

interface SheetFooterProps {
  className?: string;
  children?: ReactNode;
}

export const SheetFooter: FC<SheetFooterProps> = ({ className, children }) => {
  return (
    <div className={cn("flex justify-between border-t border-border p-4", className)}>
      {children}
    </div>
  );
};