"use client";

import { FC, useState } from "react";
import { motion } from "framer-motion";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useMotion } from "@/components/providers/MotionProvider";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { AppWindow } from "@/components/ui/AppWindow";
import { GlassCard } from "@/components/ui/GlassCard";
import { ChevronDown, Code, Database, Globe, Server, Brain, Layers, Terminal, Shield, Zap, Layers2, CheckCircle } from "lucide-react";
import { skills } from "@/content/skills/skills";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

interface SkillCategory {
  id: string;
  name: string;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
  skillIds: string[];
}

const categoryMeta: Array<Omit<SkillCategory, "skillIds">> = [
  { id: "languages", name: "Programming Languages", icon: Code, color: "text-blue-500" },
  { id: "ai-ml-dl", name: "AI / Machine Learning", icon: Brain, color: "text-purple-500" },
  { id: "computer-vision", name: "Computer Vision", icon: Layers, color: "text-green-500" },
  { id: "backend", name: "Backend", icon: Server, color: "text-orange-500" },
  { id: "frontend", name: "Frontend", icon: Globe, color: "text-pink-500" },
  { id: "databases", name: "Databases", icon: Database, color: "text-cyan-500" },
  { id: "tools", name: "Tools & Platforms", icon: Terminal, color: "text-gray-500" },
  { id: "data-analytics", name: "Data & Analytics", icon: Zap, color: "text-amber-500" },
  { id: "dsa", name: "Data Structures & Algorithms", icon: Shield, color: "text-indigo-500" },
];

const projectTitles: Record<string, string> = {
  "clearway-ai": "ClearWay AI",
  "lithium-worx": "Lithium Worx",
  informaid: "InformAid",
};

const skillCategories: SkillCategory[] = categoryMeta
  .map((meta) => ({
    ...meta,
    skillIds: skills.filter((skill) => skill.category === meta.id).map((skill) => skill.id),
  }))
  .filter((category) => category.skillIds.length > 0);

export const CapabilitiesMatrix: FC = () => {
  const { reducedMotion } = useMotion();
  const [expandedCategories, setExpandedCategories] = useState<Set<string>>(new Set());

  const toggleCategory = (id: string) => {
    setExpandedCategories((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <section
      id="capabilities"
      className="relative py-12 sm:py-16 lg:py-20"
      aria-labelledby="capabilities-heading"
    >
      <SectionContainer>
        <SectionHeader
          headingId="capabilities-heading"
          label="Capabilities"
          title="Capabilities Matrix"
          description="Technical skills organized by domain, mapped to the projects they power."
        />

        <AppWindow
          appName="Skills Manager"
          accent="#c586c0"
          tilt="left"
          menu={["File", "Edit", "View", "Window", "Help"]}
          sidebar={
            <div className="p-3">
              <div className="flex items-center gap-2 px-2 py-1.5 text-xs font-semibold text-text-muted uppercase tracking-wider">
                <Layers2 className="h-3.5 w-3.5" />
                Categories
              </div>
              <div className="mt-1 space-y-0.5">
                {skillCategories.map((category) => {
                  const isExpanded = expandedCategories.has(category.id);
                  return (
                    <button
                      key={category.id}
                      onClick={() => toggleCategory(category.id)}
                      className={cn(
                        "win-sidebar-item w-full",
                        isExpanded && "win-sidebar-active"
                      )}
                    >
                      <span style={{ color: "#c586c0" }}>
                        <category.icon className="h-3.5 w-3.5" />
                      </span>
                      <span className="flex-1 text-left truncate">{category.name}</span>
                      <span className="text-xs opacity-60">{category.skillIds.length}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          }
          statusbar={
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle className="h-3 w-3" />
              {skills.length} skills · {skillCategories.length} domains
            </span>
          }
          className="shadow-2xl"
        >
          <div className="p-6">
          <motion.div
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: reducedMotion ? 0 : 0.4, delay: 0.1 }}
            className="space-y-2.5"
          >
            {skillCategories.map((category, catIndex) => {
              const isExpanded = expandedCategories.has(category.id);
              const categorySkills = skills.filter((skill) => category.skillIds.includes(skill.id));
              return (
                <motion.div
                  key={category.id}
                  initial={reducedMotion ? { opacity: 1 } : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: reducedMotion ? 0 : 0.4, delay: catIndex * 0.05 }}
                >
                  <GlassCard
                    elevation={2}
                    padding="p-0"
                    className={cn(
                      "group relative overflow-hidden transition-all duration-300 bg-[#252526]/60",
                      isExpanded && "ring-1 ring-[#c586c0]/20"
                    )}
                  >
                  <motion.button
                    onClick={() => toggleCategory(category.id)}
                    className="w-full px-3 py-2.5 flex items-center gap-3 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                    aria-expanded={isExpanded}
                    whileHover={{ x: 4 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <div className={cn("p-1.5 rounded-md flex-shrink-0", category.color, "bg-muted/50")}>
                      <category.icon className="h-3.5 w-3.5" aria-hidden="true" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm font-semibold text-foreground leading-tight">
                        {category.name}
                      </h3>
                    </div>
                    <span className="text-xs text-muted-foreground whitespace-nowrap">
                      {categorySkills.length} technologies
                    </span>
                    <motion.div
                      className={cn(
                        "flex items-center gap-3 text-muted-foreground transition-colors",
                        "group-hover:text-foreground"
                      )}
                      animate={{ rotate: isExpanded ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <ChevronDown className="h-5 w-5" />
                      <span className="text-sm font-medium hidden sm:block">
                        {isExpanded ? "Collapse" : "Expand"}
                      </span>
                    </motion.div>
                  </motion.button>

                  <motion.div
                    initial={false}
                    animate={{ height: isExpanded ? "auto" : 0, opacity: isExpanded ? 1 : 0 }}
                    transition={{ duration: reducedMotion ? 0 : 0.3, ease: "easeInOut" }}
                    className="overflow-hidden px-5 pb-5 lg:pb-6"
                  >
                    <div className="space-y-3 pt-2 border-t border-border/30">
                      {categorySkills.map((skill, skillIndex) => (
                        <motion.div
                          key={skill.id}
                          initial={reducedMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: reducedMotion ? 0 : 0.3, delay: catIndex * 0.05 + skillIndex * 0.03 }}
                          className="p-3 rounded-lg bg-background/50 hover:bg-background/80 transition-colors"
                        >
                          <div className="flex items-center justify-between gap-3">
                            <span className="text-lg font-medium text-foreground truncate">{skill.name}</span>
                            {skill.relatedProjects && skill.relatedProjects.length > 0 && (
                              <span className="text-xs text-muted-foreground whitespace-nowrap">
                                {skill.relatedProjects.map((id) => projectTitles[id] ?? id).join(", ")}
                              </span>
                            )}
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                </GlassCard>
              </motion.div>
            );
          })}
          </motion.div>
          </div>
          </AppWindow>
      </SectionContainer>
    </section>
  );
};
