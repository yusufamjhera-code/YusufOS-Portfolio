"use client";

import { FC, Children, useState } from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

interface AvatarProps {
  src?: string;
  alt: string;
  fallback?: string;
  className?: string;
  size?: "xs" | "sm" | "md" | "lg" | "xl";
  priority?: boolean;
  onLoad?: () => void;
}

export const Avatar: FC<AvatarProps> = ({
  src,
  alt,
  fallback = "👤",
  className,
  size = "md",
  priority = false,
  onLoad,
}) => {
  const [hasError, setHasError] = useState(false);
  const sizeClasses = {
    xs: "h-5 w-5",
    sm: "h-6 w-6",
    md: "h-8 w-8",
    lg: "h-10 w-10",
    xl: "h-12 w-12",
  };

  return (
    <div className={cn("relative inline-flex items-center justify-center overflow-hidden rounded-full", sizeClasses[size], className)}>
      {src && !hasError && (
        // eslint-disable-next-line @next/next/no-img-element -- static unoptimized SVG; next/image adds no value and its client-side attribute machinery caused hydration mismatches.
        <img
          src={src}
          alt={alt}
          loading={priority ? "eager" : undefined}
          fetchPriority={priority ? "high" : undefined}
          className="absolute inset-0 h-full w-full object-cover"
          onLoad={onLoad ? () => onLoad() : undefined}
          onError={() => setHasError(true)}
        />
      )}
      <span
        className={cn(
          "flex items-center justify-center text-xs font-medium text-muted-foreground",
          src && !hasError ? "hidden" : ""
        )}
      >
        {fallback}
      </span>
    </div>
  );
};

export const AvatarGroup: FC<{
  className?: string;
  children: React.ReactNode;
  max?: number;
}> = ({ className, children, max = 3 }) => {
  return (
    <div className={cn("relative flex -space-x-2", className)}>
      {Children.map(children, (child, index) => {
        if (max && index >= max) {
          return (
            <div
              key={index}
              className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-background bg-muted text-xs font-medium text-muted-foreground"
            >
              +{Children.count(children) - max}
            </div>
          );
        }
        return child;
      })}
    </div>
  );
};
