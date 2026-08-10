"use client";

import { FC } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { ArrowDown, Mail, ExternalLink, MapPin, SquareTerminal } from "lucide-react";
import { useMotion } from "@/components/providers/MotionProvider";
import { useNavigation } from "@/components/providers/NavigationProvider";
import { Button } from "@/components/ui/Button";
import { Tooltip } from "@/components/ui/Tooltip";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { Typewriter } from "@/components/hero/Typewriter";
import { scrollToSection } from "@/lib/scroll";
import { heroData } from "@/content/hero/hero";
import { identityData } from "@/content/identity/identity";
import { siteConfig } from "@/lib/site";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

const HeroScene = dynamic(
  () => import("@/components/three/HeroScene").then((m) => m.HeroScene),
  { ssr: false, loading: () => null }
);

const socialIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  GitHub: GitHubIcon,
  LinkedIn: LinkedInIcon,
  Email: Mail,
};

export const HeroWorkspace: FC = () => {
  const { reducedMotion } = useMotion();
  const { setActiveSection } = useNavigation();

  const handleCtaClick = (section: string) => {
    setActiveSection(section);
    scrollToSection(section);
  };

  const handleScroll = () => {
    scrollToSection("identity");
    setActiveSection("identity");
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col items-center justify-center bg-background overflow-hidden"
    >
      {/* ---- Background Effects ---- */}
      <div className="absolute inset-0" aria-hidden="true">
        {/* Desktop aurora wallpaper (no grid) */}
        <div className="absolute -top-32 -left-32 w-[560px] h-[560px] rounded-full bg-[#4ec9b0]/10 blur-3xl animate-pulse-slow" />
        <div className="absolute top-1/3 -right-40 w-[480px] h-[480px] rounded-full bg-[#569cd6]/10 blur-3xl animate-pulse-slow" style={{ animationDelay: "2.5s" }} />
        <div className="absolute bottom-0 left-1/3 w-[520px] h-[360px] rounded-full bg-[#27c93f]/5 blur-3xl" />
        {/* Floating window silhouettes */}
        <div className="hidden lg:block absolute -left-20 top-24 w-64 h-40 rounded-lg border border-white/5 bg-white/[0.02] rotate-[-6deg] shadow-2xl" />
        <div className="hidden lg:block absolute -right-16 top-40 w-56 h-44 rounded-lg border border-white/5 bg-white/[0.02] rotate-[5deg] shadow-2xl" />
        <div className="hidden lg:block absolute left-1/4 bottom-24 w-72 h-36 rounded-lg border border-white/5 bg-white/[0.02] rotate-[-3deg] shadow-2xl" />
      </div>

      {/* 3D Animated Background */}
      <HeroScene
        className="absolute inset-0 z-[1] opacity-60 pointer-events-none"
        reducedMotion={reducedMotion}
      />

      {/* ---- Main Content ---- */}
      <div className="relative z-10 flex-1 w-full max-w-3xl mx-auto px-6 sm:px-8 lg:px-10 py-24 lg:py-16 flex items-center justify-center">
        <motion.div
          initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.7, delay: 0.1, ease: "easeOut" }}
          className="w-full"
        >
          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.01] backdrop-blur-[2px] shadow-2xl">
            {/* Glass top border glow */}
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#4ec9b0]/50 to-transparent" aria-hidden="true" />
            <div className="relative p-6 sm:p-8">
            {/* Terminal prompt: whoami */}
            <div className="space-y-5 text-sm sm:text-base leading-relaxed">
              <div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs sm:text-sm font-medium text-token-mint tracking-widest uppercase">
                    Welcome to YusufOS
                  </p>
                  <motion.h1
                    initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: reducedMotion ? 0 : 0.6, delay: 0.35, ease: "easeOut" }}
                    className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#f0f0f0]"
                  >
                    {heroData.name}
                  </motion.h1>
                  <p className="mt-1.5 text-xs text-text-muted">
                    <span className="text-token-orange">{"//"}</span>{" "}
                    {identityData.technologyDomain} · {heroData.location}
                  </p>
                </div>
              </div>

              {/* Typed roles */}
              <div className="min-h-[40px]">
                <p className="whitespace-nowrap overflow-hidden text-ellipsis">
                  <span className="text-text-muted">$</span>{" "}
                  <span className="text-foreground font-medium">echo $ROLE</span>
                </p>
                <div className="mt-1.5 text-xl sm:text-2xl font-medium text-token-mint">
                  <Typewriter titles={identityData.professionalTitles} reducedMotion={reducedMotion} />
                </div>
              </div>

              {/* Tagline */}
              <p className="text-text-secondary leading-relaxed">
                <span className="text-token-purple font-medium">const</span>{" "}
                <span className="text-token-blue font-medium">mission</span>{" "}
                <span className="text-text-muted">=</span>{" "}
                <span className="text-token-orange">&quot;</span>
                {siteConfig.description.split(". ")[1]}
                <span className="text-token-orange">&quot;</span>
                <span className="text-text-muted">;</span>
              </p>

              {/* Status line */}
              <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-text-muted">
                <span className="inline-flex items-center gap-1.5">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full rounded-full bg-[#27c93f] opacity-75 animate-ping" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-[#27c93f]" />
                  </span>
                  {siteConfig.availability}
                </span>
                <span className="hidden sm:inline text-text-disabled">|</span>
                <span>
                  <MapPin className="h-3 w-3 inline -mt-0.5 mr-1" />
                  {heroData.location}
                </span>
              </p>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <Button
                  size="lg"
                  className="gap-2 font-mono text-sm bg-[#4ec9b0] text-[#0b1210] hover:bg-[#3db89f] shadow-mint-glow"
                  onClick={() => handleCtaClick("mission-control")}
                >
                  <SquareTerminal className="h-4 w-4" />
                  $ run --missions
                </Button>
                <Button
                  variant="ghost"
                  size="lg"
                  className="gap-2 font-mono text-sm text-foreground border border-border hover:bg-white/5"
                  onClick={() => handleCtaClick("identity")}
                >
                  <ArrowDown className="h-4 w-4" />
                  $ man --identity
                </Button>
              </div>

              {/* Socials as terminal links */}
              <div className="flex items-center gap-4 pt-2">
                {siteConfig.socials.map((social) => {
                  const Icon = socialIcons[social.name] ?? ExternalLink;
                  return (
                    <Tooltip key={social.name} content={social.name} side="top">
                      <motion.a
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={cn(
                          "flex items-center justify-center w-10 h-10 rounded-md",
                          "border border-border bg-[#252526] text-text-secondary",
                          "hover:border-[#4ec9b0]/60 hover:text-token-mint hover:bg-[#2d2d2d]",
                          "transition-all duration-200 ease-out"
                        )}
                        whileHover={{ scale: 1.08, y: -2 }}
                        whileTap={{ scale: 0.95 }}
                        aria-label={social.name}
                      >
                        <Icon className="h-4 w-4" />
                      </motion.a>
                    </Tooltip>
                  );
                })}
              </div>
            </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={reducedMotion ? { opacity: 1 } : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: reducedMotion ? 0 : 0.6, delay: 1.2, ease: "easeOut" }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-text-muted hover:text-foreground transition-colors cursor-pointer"
        onClick={handleScroll}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === "Enter" && handleScroll()}
        aria-label="Scroll to next section"
      >
        <motion.div
          animate={reducedMotion ? undefined : { y: [0, 6, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          className="flex items-center justify-center w-9 h-9 rounded-full border border-[#4ec9b0]/40 text-token-mint bg-[#4ec9b0]/10"
          aria-hidden="true"
        >
          <ArrowDown className="h-4 w-4" />
        </motion.div>
        <span className="text-xs font-medium font-mono uppercase tracking-widest">$ scroll</span>
      </motion.div>
    </section>
  );
};
