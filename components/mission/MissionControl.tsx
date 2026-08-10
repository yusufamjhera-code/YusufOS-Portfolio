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
  ExternalLink,
  Code,
  Layout,
  Zap,
  Database,
  Cpu,
  Cloud,
  FileText,
  FolderOpen,
  GitBranch,
  CheckCircle,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { projects } from "@/content/projects/projects";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

const MissionScene = dynamic(
  () => import("@/components/three/MissionScene").then((m) => m.MissionScene),
  { ssr: false, loading: () => null }
);

const techStackIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  python: Code,
  pytorch: Cpu,
  yolo: Zap,
  opencv: Layout,
  easyocr: Database,
  "knowledge distillation": Cpu,
  react: Code,
  vite: Zap,
  "tailwind css": Layout,
  firebase: Cloud,
  "framer motion": Zap,
  webgl: Layout,
  mongodb: Database,
  "express.js": Code,
  "node.js": Code,
};

export const MissionControl: FC = () => {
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
    [0, -(projects.length - 1) * slideWidth]
  );

  const zoom = useTransform(scrollYProgress, [0, 1], [1, 5]);

  useMotionValueEvent(scrollYProgress, "change", (value) => {
    const idx = Math.round(value * (projects.length - 1));
    setActiveIndex(Math.min(projects.length - 1, Math.max(0, idx)));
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
    const clamped = Math.min(projects.length - 1, Math.max(0, index));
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
      id="mission-control"
      className="relative"
      aria-labelledby="mission-control-heading"
    >
      <SectionContainer>
        <SectionHeader
          headingId="mission-control-heading"
          label="Mission Control"
          title="Engineering Missions"
          description="Engineering case studies showcasing real-world problem solving, architectural decisions, and measurable outcomes."
        />
      </SectionContainer>

      <div
        ref={stickyRef}
        className="relative"
        style={{ height: `${projects.length * 100}svh` }}
      >
        <div className="sticky top-0 h-svh flex items-center justify-center overflow-hidden">
          <SectionContainer className="w-full">
            <AppWindow
              appName="Mission Control"
              accent="#4ec9b0"
              tilt="none"
              menu={["File", "Edit", "Selection", "View", "Go", "Run", "Help"]}
              sidebar={
                <div className="p-3">
                  <div className="flex items-center gap-2 px-2 py-1.5 text-xs font-semibold text-text-muted uppercase tracking-wider">
                    <FolderOpen className="h-3.5 w-3.5" />
                    Explorer
                  </div>
                  <div className="mt-1 space-y-0.5">
                    <div className="win-sidebar-item win-sidebar-active">
                      <FolderOpen className="h-3.5 w-3.5" style={{ color: "#4ec9b0" }} />
                      PROJECTS
                    </div>
                    {projects.map((project, index) => (
                      <button
                        key={project.id}
                        onClick={() => goTo(index)}
                        className={cn(
                          "win-sidebar-item pl-7 w-full text-left",
                          index === activeIndex && "win-sidebar-active"
                        )}
                      >
                        <Code className="h-3.5 w-3.5" style={{ color: "#569cd6" }} />
                        {project.slug ?? project.id}.tsx
                      </button>
                    ))}
                    <div className="win-sidebar-item">
                      <GitBranch className="h-3.5 w-3.5" style={{ color: "#ce9178" }} />
                      git log
                    </div>
                  </div>
                </div>
              }
              statusbar={
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle className="h-3 w-3" />
                  {projects.length} missions · main · {activeIndex + 1}/{projects.length}
                </span>
              }
              className="shadow-2xl h-[calc(100svh-6rem)] flex flex-col"
              bodyClassName="flex-1 min-h-0 flex flex-col relative overflow-hidden"
            >
              {/* 3D model behind the cards */}
              <MissionScene
                className="absolute inset-0 z-0 pointer-events-none"
                reducedMotion={reducedMotion}
                zoom={zoom}
              />

              {/* Horizontal project track */}
              <div ref={trackRef} className="relative z-10 flex-1 min-h-0 overflow-hidden">
                <motion.div
                  style={{ x }}
                  className="flex h-full"
                  aria-live="polite"
                >
                  {projects.map((project) => (
                    <div
                      key={project.id}
                      className="h-full w-full flex-shrink-0 flex items-center justify-center px-4 sm:px-6 py-4"
                    >
                      <ProjectCard project={project} reducedMotion={reducedMotion} />
                    </div>
                  ))}                </motion.div>
              </div>

              {/* Progress + controls */}
              <div className="relative z-10 flex items-center justify-between px-4 sm:px-6 py-3 border-t border-border/50">
                <button
                  onClick={() => goTo(activeIndex - 1)}
                  disabled={activeIndex === 0}
                  aria-label="Previous project"
                  className="p-1.5 rounded-md text-text-muted hover:text-token-mint hover:bg-white/5 disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-text-muted transition-colors"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <div className="flex items-center gap-2" aria-hidden="true">
                  {projects.map((project, index) => (
                    <button
                      key={project.id}
                      onClick={() => goTo(index)}
                      aria-label={`Go to ${project.title}`}
                      className={cn(
                        "h-1.5 rounded-full transition-all duration-300",
                        index === activeIndex
                          ? "w-8 bg-[#4ec9b0]"
                          : "w-3 bg-white/15 hover:bg-white/30"
                      )}
                    />
                  ))}
                </div>
                <button
                  onClick={() => goTo(activeIndex + 1)}
                  disabled={activeIndex === projects.length - 1}
                  aria-label="Next project"
                  className="p-1.5 rounded-md text-text-muted hover:text-token-mint hover:bg-white/5 disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-text-muted transition-colors"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>

              {/* CTA */}
              <div className="relative z-10 flex items-center justify-center p-4 border-t border-border/50 bg-background/40 backdrop-blur-sm">
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center gap-2 rounded-md bg-[#4ec9b0] px-5 py-2.5 text-base font-medium text-[#0b1210] hover:bg-[#3db89f] transition-colors"
                >
                  Discuss Your Project
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            </AppWindow>
          </SectionContainer>
        </div>
      </div>
    </section>
  );
};

interface ProjectCardProps {
  project: (typeof projects)[number];
  reducedMotion: boolean;
}

function ProjectCard({ project, reducedMotion }: ProjectCardProps) {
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
      initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: reducedMotion ? 0 : 0.5, ease: "easeOut" }}
      className="w-full max-w-3xl h-full flex flex-col"
    >
      <GlassCard
        elevation={3}
        className={cn(
          "relative overflow-hidden rounded-xl border border-white/10 bg-[#1e1e1e]/20 backdrop-blur-sm flex flex-col",
          project.featured && "ring-1 ring-[#4ec9b0]/40"
        )}
      >
        <div ref={scrollRef} className="flex-1 min-h-0 p-6 sm:p-8 space-y-5 overflow-y-auto" style={{ scrollbarWidth: "thin" }}>
          {/* Header */}
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1 min-w-0">
              <p className="text-xs font-mono text-token-mint mb-1.5">
                <span className="text-text-muted">~/projects/</span>
                {project.slug ?? project.id}.tsx
              </p>
              <h3 className="text-2xl font-bold text-foreground">{project.title}</h3>
              <Badge variant="secondary" className="mt-2 text-sm">
                {project.status}
              </Badge>
            </div>
            {project.featured && (
              <Badge variant="default" className="flex-shrink-0">
                Featured
              </Badge>
            )}
          </div>

          {/* Description */}
          <p className="text-text-secondary text-sm sm:text-base leading-relaxed">
            {project.description}
          </p>

          {/* Problem & Solution */}
          {(project.problem || project.solution) && (
            <div className="space-y-2 pt-4 border-t border-border/50">
              {project.problem && (
                <div className="flex items-start gap-2 text-sm">
                  <span className="text-token-orange font-mono flex-shrink-0">▸</span>
                  <span className="text-text-muted font-medium">Problem:</span>
                  <span className="text-foreground/80">{project.problem}</span>
                </div>
              )}
              {project.solution && (
                <div className="flex items-start gap-2 text-sm">
                  <span className="text-token-mint font-mono flex-shrink-0">▸</span>
                  <span className="text-text-muted font-medium">Solution:</span>
                  <span className="text-foreground/80">{project.solution}</span>
                </div>
              )}
            </div>
          )}

          {/* Tech Stack */}
          <div className="flex flex-wrap gap-1.5">
            {project.techStack.slice(0, 6).map((tech) => {
              const Icon = techStackIcons[tech.toLowerCase()] || Code;
              return (
                <Badge key={tech} variant="outline" className="text-xs px-2 py-0.5 gap-1">
                  <Icon className="h-3 w-3" />
                  {tech}
                </Badge>
              );
            })}
            {project.techStack.length > 6 && (
              <Badge variant="outline" className="text-xs px-2 py-0.5">
                +{project.techStack.length - 6} more
              </Badge>
            )}
          </div>

          {/* Features */}
          <div className="grid sm:grid-cols-2 gap-1.5 pt-4 border-t border-border/50">
            {project.features.slice(0, 4).map((feature, i) => (
              <div key={i} className="flex items-start gap-2 text-sm text-text-secondary">
                <span className="text-token-blue mt-0.5 flex-shrink-0">▸</span>
                <span className="text-foreground/80">{feature}</span>
              </div>
            ))}
            {project.features.length > 4 && (
              <div className="flex items-center gap-2 text-sm text-text-muted">
                <span>▸</span>
                <span>+{project.features.length - 4} more features</span>
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="flex flex-wrap gap-2 pt-4 border-t border-border/50">
            {project.liveDemo && (
              <a
                href={project.liveDemo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md bg-[#4ec9b0] px-3 py-1.5 text-sm font-medium text-[#0b1210] hover:bg-[#3db89f] transition-colors"
              >
                <ExternalLink className="h-4 w-4" />
                View Live
              </a>
            )}
            {project.status === "Published" && (
              <a
                href="#research-lab"
                className="inline-flex items-center gap-1.5 rounded-md border border-border px-3 py-1.5 text-sm text-text-secondary hover:text-foreground hover:bg-white/5 transition-colors"
              >
                <FileText className="h-4 w-4" />
                Publication
              </a>
            )}
          </div>
        </div>
      </GlassCard>
    </motion.div>
  );
}
