"use client";

import { FC } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { useMotion } from "@/components/providers/MotionProvider";
import { GitBranch, Mail, ExternalLink, Code, Zap, Brain, Sparkles } from "lucide-react";
import { siteConfig } from "@/lib/site";

const ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  Code,
  Terminal: Code,
  Zap,
  Brain,
};

const TECH_STACK = siteConfig.stack.map((tech) => ({
  name: tech.name,
  icon: ICONS[tech.icon] ?? Code,
  color: "text-primary",
}));

const SOCIAL_LINKS = [
  { name: "GitHub", icon: GitBranch, href: siteConfig.github, color: "hover:text-white" },
  { name: "LinkedIn", icon: ExternalLink, href: siteConfig.linkedin, color: "hover:text-[#569cd6]" },
  { name: "Email", icon: Mail, href: `mailto:${siteConfig.email}`, color: "hover:text-[#ff5f56]" },
];

export const SystemFooter: FC = () => {
  const { reducedMotion } = useMotion();

  return (
    <footer
      className="relative border-t border-border/50 bg-background/50 backdrop-blur-sm"
      aria-labelledby="footer-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <motion.div
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: reducedMotion ? 0 : 0.6, ease: "easeOut" }}
          className="space-y-8"
        >
          {/* Main Content */}
          <div className="grid gap-8 md:grid-cols-2">
            {/* Brand */}
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <motion.div
                  className="p-2 rounded-xl bg-gradient-to-br from-primary to-primary/70"
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                >
                  <Sparkles className="h-6 w-6 text-primary-foreground" />
                </motion.div>
                <span className="text-xl font-bold tracking-tight">YusufOS</span>
              </div>
              <p className="text-muted-foreground text-sm max-w-xs">
                Intelligent Engineering Workspace — Built with precision, engineered for impact.
              </p>
              <div className="flex flex-wrap gap-2 pt-2">
                {TECH_STACK.map((tech) => (
                  <motion.span
                    key={tech.name}
                    whileHover={{ scale: 1.1 }}
                    className={cn(
                      "inline-flex items-center gap-1 px-2 py-1 text-xs rounded-full",
                      "bg-muted/50 border border-border/50",
                      tech.color
                    )}
                  >
                    <tech.icon className="h-3 w-3" />
                    {tech.name}
                  </motion.span>
                ))}
              </div>
            </div>

            {/* Social */}
            <nav className="space-y-4" aria-label="Social links">
              <h3 className="font-semibold text-foreground">Connect</h3>
              <div className="flex gap-3">
                {SOCIAL_LINKS.map((social) => (
                  <motion.a
                    key={social.name}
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
                    aria-label={social.name}
                  >
                    <social.icon className="h-5 w-5" />
                  </motion.a>
                ))}
              </div>
            </nav>
          </div>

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
              <span>© 2026 {siteConfig.name}</span>
              <span className="hidden sm:inline">•</span>
              <span>All rights reserved</span>
              <span className="hidden sm:inline">•</span>
              <span className="font-mono">v{siteConfig.version}</span>
              <span className="hidden sm:inline">•</span>
              <span className="font-mono">{siteConfig.build}</span>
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
        </motion.div>
      </div>
    </footer>
  );
};