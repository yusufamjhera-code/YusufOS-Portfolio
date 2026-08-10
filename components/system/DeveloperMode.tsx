"use client";

import { FC, useState, useEffect } from "react";
import { motion } from "framer-motion";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useMotion } from "@/components/providers/MotionProvider";
import {
  Terminal,
  X,
  Copy,
  Code,
  Server,
  Zap,
  Globe,
  Shield,
  ExternalLink,
} from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/Tabs";
import { siteConfig } from "@/lib/site";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

const DESIGN_TOKENS = {
  colors: {
    neutral: 10,
    "brand-blue": 3,
    accent: 3,
    status: 3,
  },
  spacing: 16,
  typography: 12,
  borderRadius: 6,
  shadows: 4,
  gradients: 3,
};

const ARCHITECTURE_NOTES = [
  "Next.js 16 App Router with Server Components by default",
  "Client Components only for interactive features (dock, command palette, animations)",
  "Framer Motion for all animations with reduced-motion support",
  "React Three Fiber for 3D background effects",
  "Design tokens as CSS custom properties with Tailwind v4 @theme integration",
  "Content-driven architecture - all data from /content folder",
  "Accessibility-first: WCAG 2.2 AA, keyboard nav, screen readers",
  "Performance budgets: Lighthouse ≥95, LCP <2.5s, CLS <0.1",
];

const PERFORMANCE_INFO = {
  "Target LCP": "< 2.5s",
  "Target INP": "< 200ms",
  "Target CLS": "< 0.1",
  "Lighthouse Perf": "≥ 95",
  "Lighthouse A11y": "100",
  "Bundle Budget": "~200KB gzipped",
  "Font Loading": "self-hosted, font-display: swap",
  "Images": "WebP/AVIF, responsive, lazy-loaded",
};

export const DeveloperMode: FC = () => {
  const { reducedMotion } = useMotion();
  const [isOpen, setIsOpen] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);

  // Toggle with Ctrl/Cmd + Shift + D
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === "D") {
        e.preventDefault();
        setIsOpen(prev => !prev);
      }
      if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  // Lock the page behind while open so wheel gestures stay inside the modal
  useEffect(() => {
    if (!isOpen) return;
    const lenis = (window as unknown as { __lenis?: { stop(): void; start(): void } }).__lenis;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    lenis?.stop();
    return () => {
      document.body.style.overflow = prevOverflow;
      lenis?.start();
    };
  }, [isOpen]);

  const copyToClipboard = async (text: string, label: string) => {
    await navigator.clipboard.writeText(text);
    setCopied(label);
    setTimeout(() => setCopied(null), 2000);
  };

  const generateThemeCSS = () => {
    return `:root {
  --color-neutral-0: #ffffff;
  --color-neutral-1: #f9fafb;
  --color-neutral-9: #111827;
  --color-brand-blue: #3b82f6;
  --space-4: 16px;
  --font-size-base: 1rem;
  --radius-lg: 8px;
  --shadow-md: 0 4px 6px -1px rgba(0,0,0,0.1);
  --gradient-primary: linear-gradient(135deg, var(--color-brand-blue), #2563eb);
}`;
  };

  if (!isOpen) {
    return (
      <motion.button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-24 right-4 z-40 p-2 rounded-lg bg-background/80 backdrop-blur border border-border/50 text-muted-foreground hover:text-foreground hover:bg-accent/10 transition-all"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Open Developer Mode (⌘⇧D)"
        title="Developer Mode (⌘⇧D)"
      >
        <Terminal className="h-5 w-5" />
      </motion.button>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reducedMotion ? 0 : 0.2 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ duration: reducedMotion ? 0 : 0.2, ease: "easeOut" }}
        className="fixed inset-0 bg-black/50 backdrop-blur-sm"
        onClick={() => setIsOpen(false)}
      />
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ duration: reducedMotion ? 0 : 0.2, ease: "easeOut" }}
        className="relative w-full max-w-4xl max-h-[85vh] bg-background rounded-xl border border-border shadow-2xl flex flex-col overflow-hidden"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary/10">
              <Terminal className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h2 className="font-semibold">Developer Mode</h2>
              <p className="text-xs text-muted-foreground">Engineering information panel</p>
            </div>
          </div>
          <motion.button
            onClick={() => setIsOpen(false)}
            className="p-2 rounded-lg hover:bg-accent/10 transition-colors"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </motion.button>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="overview" className="flex-1 min-h-0 overflow-hidden flex flex-col">
          <TabsList className="border-b border-border p-2">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="tokens">Design Tokens</TabsTrigger>
            <TabsTrigger value="architecture">Architecture</TabsTrigger>
            <TabsTrigger value="performance">Performance</TabsTrigger>
            <TabsTrigger value="framework">Framework</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="flex-1 min-h-0 p-4 overflow-y-auto">
            <div className="space-y-6">
              <GlassCard>
                <div className="p-4 space-y-3">
                  <h3 className="font-semibold">System Information</h3>
                  <dl className="grid gap-3 sm:grid-cols-2 text-sm">
                    <div><dt className="text-muted-foreground">Framework</dt><dd className="font-mono">Next.js {siteConfig.versions["Next.js"]}</dd></div>
                    <div><dt className="text-muted-foreground">React</dt><dd className="font-mono">{siteConfig.versions.React}</dd></div>
                    <div><dt className="text-muted-foreground">TypeScript</dt><dd className="font-mono">{siteConfig.versions.TypeScript}</dd></div>
                    <div><dt className="text-muted-foreground">Styling</dt><dd className="font-mono">Tailwind CSS {siteConfig.versions["Tailwind CSS"]}</dd></div>
                    <div><dt className="text-muted-foreground">Animation</dt><dd className="font-mono">Framer Motion {siteConfig.versions["Framer Motion"]}</dd></div>
                    <div><dt className="text-muted-foreground">Icons</dt><dd className="font-mono">Lucide React {siteConfig.versions["Lucide React"]}</dd></div>
                    <div><dt className="text-muted-foreground">Deployment</dt><dd className="font-mono">Firebase Hosting</dd></div>
                    <div><dt className="text-muted-foreground">Theme</dt>
                      <dd className="flex items-center gap-2">
                        <span className="font-mono">Dark</span>
                        <span className="w-2 h-2 rounded-full bg-green-500" />
                      </dd>
                    </div>
                    <div><dt className="text-muted-foreground">Reduced Motion</dt>
                      <dd className="flex items-center gap-2">
                        <span className="font-mono">{reducedMotion ? "Enabled" : "Disabled"}</span>
                        <span className={cn("w-2 h-2 rounded-full", reducedMotion ? "bg-green-500" : "bg-gray-400")} />
                      </dd>
                    </div>
                  </dl>
                </div>
              </GlassCard>

              <GlassCard>
                <div className="p-4 space-y-3">
                  <h3 className="font-semibold">Quick Actions</h3>
                  <div className="flex flex-wrap gap-2">
                    {[
                      { label: "CSS Variables", text: generateThemeCSS(), btn: "Copy Theme CSS" },
                      { label: "Tokens JSON", text: JSON.stringify(DESIGN_TOKENS, null, 2), btn: "Copy Tokens JSON" },
                      { label: "Architecture Notes", text: ARCHITECTURE_NOTES.join("\n"), btn: "Copy Architecture" },
                    ].map((item) => (
                      <Button key={item.label} variant="ghost" size="sm" onClick={() => copyToClipboard(item.text, item.label)}>
                        <Copy className="h-4 w-4 mr-1" />
                        {copied === item.label ? "Copied!" : item.btn}
                      </Button>
                    ))}
                  </div>
                </div>
              </GlassCard>
            </div>
          </TabsContent>

          {/* Design Tokens Tab */}
          <TabsContent value="tokens" className="flex-1 min-h-0 p-4 overflow-y-auto">
            <GlassCard>
              <div className="p-4 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold">Design Tokens</h3>
                  <Button variant="ghost" size="sm" onClick={() => copyToClipboard(generateThemeCSS(), "CSS Variables")}>
                    <Copy className="h-4 w-4 mr-1" />
                    {copied === "CSS Variables" ? "Copied!" : "Copy All"}
                  </Button>
                </div>
                <pre className="text-xs bg-muted/50 p-4 rounded-lg overflow-x-auto font-mono text-foreground/80">
{generateThemeCSS()}
                </pre>
              </div>
            </GlassCard>
          </TabsContent>

          {/* Architecture Tab */}
          <TabsContent value="architecture" className="flex-1 min-h-0 p-4 overflow-y-auto">
            <GlassCard>
              <div className="p-4 space-y-3">
                <h3 className="font-semibold">Architecture Notes</h3>
                <ul className="space-y-2 text-sm">
                  {ARCHITECTURE_NOTES.map((note, i) => (
                    <li key={i} className="flex items-start gap-2 text-muted-foreground">
                      <span className="text-primary mt-1">▸</span>
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </GlassCard>
          </TabsContent>

          {/* Performance Tab */}
          <TabsContent value="performance" className="flex-1 min-h-0 p-4 overflow-y-auto">
            <GlassCard>
              <div className="p-4 space-y-3">
                <h3 className="font-semibold">Performance Targets</h3>
                <dl className="grid gap-3 sm:grid-cols-2 text-sm">
                  {Object.entries(PERFORMANCE_INFO).map(([key, value]) => (
                    <div key={key}>
                      <dt className="text-muted-foreground">{key}</dt>
                      <dd className="font-mono text-primary">{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </GlassCard>
          </TabsContent>

          {/* Framework Tab */}
          <TabsContent value="framework" className="flex-1 min-h-0 p-4 overflow-y-auto">
            <div className="space-y-4">
              {[
                { name: "React", icon: Code, version: siteConfig.versions.React, description: "UI library with Server Components" },
                { name: "Next.js", icon: Code, version: siteConfig.versions["Next.js"], description: "Full-stack React framework" },
                { name: "TypeScript", icon: Code, version: siteConfig.versions.TypeScript, description: "Type-safe JavaScript" },
                { name: "Tailwind CSS", icon: Server, version: siteConfig.versions["Tailwind CSS"], description: "Utility-first CSS" },
                { name: "Framer Motion", icon: Zap, version: siteConfig.versions["Framer Motion"], description: "Animation library" },
                { name: "Lucide React", icon: Globe, version: siteConfig.versions["Lucide React"], description: "Icon library" },
                { name: "clsx + tailwind-merge", icon: Shield, version: "latest", description: "Class name utilities" },
              ].map((fw) => (
                <GlassCard key={fw.name}>
                  <div className="p-4 flex items-center gap-4">
                    <div className="p-2 rounded-lg bg-primary/10">
                      <fw.icon className="h-5 w-5 text-primary" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold">{fw.name}</span>
                        <Badge variant="secondary" className="text-xs">{fw.version}</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{fw.description}</p>
                    </div>
                    <ExternalLink className="h-5 w-5 text-muted-foreground hover:text-foreground" />
                  </div>
                </GlassCard>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </motion.div>
    </motion.div>
  );
};