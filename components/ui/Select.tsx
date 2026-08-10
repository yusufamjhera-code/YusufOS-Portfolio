"use client";

import { FC, SelectHTMLAttributes } from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { ChevronDown } from "lucide-react";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  className?: string;
  placeholder?: string;
  options: Array<{ value: string; label: string; disabled?: boolean }>;
}

export const Select: FC<SelectProps> = ({
  className,
  placeholder,
  options,
  ...props
}) => {
  return (
    <div className="relative">
      <select
        className={cn(
          "peer w-full rounded-md border border-input bg-background px-3 py-2 text-sm",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
          "disabled:cursor-not-allowed disabled:opacity-50",
          "appearance-none",
          className
        )}
        {...props}
      >
        {placeholder && <option value="" disabled>{placeholder}</option>}
        {options.map((option) => (
          <option key={option.value} value={option.value} disabled={option.disabled}>
            {option.label}
          </option>
        ))}
      </select>
      <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
    </div>
  );
};

interface SelectContentProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  className?: string;
  children: React.ReactNode;
}

export const SelectContent: FC<SelectContentProps> = ({
  open,
  className,
  children,
}) => {
  if (!open) return null;

  return (
    <div
      className={cn(
        "absolute z-50 mt-2 w-full min-w-[8rem] rounded-md border border-border bg-popover p-1 shadow-md",
        className
      )}
      onClick={(e) => e.stopPropagation()}
    >
      {children}
    </div>
  );
};

interface SelectItemProps {
  value: string;
  onSelect: (value: string) => void;
  disabled?: boolean;
  className?: string;
  children: React.ReactNode;
}

export const SelectItem: FC<SelectItemProps> = ({
  value,
  onSelect,
  disabled = false,
  className,
  children,
}) => {
  return (
    <button
      className={cn(
        "flex w-full items-center gap-2 rounded-sm px-2 py-1.5 text-sm",
        "hover:bg-accent/10 focus:outline-none focus:bg-accent/10 disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      disabled={disabled}
      onClick={() => onSelect(value)}
    >
      {children}
    </button>
  );
};

interface SelectTriggerProps {
  className?: string;
  children?: React.ReactNode;
}

export const SelectTrigger: FC<SelectTriggerProps> = ({ className, children }) => {
  return (
    <button
      className={cn(
        "flex h-10 w-full items-center justify-between rounded-md border border-input",
        "bg-background px-3 py-2 text-sm hover:bg-accent/10 focus-visible:outline-none",
        "focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed",
        "disabled:opacity-50",
        className
      )}
    >
      {children}
      <ChevronDown className="h-4 w-4 opacity-50" />
    </button>
  );
};

interface SelectValueProps {
  placeholder?: string;
  className?: string;
}

export const SelectValue: FC<SelectValueProps> = ({ placeholder, className }) => {
  return <span className={cn(className)}>{placeholder}</span>;
};