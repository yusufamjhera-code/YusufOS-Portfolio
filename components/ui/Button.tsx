"use client";

import { FC, HTMLAttributes } from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { Slot } from "@radix-ui/react-slot";

interface ButtonProps extends HTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "destructive";
  size?: "sm" | "md" | "lg";
  isLoading?: boolean;
  isDisabled?: boolean;
  type?: "button" | "submit" | "reset";
  asChild?: boolean;
  children: React.ReactNode;
}

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export const Button: FC<ButtonProps> = ({
  variant = "primary",
  size = "md",
  isLoading = false,
  isDisabled = false,
  className,
  asChild = false,
  children,
  ...props
}) => {
  const isDisabledOrLoading = isLoading || isDisabled;

  // Variants
  const variantClasses = {
    primary: `
      bg-primary text-primary-foreground hover:bg-primary/90
      focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2
      disabled:pointer-events-none disabled:opacity-50
    `,
    secondary: `
      bg-secondary text-secondary-foreground hover:bg-secondary/90
      focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2
      disabled:pointer-events-none disabled:opacity-50
    `,
    ghost: `
      hover:bg-accent/10 text-accent hover:text-accent-foreground
      focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2
      disabled:pointer-events-none disabled:opacity-50
    `,
    destructive: `
      bg-destructive text-destructive-foreground hover:bg-destructive/90
      focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2
      disabled:pointer-events-none disabled:opacity-50
    `,
  }[variant];

  // Sizes
  const sizeClasses = {
    sm: "h-9 px-3 text-sm",
    md: "h-10 px-4 text-base font-medium",
    lg: "h-12 px-6 text-lg font-medium",
  }[size];

  const Comp = asChild ? Slot : "button";

  return (
    <Comp
      className={cn(
        "flex items-center justify-center rounded-md font-medium transition-all",
        "focus-visible:ring-offset-background",
        sizeClasses,
        variantClasses,
        className
      )}
      {...props}
      disabled={isDisabledOrLoading}
    >
      {isLoading ? (
        <span className="flex items-center gap-2">
          <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" stroke="currentColor">
            <path d="M12 6v6l4 2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span>{children}</span>
        </span>
      ) : (
        children
      )}
    </Comp>
  );
};