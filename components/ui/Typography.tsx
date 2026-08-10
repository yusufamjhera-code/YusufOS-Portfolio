"use client";

import { FC, HTMLAttributes } from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export const H1: FC<HTMLAttributes<HTMLHeadingElement>> = ({ className, ...props }) => (
  <h1 className={cn("text-4xl font-bold leading-none tracking-tight sm:text-5xl", className)} {...props} />
);

export const H2: FC<HTMLAttributes<HTMLHeadingElement>> = ({ className, ...props }) => (
  <h2 className={cn("text-3xl font-bold leading-none tracking-tight sm:text-4xl", className)} {...props} />
);

export const H3: FC<HTMLAttributes<HTMLHeadingElement>> = ({ className, ...props }) => (
  <h3 className={cn("text-2xl font-bold leading-none tracking-tight", className)} {...props} />
);

export const H4: FC<HTMLAttributes<HTMLHeadingElement>> = ({ className, ...props }) => (
  <h4 className={cn("text-xl font-bold leading-none tracking-tight", className)} {...props} />
);

export const Body: FC<HTMLAttributes<HTMLParagraphElement>> = ({ className, ...props }) => (
  <p className={cn("text-base leading-normal", className)} {...props} />
);

export const Muted: FC<HTMLAttributes<HTMLParagraphElement>> = ({ className, ...props }) => (
  <p className={cn("text-sm text-muted-foreground", className)} {...props} />
);

export const Code: FC<HTMLAttributes<HTMLElement>> = ({ className, ...props }) => (
  <code className={cn("relative rounded bg-muted px-[0.4rem] py-1 font-mono text-sm font-semibold", className)} {...props} />
);

export const Blockquote: FC<HTMLAttributes<HTMLQuoteElement>> = ({ className, ...props }) => (
  <blockquote className={cn("border-l-4 border-primary pl-4 italic text-muted-foreground", className)} {...props} />
);