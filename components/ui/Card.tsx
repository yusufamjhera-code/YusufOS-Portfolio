"use client";

import { FC, HTMLAttributes } from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  className?: string;
  children: React.ReactNode;
  variant?: "default" | "glass" | "elevated" | "interactive";
  padding?: string;
}

export const Card: FC<CardProps> = ({
  className,
  children,
  variant = "default",
  padding = "p-4",
  ...props
}) => {
  const variantClasses = {
    default: "bg-card border border-border/50",
    glass: "bg-card/70 backdrop-blur-md border border-border/50",
    elevated: "bg-card shadow-lg border border-border/50",
    interactive: "bg-card border border-border/50 hover:shadow-md transition-shadow cursor-pointer",
  };

  return (
    <div
      className={cn(
        "relative rounded-lg",
        variantClasses[variant],
        padding,
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};

export const CardHeader: FC<HTMLAttributes<HTMLDivElement>> = ({ className, ...props }) => (
  <div className={cn("flex flex-col space-y-2", className)} {...props} />
);

export const CardTitle: FC<HTMLAttributes<HTMLHeadingElement>> = ({ className, ...props }) => (
  <h3 className={cn("text-lg font-semibold leading-none tracking-tight", className)} {...props} />
);

export const CardDescription: FC<HTMLAttributes<HTMLParagraphElement>> = ({ className, ...props }) => (
  <p className={cn("text-sm text-muted-foreground", className)} {...props} />
);

export const CardContent: FC<HTMLAttributes<HTMLDivElement>> = ({ className, ...props }) => (
  <div className={cn("pt-4", className)} {...props} />
);

export const CardFooter: FC<HTMLAttributes<HTMLDivElement>> = ({ className, ...props }) => (
  <div className={cn("flex items-center pt-4", className)} {...props} />
);