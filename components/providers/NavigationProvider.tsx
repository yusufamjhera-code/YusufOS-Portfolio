"use client";

import { FC, createContext, useContext, useState, useEffect, ReactNode, useCallback } from "react";

interface NavigationContextType {
  activeSection: string;
  setActiveSection: (section: string) => void;
  commandPaletteOpen: boolean;
  openCommandPalette: () => void;
  closeCommandPalette: () => void;
  toggleCommandPalette: () => void;
}

const NavigationContext = createContext<NavigationContextType | undefined>(undefined);

const SECTIONS = [
  "home",
  "identity",
  "mission-control",
  "research-lab",
  "capabilities",
  "knowledge-base",
  "journey",
  "contact",
] as const;

type SectionId = typeof SECTIONS[number];

export const NavigationProvider: FC<{ children: ReactNode }> = ({ children }) => {
  const [activeSection, setActiveSectionState] = useState<SectionId>("home");
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);

  const setActiveSection = useCallback((section: string) => {
    if (SECTIONS.includes(section as SectionId)) {
      setActiveSectionState(section as SectionId);
    }
  }, []);

  const openCommandPalette = useCallback(() => setCommandPaletteOpen(true), []);
  const closeCommandPalette = useCallback(() => setCommandPaletteOpen(false), []);
  const toggleCommandPalette = useCallback(() => setCommandPaletteOpen(prev => !prev), []);

  // Handle keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Cmd/Ctrl + K for Command Palette
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        toggleCommandPalette();
      }
      // Escape to close
      if (e.key === "Escape" && commandPaletteOpen) {
        closeCommandPalette();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [commandPaletteOpen, toggleCommandPalette, closeCommandPalette]);

  return (
    <NavigationContext.Provider
      value={{
        activeSection,
        setActiveSection,
        commandPaletteOpen,
        openCommandPalette,
        closeCommandPalette,
        toggleCommandPalette,
      }}
    >
      {children}
    </NavigationContext.Provider>
  );
};

export const useNavigation = () => {
  const context = useContext(NavigationContext);
  if (!context) {
    throw new Error("useNavigation must be used within a NavigationProvider");
  }
  return context;
};

export { SECTIONS };
export type { SectionId };