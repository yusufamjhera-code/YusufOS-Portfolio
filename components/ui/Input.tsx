"use client";

import { FC, HTMLAttributes, useId } from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

interface InputProps extends HTMLAttributes<HTMLInputElement> {
  className?: string;
  label?: string;
  error?: string;
  helperText?: string;
  type?: string;
  placeholder?: string;
  value?: string;
  name?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => void;
  disabled?: boolean;
  required?: boolean;
}

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export const Input: FC<InputProps> = ({
  className,
  label,
  error,
  helperText,
  type = "text",
  placeholder,
  value,
  onChange,
  disabled = false,
  required = false,
  ...props
}) => {
  const autoId = useId();
  const id = props.id ?? (label ? autoId : undefined);

  return (
    <div className={cn("space-y-2", className)}>
      {label && (
        <label htmlFor={id} className="text-sm font-medium text-primary-foreground">
          {label}{required && <span className="text-danger ml-1">*</span>}
        </label>
      )}
      <input
        id={id}
        className={cn(
          "flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:focus-visible:outline-none file:focus-visible:ring-2 file:focus-visible:ring-ring file:focus-visible:ring-offset-0",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
          "disabled:cursor-not-allowed disabled:opacity-50",
          "data-[state=invalid]:border-danger",
          "data-[state=valid]:border-success"
        )}
        type={type}
        placeholder={placeholder}
        value={value ?? ""}
        onChange={onChange}
        disabled={disabled}
        aria-invalid={!!error}
        {...props}
      />
      {error && (
        <p className="text-sm text-danger">{error}</p>
      )}
      {!error && helperText && (
        <p className="text-sm text-muted-foreground">{helperText}</p>
      )}
    </div>
  );
};