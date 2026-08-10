"use client";

import { FC } from "react";
import { motion } from "framer-motion";
import { useMotion } from "@/components/providers/MotionProvider";
import { ExternalLink, Code, Terminal, GitBranch, Mail } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { siteConfig } from "@/lib/site";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export const VersionPanel: FC = () => {
  const { reducedMotion } = useMotion();

  const techStack = Object.entries(siteConfig.versions).map(([name, version]) => ({
    name: `${name} ${version}`,
    icon: Code,
  }));

  return (
    <motion.footer
      className="relative border-t border-border/50 bg-background/50 backdrop-blur-sm"
      initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: reducedMotion ? 0 : 0.6, ease: "easeOut" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <motion.div
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: reducedMotion ? 0 : 0.6, delay: 0.1, ease: "easeOut" }}
          className="space-y-8"
        >
          {/* Main Content */}
          <div className="grid gap-8 md:grid-cols-3 lg:grid-cols-5">
            {/* Brand */}
            <div className="lg:col-span-2 space-y-4">
              <div className="flex items-center gap-2">
                <motion.div
                  className="p-2 rounded-xl bg-gradient-to-br from-primary to-primary/70"
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                >
                  <Terminal className="h-6 w-6 text-white" />
                </motion.div>
                <span className="text-xl font-bold tracking-tight">YusufOS</span>
              </div>
              <p className="text-muted-foreground text-sm max-w-xs">
                {siteConfig.tagline} — Built with precision, engineered for impact.
              </p>
              <div className="flex flex-wrap gap-2 pt-2">
                {techStack.map((tech) => (
                  <motion.span
                    key={tech.name}
                    whileHover={{ scale: 1.1 }}
                    className={cn(
                      "inline-flex items-center gap-1 px-2 py-1 text-xs rounded-full",
                      "bg-muted/50 border border-border/50",
                      "text-primary"
                    )}
                  >
                    <tech.icon className="h-3 w-3" />
                    {tech.name}
                  </motion.span>
                ))}
              </div>
            </div>

            {/* Links */}
            <nav className="space-y-4" aria-label="Footer navigation">
              <h3 className="font-semibold text-foreground">Navigate</h3>
              <ul className="space-y-2">
                {[
                  { label: "Home", href: "#home" },
                  { label: "Identity", href: "#identity" },
                  { label: "Mission Control", href: "#mission-control" },
                  { label: "Research Lab", href: "#research-lab" },
                  { label: "Capabilities", href: "#capabilities" },
                  { label: "Knowledge Base", href: "#knowledge-base" },
                  { label: "Journey Log", href: "#journey" },
                  { label: "Connect", href: "#contact" },
                ].map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Social */}
            <nav className="space-y-4" aria-label="Social links">
              <h3 className="font-semibold text-foreground">Connect</h3>
              <div className="flex gap-3">
                {[
                  { label: "GitHub", icon: GitBranch, href: siteConfig.github, color: "hover:text-white" },
                  { label: "LinkedIn", icon: ExternalLink, href: siteConfig.linkedin, color: "hover:text-blue-400" },
                  { label: "Email", icon: Mail, href: `mailto:${siteConfig.email}`, color: "hover:text-red-400" },
                ].map((social) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      "p-2 rounded-lg bg-muted/50 border border-border/50",
                      "text-muted-foreground transition-colors",
                      social.color
                    )}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    aria-label={social.label}
                  >
                    <social.icon className="h-5 w-5" />
                  </motion.a>
                ))}
              </div>
            </nav>
          </div>
        </motion.div>

        {/* Divider */}
        <motion.hr
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: reducedMotion ? 0 : 0.5, delay: 0.3 }}
          className="border-border/50"
        />

        {/* Bottom */}
        <motion.div
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.5, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground"
        >
          <div className="flex items-center gap-4 flex-wrap justify-center sm:justify-start">
            <span>© 2026 Yusuf Amjherawala</span>
            <span className="hidden sm:inline">•</span>
            <span>All rights reserved</span>
            <span className="hidden sm:inline">•</span>
            <span className="font-mono">v1.0.0</span>
            <span className="hidden sm:inline">•</span>
            <span className="font-mono">Build 2026.07</span>
          </div>

          <div className="flex items-center gap-3">
            <span className="px-2 py-1 text-xs rounded-full bg-primary/10 text-primary font-medium">
              Workspace Online
            </span>
            <motion.div
              className="w-2 h-2 rounded-full bg-green-500"
              animate={{ opacity: [1, 0.5, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              aria-hidden="true"
            />
          </div>
        </motion.div>
      </div>
    </motion.footer>
  );
};