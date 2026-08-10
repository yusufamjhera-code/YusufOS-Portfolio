"use client";

import { FC, InputHTMLAttributes, useId } from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { Check } from "lucide-react";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

interface CheckboxProps extends InputHTMLAttributes<HTMLInputElement> {
  className?: string;
  indeterminate?: boolean;
  onIndeterminateChange?: (indeterminate: boolean) => void;
}

export const Checkbox: FC<CheckboxProps> = ({
  className,
  checked,
  ...props
}) => {
  const autoId = useId();
  const id = props.id ?? `checkbox-${autoId}`;
  const isChecked = checked === true;

  return (
    <div className="flex items-center space-x-2">
      <div className="relative">
        <input
          type="checkbox"
          id={id}
          className={cn(
            "peer h-4 w-4 shrink-0 rounded-sm border border-input",
            "bg-background transition-colors",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
            "disabled:cursor-not-allowed disabled:opacity-50",
            "data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground",
            "data-[state=indeterminate]:bg-primary",
            className
          )}
          checked={isChecked}
          {...props}
        />
        <Check
          className={cn(
            "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-3 w-3",
            "transition-opacity duration-200",
            isChecked ? "opacity-100" : "opacity-0",
            "text-primary-foreground"
          )}
        />
      </div>
      {props.children && (
        <label htmlFor={id} className="text-sm text-primary-foreground">
          {props.children}
        </label>
      )}
    </div>
  );
};

interface RadioProps extends InputHTMLAttributes<HTMLInputElement> {
  className?: string;
}

export const Radio: FC<RadioProps> = ({ className, ...props }) => {
  return (
    <input
      type="radio"
      className={cn(
        "h-4 w-4 shrink-0 rounded-full border border-input",
        "bg-background transition-colors",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        "disabled:cursor-not-allowed disabled:opacity-50",
        "data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground",
        className
      )}
      {...props}
    />
  );
};

interface RadioGroupProps {
  value?: string;
  onValueChange?: (value: string) => void;
  className?: string;
  children: React.ReactNode;
}

export const RadioGroup: FC<RadioGroupProps> = ({
  onValueChange,
  className,
  children,
}) => {
  const handleChange = (e: React.MouseEvent<HTMLDivElement>) => {
    const target = e.target as HTMLInputElement;
    if (target.type === "radio") {
      onValueChange?.(target.value);
    }
  };

  return (
    <div className={cn("space-y-2", className)} onClick={handleChange}>
      {children}
    </div>
  );
};

interface RadioGroupItemProps {
  value: string;
  disabled?: boolean;
  className?: string;
  children: React.ReactNode;
}

export const RadioGroupItem: FC<RadioGroupItemProps> = ({
  value,
  disabled = false,
  className,
  children,
}) => {
  const autoId = useId();
  const id = `radio-${value}-${autoId}`;

  return (
    <label
      htmlFor={id}
      className={cn(
        "flex items-center space-x-3 rounded-md p-2 hover:bg-accent/10 cursor-pointer",
        "transition-colors disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
    >
      <Radio id={id} value={value} disabled={disabled} />
      <span className="text-sm">{children}</span>
    </label>
  );
};