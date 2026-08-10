"use client";

import { useMemo } from "react";
import {
  Home,
  User,
  Briefcase,
  FlaskConical,
  Cpu,
  GraduationCap,
  Timeline,
  Mail,
  Sun,
  Moon,
  Monitor,
  FileText,
  Send,
  Info,
  Accessibility,
} from "lucide-react";
import { useNavigation } from "@/components/providers/NavigationProvider";
import { useTheme } from "@/components/providers/ThemeProvider";
import { useMotion } from "@/components/providers/MotionProvider";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { siteConfig } from "@/lib/site";
import type { CommandItem } from "@/components/navigation/CommandPalette";

export const useCommandPaletteCommands = (): CommandItem[] => {
  const { setActiveSection, closeCommandPalette } = useNavigation();
  const { theme, setTheme } = useTheme();
  const { reducedMotion, setReducedMotion } = useMotion();

  return useMemo(() => {
    const navigate = (section: string) => {
      setActiveSection(section);
      closeCommandPalette();
      requestAnimationFrame(() => {
        const element = document.getElementById(section);
        if (element) {
          element.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
        }
      });
    };

    const openUrl = (url: string) => {
      closeCommandPalette();
      window.open(url, "_blank", "noopener,noreferrer");
    };

    const switchTheme = (next: "light" | "dark" | "system") => {
      setTheme(next);
      closeCommandPalette();
    };

    const navigationCommands: CommandItem[] = [
      { id: "go-home", name: "Go to Home", description: "Scroll to hero", icon: <Home className="h-5 w-5" />, keywords: ["hero", "start", "top"], group: "Navigate", action: () => navigate("home") },
      { id: "go-identity", name: "Go to Identity", description: "About and professional summary", icon: <User className="h-5 w-5" />, keywords: ["about", "who am i"], group: "Navigate", action: () => navigate("identity") },
      { id: "go-missions", name: "Go to Mission Control", description: "Projects and case studies", icon: <Briefcase className="h-5 w-5" />, keywords: ["projects", "missions", "work"], group: "Navigate", action: () => navigate("mission-control") },
      { id: "go-research", name: "Go to Research Lab", description: "IEEE publication and research", icon: <FlaskConical className="h-5 w-5" />, keywords: ["paper", "ieee", "publication"], group: "Navigate", action: () => navigate("research-lab") },
      { id: "go-capabilities", name: "Go to Capabilities", description: "Skills and technologies", icon: <Cpu className="h-5 w-5" />, keywords: ["skills", "tech", "stack"], group: "Navigate", action: () => navigate("capabilities") },
      { id: "go-knowledge", name: "Go to Knowledge Base", description: "Education and certifications", icon: <GraduationCap className="h-5 w-5" />, keywords: ["education", "degrees", "certifications"], group: "Navigate", action: () => navigate("knowledge-base") },
      { id: "go-journey", name: "Go to Journey Log", description: "Experience timeline", icon: <Timeline className="h-5 w-5" />, keywords: ["experience", "timeline", "history"], group: "Navigate", action: () => navigate("journey") },
      { id: "go-contact", name: "Go to Contact", description: "Get in touch", icon: <Mail className="h-5 w-5" />, keywords: ["email", "hire", "message"], group: "Navigate", action: () => navigate("contact") },
    ];

    const actionCommands: CommandItem[] = [
      { id: "download-resume", name: "Download Resume", description: siteConfig.resume.path, icon: <FileText className="h-5 w-5" />, keywords: ["cv", "pdf", "download"], group: "Actions", action: () => { closeCommandPalette(); window.open(siteConfig.resume.path, "_blank", "noopener,noreferrer"); } },
      { id: "send-email", name: "Send Email", description: siteConfig.email, icon: <Send className="h-5 w-5" />, keywords: ["mail", "contact", "reach"], group: "Actions", action: () => { closeCommandPalette(); window.location.href = `mailto:${siteConfig.email}`; } },
      { id: "view-github", name: "View GitHub", description: siteConfig.github, icon: <GitHubIcon className="h-5 w-5" />, keywords: ["code", "repo", "profile"], group: "Actions", action: () => openUrl(siteConfig.github) },
      { id: "view-linkedin", name: "View LinkedIn", description: siteConfig.linkedin, icon: <LinkedInIcon className="h-5 w-5" />, keywords: ["profile", "network", "resume"], group: "Actions", action: () => openUrl(siteConfig.linkedin) },
    ];

    const themeCommands: CommandItem[] = [
      { id: "theme-dark", name: "Use Dark Theme", description: "Current: " + (theme === "dark" ? "dark" : theme === "light" ? "light" : "system"), icon: <Moon className="h-5 w-5" />, keywords: ["dark", "mode", "night"], group: "Theme", action: () => switchTheme("dark") },
      { id: "theme-light", name: "Use Light Theme", description: "Current: " + (theme === "dark" ? "dark" : theme === "light" ? "light" : "system"), icon: <Sun className="h-5 w-5" />, keywords: ["light", "mode", "day"], group: "Theme", action: () => switchTheme("light") },
      { id: "theme-system", name: "Use System Theme", description: "Follow OS preference", icon: <Monitor className="h-5 w-5" />, keywords: ["auto", "default", "system"], group: "Theme", action: () => switchTheme("system") },
      { id: "toggle-motion", name: reducedMotion ? "Enable Animations" : "Reduce Motion", description: reducedMotion ? "Re-enable all animations" : "Minimize animations for accessibility", icon: <Accessibility className="h-5 w-5" />, keywords: ["animation", "a11y", "accessibility", "motion"], group: "Theme", action: () => { setReducedMotion(!reducedMotion); closeCommandPalette(); } },
    ];

    const systemCommands: CommandItem[] = [
      { id: "about-yusufos", name: "About YusufOS", description: `${siteConfig.title} • ${siteConfig.build}`, icon: <Info className="h-5 w-5" />, keywords: ["info", "version", "system"], group: "System", action: () => navigate("contact") },
    ];

    return [...navigationCommands, ...actionCommands, ...themeCommands, ...systemCommands];
  }, [setActiveSection, closeCommandPalette, reducedMotion, setReducedMotion, theme, setTheme]);
};
