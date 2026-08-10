"use client";

import { FC, useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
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
} from "lucide-react";
import { useNavigation } from "@/components/providers/NavigationProvider";
import { useTheme } from "@/components/providers/ThemeProvider";
import { Tooltip } from "@/components/ui/Tooltip";
import { scrollToSection } from "@/lib/scroll";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

interface DockItem {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  href?: string;
  onClick?: () => void;
}

const DOCK_ITEMS: DockItem[] = [
  { id: "home", label: "Home", icon: Home },
  { id: "identity", label: "Identity", icon: User },
  { id: "mission-control", label: "Mission Control", icon: Briefcase },
  { id: "research-lab", label: "Research Lab", icon: FlaskConical },
  { id: "capabilities", label: "Capabilities", icon: Cpu },
  { id: "knowledge-base", label: "Knowledge Base", icon: GraduationCap },
  { id: "journey", label: "Journey Log", icon: Timeline },
  { id: "contact", label: "Connect", icon: Mail },
];

export const FloatingDock: FC = () => {
  const { activeSection, setActiveSection } = useNavigation();
  const { resolvedTheme, setTheme } = useTheme();
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  const dockRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 480);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const itemSize = (active: boolean, hovered: boolean) => {
    if (isMobile) return active ? 40 : hovered ? 38 : 36;
    return active ? 52 : hovered ? 48 : 44;
  };

  // Keyboard navigation — only when the dock has focus (roving tabindex)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      if (!dockRef.current?.contains(target)) return;

      const currentIndex = DOCK_ITEMS.findIndex(item => item.id === activeSection);
      let newIndex = currentIndex;

      if (e.key === "ArrowRight" || e.key === "ArrowDown") {
        e.preventDefault();
        newIndex = Math.min(currentIndex + 1, DOCK_ITEMS.length - 1);
      } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        e.preventDefault();
        newIndex = Math.max(currentIndex - 1, 0);
      } else if (e.key === "Home") {
        e.preventDefault();
        newIndex = 0;
      } else if (e.key === "End") {
        e.preventDefault();
        newIndex = DOCK_ITEMS.length - 1;
      }

      if (newIndex !== currentIndex) {
        const button = dockRef.current?.querySelector<HTMLButtonElement>(
          `[data-dock-item="${DOCK_ITEMS[newIndex].id}"]`
        );
        button?.focus();
        setActiveSection(DOCK_ITEMS[newIndex].id);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [activeSection, setActiveSection]);

  const handleItemClick = (item: DockItem) => {
    if (item.href) {
      window.open(item.href, "_blank", "noopener,noreferrer");
      return;
    }
    scrollToSection(item.id, 96);
    setActiveSection(item.id);
    if (item.onClick) item.onClick();
  };

  return (
    <motion.div
      ref={dockRef}
      className={cn(
        "fixed bottom-6 left-1/2 -translate-x-1/2 z-50",
        "flex items-end",
        "max-w-[calc(100vw-24px)] overflow-x-auto no-scrollbar",
        "transition-all duration-300 ease-out"
      )}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.5 }}
    >
      {/* Main Dock Items */}
      <motion.div
        className={cn(
          "relative flex items-center gap-1 rounded-lg bg-background/80 backdrop-blur-xl",
          "border border-border/60 shadow-xl p-1",
          "transition-all duration-300 ease-out"
        )}
      >
        {DOCK_ITEMS.map((item) => {
          const isActive = activeSection === item.id;
          const isHovered = hoveredItem === item.id;

          return (
            <Tooltip key={item.id} content={item.label} side="top">
              <motion.button
                key={item.id}
                data-dock-item={item.id}
                className={cn(
                  "relative flex items-center justify-center",
                  "rounded-full",
                  isMobile ? "p-1.5" : "p-2",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                  isActive && "bg-primary text-primary-foreground",
                  !isActive && "text-muted-foreground hover:text-foreground hover:bg-accent/10",
                  "transition-all duration-200 ease-out"
                )}
                style={{
                  width: itemSize(isActive, isHovered),
                  height: itemSize(isActive, isHovered),
                }}
                onMouseEnter={() => setHoveredItem(item.id)}
                onMouseLeave={() => setHoveredItem(null)}
                onClick={() => handleItemClick(item)}
                aria-current={isActive ? "page" : undefined}
                aria-label={item.label}
              >
                <motion.span
                  layout
                  style={{ transformOrigin: "center" }}
                  className="flex items-center justify-center"
                >
                  <item.icon className={cn(isMobile ? "h-4 w-4" : "h-5 w-5")} aria-hidden="true" />
                </motion.span>

                {/* Active Indicator */}
                {isActive && (
                  <motion.div
                    className="absolute -bottom-1 left-1/2 -translate-x-1/2 h-1 w-1 rounded-full bg-primary"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  />
                )}
              </motion.button>
            </Tooltip>
          );
        })}

        {/* Theme Toggle */}
        <Tooltip content={`Switch to ${resolvedTheme === "dark" ? "Light" : "Dark"} mode`} side="top">
          <motion.button
            className={cn(
              "relative flex items-center justify-center rounded-full",
              isMobile ? "p-1.5" : "p-2",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
              "text-muted-foreground hover:text-foreground hover:bg-accent/10",
              "transition-all duration-200 ease-out"
            )}
            onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
            onMouseEnter={() => setHoveredItem("theme")}
            onMouseLeave={() => setHoveredItem(null)}
            aria-label={`Switch to ${resolvedTheme === "dark" ? "Light" : "Dark"} mode`}
          >
            {resolvedTheme === "dark" ? (
              <motion.span layout className="flex items-center justify-center">
                <Sun className={cn(isMobile ? "h-4 w-4" : "h-5 w-5")} aria-hidden="true" />
              </motion.span>
            ) : (
              <motion.span layout className="flex items-center justify-center">
                <Moon className={cn(isMobile ? "h-4 w-4" : "h-5 w-5")} aria-hidden="true" />
              </motion.span>
            )}
          </motion.button>
        </Tooltip>
      </motion.div>
    </motion.div>
  );
};