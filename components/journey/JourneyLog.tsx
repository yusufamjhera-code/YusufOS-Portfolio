"use client";

import { FC, useCallback, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import {
  motion,
  useScroll,
  useTransform,
  useMotionValueEvent,
} from "framer-motion";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useMotion } from "@/components/providers/MotionProvider";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { AppWindow } from "@/components/ui/AppWindow";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";
import {
  Code,
  Server,
  Database,
  Globe,
  Zap,
  Shield,
  GitBranch,
  CheckCircle,
  Briefcase,
  History,
  GitCommitHorizontal,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { experience } from "@/content/experience/experience";
import { research } from "@/content/research/research";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

const JourneyScene = dynamic(
  () => import("@/components/three/JourneyScene").then((m) => m.JourneyScene),
  { ssr: false, loading: () => null }
);

const projectTitles: Record<string, string> = {
  "clearway-ai": "ClearWay AI",
  "lithium-worx": "Lithium Worx",
  informaid: "InformAid",
};

const techIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  python: Code,
  pytorch: Server,
  yolov8: Zap,
  opencv: Shield,
  react: Code,
  vite: Zap,
  "tailwind css": Globe,
  firebase: Database,
  "framer motion": Zap,
  "webgl (ogl)": Globe,
  mongodb: Database,
  "express.js": Server,
  "node.js": Server,
  git: GitBranch,
};

export const JourneyLog: FC = () => {
  const { reducedMotion } = useMotion();

  const trackRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [slideWidth, setSlideWidth] = useState(0);

  const { scrollYProgress } = useScroll({
    target: stickyRef,
    offset: ["start start", "end end"],
  });

  const x = useTransform(
    scrollYProgress,
    [0, 1],
    [0, -(experience.length - 1) * slideWidth]
  );

  useMotionValueEvent(scrollYProgress, "change", (value) => {
    const idx = Math.round(value * (experience.length - 1));
    setActiveIndex(Math.min(experience.length - 1, Math.max(0, idx)));
  });

  const measure = useCallback(() => {
    if (trackRef.current) {
      setSlideWidth(trackRef.current.offsetWidth);
    }
  }, []);

  useEffect(() => {
    measure();
    const ro = new ResizeObserver(measure);
    if (trackRef.current) ro.observe(trackRef.current);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [measure]);

  const goTo = (index: number) => {
    const clamped = Math.min(experience.length - 1, Math.max(0, index));
    const el = stickyRef.current;
    if (!el) return;
    const sectionTop = el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({
      top: sectionTop + clamped * window.innerHeight,
      behavior: "smooth",
    });
  };

  return (
    <section
      id="journey"
      className="relative"
      aria-labelledby="journey-heading"
    >
      <SectionContainer>
        <SectionHeader
          headingId="journey-heading"
          label="Journey Log"
          title="Professional Journey"
          description="Professional milestones, roles, and growth trajectory. Each entry represents a chapter in my engineering journey."
        />
      </SectionContainer>

      <div
        ref={stickyRef}
        className="relative"
        style={{ height: `${experience.length * 100}svh` }}
      >
        <div className="sticky top-0 h-svh flex items-center justify-center overflow-hidden">
          <SectionContainer className="w-full">
            <AppWindow
              appName="Timeline"
              accent="#27c93f"
              tilt="none"
              menu={["File", "Edit", "View", "History", "Help"]}
              sidebar={
                <div className="p-3">
                  <div className="flex items-center gap-2 px-2 py-1.5 text-xs font-semibold text-text-muted uppercase tracking-wider">
                    <History className="h-3.5 w-3.5" />
                    History
                  </div>
                  <div className="mt-1 space-y-0.5">
                    <div className="win-sidebar-item win-sidebar-active">
                      <GitCommitHorizontal className="h-3.5 w-3.5" style={{ color: "#27c93f" }} />
                      commits
                    </div>
                    {experience.map((exp, index) => (
                      <button
                        key={exp.id}
                        onClick={() => goTo(index)}
                        className={cn(
                          "win-sidebar-item pl-7 w-full text-left",
                          index === activeIndex && "win-sidebar-active"
                        )}
                      >
                        <Briefcase className="h-3.5 w-3.5" style={{ color: "#569cd6" }} />
                        <span className="truncate">{exp.role}</span>
                      </button>
                    ))}
                  </div>
                </div>
              }
              statusbar={
                <span className="inline-flex items-center gap-1.5">
                  <GitBranch className="h-3 w-3" />
                  main · {experience.length} commits · {activeIndex + 1}/{experience.length}
                </span>
              }
              className="shadow-2xl app-window-glass h-[calc(100svh-6rem)] flex flex-col"
              bodyClassName="flex-1 min-h-0 flex flex-col relative overflow-hidden"
            >
              {/* 3D scene behind the timeline cards */}
              {!reducedMotion && (
                <JourneyScene className="absolute inset-0 z-0 pointer-events-none" progress={scrollYProgress} />
              )}

              {/* Horizontal timeline track */}
              <div ref={trackRef} className="relative z-10 flex-1 min-h-0 overflow-hidden">
                <motion.div style={{ x }} className="flex h-full" aria-live="polite">
                  {/* Horizontal timeline line */}
                  <div
                    className="absolute top-10 left-0 right-0 h-0.5 bg-gradient-to-r from-[#27c93f]/50 via-[#27c93f]/20 to-transparent"
                    aria-hidden="true"
                  />
                  {experience.map((exp, index) => (
                    <div
                      key={exp.id}
                      className="relative h-full w-full flex-shrink-0 flex items-center justify-center px-4 sm:px-8 py-6"
                    >
                      {/* Timeline dot */}
                      <div
                        className={cn(
                          "absolute top-6 w-8 h-8 rounded-full border-2 flex items-center justify-center z-10 transition-all duration-300",
                          index <= activeIndex
                            ? "border-[#27c93f] bg-[#27c93f]/20 text-[#27c93f]"
                            : "border-white/20 bg-background text-text-muted"
                        )}
                        aria-hidden="true"
                      >
                        <Briefcase className="h-4 w-4" />
                      </div>

                      <JourneyCard exp={exp} index={index} total={experience.length} reducedMotion={reducedMotion} />
                    </div>
                  ))}
                </motion.div>
              </div>

              {/* Controls */}
              <div className="relative z-10 flex items-center justify-between px-4 sm:px-6 py-3 border-t border-border/50">
                <button
                  onClick={() => goTo(activeIndex - 1)}
                  disabled={activeIndex === 0}
                  aria-label="Previous chapter"
                  className="p-1.5 rounded-md text-text-muted hover:text-[#27c93f] hover:bg-white/5 disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-text-muted transition-colors"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <div className="flex items-center gap-2" aria-hidden="true">
                  {experience.map((exp, index) => (
                    <button
                      key={exp.id}
                      onClick={() => goTo(index)}
                      aria-label={`Go to ${exp.role}`}
                      className={cn(
                        "h-1.5 rounded-full transition-all duration-300",
                        index === activeIndex
                          ? "w-8 bg-[#27c93f]"
                          : "w-3 bg-white/15 hover:bg-white/30"
                      )}
                    />
                  ))}
                </div>
                <button
                  onClick={() => goTo(activeIndex + 1)}
                  disabled={activeIndex === experience.length - 1}
                  aria-label="Next chapter"
                  className="p-1.5 rounded-md text-text-muted hover:text-[#27c93f] hover:bg-white/5 disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-text-muted transition-colors"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>

              {/* Summary Stats */}
              <div className="relative z-10 grid grid-cols-3 gap-3 px-4 sm:px-6 py-3 border-t border-border/50 bg-background/40 backdrop-blur-sm">
                <div className="text-center">
                  <div className="text-2xl font-bold text-[#27c93f]">{experience.length}</div>
                  <div className="text-xs text-muted-foreground">Professional Roles</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-[#27c93f]">{research.length}</div>
                  <div className="text-xs text-muted-foreground">Publication</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-[#27c93f]">
                    {new Set(experience.flatMap((e) => e.technologies)).size}
                  </div>
                  <div className="text-xs text-muted-foreground">Technologies Used</div>
                </div>
              </div>
            </AppWindow>
          </SectionContainer>
        </div>
      </div>
    </section>
  );
};

interface JourneyCardProps {
  exp: (typeof experience)[number];
  index: number;
  total: number;
  reducedMotion: boolean;
}

function JourneyCard({ exp, index, total, reducedMotion }: JourneyCardProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      const canScroll = el.scrollHeight > el.clientHeight;
      if (!canScroll) return;
      const atTop = el.scrollTop <= 0;
      const atBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 1;
      if ((e.deltaY > 0 && !atBottom) || (e.deltaY < 0 && !atTop)) {
        e.preventDefault();
        el.scrollTop += e.deltaY;
      }
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, []);

  return (
    <motion.div
      initial={reducedMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: reducedMotion ? 0 : 0.5, ease: "easeOut" }}
      className="w-full max-w-3xl h-full flex flex-col pt-8"
    >
      <GlassCard
        elevation={2}
        className="relative overflow-hidden rounded-xl border border-white/10 bg-[#1e1e1e]/60 backdrop-blur-sm flex flex-col"
      >
        <div ref={scrollRef} className="flex-1 min-h-0 p-6 sm:p-7 space-y-4 overflow-y-auto" style={{ scrollbarWidth: "thin" }}>
          {/* Header */}
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <Badge variant="secondary" className="text-sm">
                  {exp.duration}
                </Badge>
                <span className="text-xs text-muted-foreground">
                  #{total - index}
                </span>
              </div>
              <h3 className="text-xl font-bold text-foreground mb-1">
                {exp.role}
              </h3>
              <p className="text-[#27c93f] font-medium">{exp.organization}</p>
            </div>
            <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-[#27c93f]/10 flex items-center justify-center">
              <Briefcase className="h-6 w-6 text-[#27c93f]" />
            </div>
          </div>

          {/* Description */}
          <p className="text-muted-foreground leading-relaxed">
            {exp.description}
          </p>

          {/* Technologies */}
          <div className="flex flex-wrap gap-1.5 pt-2 border-t border-border/50">
            {exp.technologies.slice(0, 8).map((tech) => {
              const Icon = techIcons[tech.toLowerCase()] || Code;
              return (
                <Badge key={tech} variant="outline" className="text-xs px-2 py-0.5 gap-1">
                  <Icon className="h-3 w-3" />
                  {tech}
                </Badge>
              );
            })}
            {exp.technologies.length > 8 && (
              <Badge variant="outline" className="text-xs px-2 py-0.5">
                +{exp.technologies.length - 8} more
              </Badge>
            )}
          </div>

          {/* Achievements */}
          <div className="space-y-2 pt-3 border-t border-border/50">
            <h4 className="text-sm font-semibold text-foreground flex items-center gap-1">
              <CheckCircle className="h-3.5 w-3.5" />
              Key Achievements
            </h4>
            <ul className="space-y-1 text-sm text-muted-foreground">
              {exp.achievements.map((achievement, i) => (
                <li key={i} className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 text-[#27c93f]/60 mt-0.5 flex-shrink-0" />
                  <span>{achievement}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Related Projects */}
          {exp.relatedProjects.length > 0 && (
            <div className="pt-3 border-t border-border/50">
              <h4 className="text-sm font-semibold text-foreground mb-2">Related Missions</h4>
              <div className="flex flex-wrap gap-1.5">
                {exp.relatedProjects.map((project) => (
                  <Badge key={project} variant="default" className="text-xs px-2 py-0.5">
                    {projectTitles[project] ?? project}
                  </Badge>
                ))}
              </div>
            </div>
          )}
        </div>
      </GlassCard>
    </motion.div>
  );
}
