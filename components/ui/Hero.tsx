"use client";

import { FC, HTMLAttributes } from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { Button } from "./Button";
import { Avatar } from "./Avatar";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

interface HeroProps extends HTMLAttributes<HTMLDivElement> {
  title: string;
  subtitle?: string;
  ctaText?: string;
  ctaLink?: string;
  avatar?: string;
  className?: string;
}

export const Hero: FC<HeroProps> = ({
  title,
  subtitle,
  ctaText = "Explore Missions",
  ctaLink = "/mission-control",
  avatar,
  className,
}) => {
  return (
    <div
      className={cn(
        "relative flex min-h-[80vh] flex-col items-center justify-center bg-gradient-primary px-4 text-center text-white",
        "sm:px-8",
        "md:px-12",
        className
      )}
    >
      <div className="relative z-10 mx-auto max-w-4xl">
        <Avatar
          src={avatar}
          alt="Yusuf Amjherawala"
          className="mx-auto mb-6 h-24 w-24 border-4 border-white/20"
          size="xl"
        />
        <h1 className="mb-4 text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
          {title}
        </h1>
        {subtitle && (
          <p className="mb-8 text-lg sm:text-xl md:text-2xl">{subtitle}</p>
        )}
        <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
          <Button asChild size="lg">
            <a href={ctaLink}>{ctaText}</a>
          </Button>
          <Button variant="ghost" size="lg" className="text-white/90 hover:text-white">
            <a href="/about">Learn More</a>
          </Button>
        </div>
      </div>

      {/* Background Effects */}
      <div className="absolute inset-0 bg-black/30" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 to-transparent" />
    </div>
  );
};