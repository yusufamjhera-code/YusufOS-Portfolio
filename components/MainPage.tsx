"use client";

import { FC, useEffect, lazy, Suspense } from "react";
import { useNavigation, SECTIONS } from "@/components/providers/NavigationProvider";
import { FloatingDock } from "@/components/navigation/FloatingDock";
import { useCommandPaletteCommands } from "@/components/navigation/useCommandPaletteCommands";
import { HeroWorkspace } from "@/components/hero/HeroWorkspace";
import { IdentitySection } from "@/components/identity/IdentitySection";
import { MissionControl } from "@/components/mission/MissionControl";
import { ResearchLab } from "@/components/research/ResearchLab";
import { CapabilitiesMatrix } from "@/components/capabilities/CapabilitiesMatrix";
import { KnowledgeBase } from "@/components/knowledge/KnowledgeBase";
import { JourneyLog } from "@/components/journey/JourneyLog";
import { InitializeConnection } from "@/components/contact/InitializeConnection";
import { SystemFooter } from "@/components/system/SystemFooter";
import { NotificationProvider } from "@/components/system/NotificationSystem";
import { HiddenDiscoveries } from "@/components/system/HiddenDiscoveries";
import { CustomCursor } from "@/components/system/CustomCursor";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { TechMarquee } from "@/components/ui/TerminalMarquee";
import { siteConfig } from "@/lib/site";

const CommandPalette = lazy(() =>
  import("@/components/navigation/CommandPalette").then((m) => ({ default: m.CommandPalette }))
);
const BootSequence = lazy(() =>
  import("@/components/system/BootSequence").then((m) => ({ default: m.BootSequence }))
);

export const MainPage: FC = () => {
  const { commandPaletteOpen, closeCommandPalette } = useNavigation();
  const commands = useCommandPaletteCommands();

  // Deep link support: scroll to the section referenced by the URL hash on load
  useEffect(() => {
    const hash = window.location.hash.replace("#", "");
    if (SECTIONS.includes(hash as (typeof SECTIONS)[number])) {
      requestAnimationFrame(() => {
        document.getElementById(hash)?.scrollIntoView({ behavior: "auto" });
      });
    }
  }, []);

  return (
    <NotificationProvider>
      {/* Skip link for keyboard users */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground focus:text-sm focus:font-medium"
      >
        Skip to main content
      </a>

      {/* Boot Sequence */}
      <Suspense fallback={null}>
        <BootSequence onComplete={() => {}} />
      </Suspense>

      {/* Command Palette */}
      <Suspense fallback={null}>
        <CommandPalette isOpen={commandPaletteOpen} onClose={closeCommandPalette} commands={commands} />
      </Suspense>

      {/* Floating Dock Navigation */}
      <FloatingDock />

      {/* Scroll Progress */}
      <ScrollProgress />

      {/* Smooth Scrolling */}
      <SmoothScroll />

      {/* Custom Cursor */}
      <CustomCursor />

      {/* Main Content */}
      <main id="main-content" className="relative min-h-screen os-desktop">
        <HeroWorkspace />

        <TechMarquee tech={siteConfig.stack.map((t) => t.name)} />

        <IdentitySection />
        <MissionControl />
        <ResearchLab />
        <CapabilitiesMatrix />
        <KnowledgeBase />
        <JourneyLog />
        <InitializeConnection />

        <SystemFooter />
      </main>

      {/* Section Observer for Active State */}
      <SectionObserver sections={[
        "home", "identity", "mission-control", "research-lab",
        "capabilities", "knowledge-base", "journey", "contact"
      ]} />

      {/* Hidden keyboard shortcuts & Easter eggs (renders null until triggered) */}
      <HiddenDiscoveries />
    </NotificationProvider>
  );
};

// Section Observer to update active section based on scroll position
interface SectionObserverProps {
  sections: string[];
}

const SectionObserver: FC<SectionObserverProps> = ({ sections }) => {
  const { setActiveSection } = useNavigation();

  useEffect(() => {
    const referenceRatio = 0.45;

    const updateActiveSection = () => {
      const refY = window.innerHeight * referenceRatio;
      let current = sections[0];

      for (const id of sections) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= refY) {
          current = id;
        } else {
          break;
        }
      }

      setActiveSection(current);
    };

    let raf = 0;
    const handleScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(updateActiveSection);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    updateActiveSection();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      cancelAnimationFrame(raf);
    };
  }, [sections, setActiveSection]);

  return null;
};

