"use client";

import { FC, createContext, useContext, useState, useEffect, ReactNode } from "react";
import { motion, type Transition } from "framer-motion";

interface MotionContextType {
  reducedMotion: boolean;
  setReducedMotion: (reduced: boolean) => void;
  prefersReducedMotion: boolean;
}

const MotionContext = createContext<MotionContextType | undefined>(undefined);

export const MotionProvider: FC<{ children: ReactNode }> = ({ children }) => {
  const [reducedMotion, setReducedMotion] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const initialPrefersReduced = mediaQuery.matches;
    setPrefersReducedMotion(initialPrefersReduced);
    setReducedMotion(initialPrefersReduced);

    const handleChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
      if (e.matches) setReducedMotion(true);
    };

    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  return (
    <MotionContext.Provider value={{ reducedMotion, setReducedMotion, prefersReducedMotion }}>
      <motion.div
        initial={false}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: reducedMotion ? 0 : 0.2 }}
      >
        {children}
      </motion.div>
    </MotionContext.Provider>
  );
};

export const useMotion = () => {
  const context = useContext(MotionContext);
  if (!context) {
    throw new Error("useMotion must be used within a MotionProvider");
  }
  return context;
};

// Standard transition presets that respect reduced motion
export const transitions = {
  fast: { duration: 0.15, ease: "easeOut" } as Transition,
  normal: { duration: 0.2, ease: "easeOut" } as Transition,
  slow: { duration: 0.3, ease: "easeOut" } as Transition,
  spring: { type: "spring", stiffness: 300, damping: 30 } as Transition,
  page: { duration: 0.4, ease: "easeInOut" } as Transition,
};

// Helper to get transition based on reduced motion preference
export const getTransition = (reducedMotion: boolean, preset: keyof typeof transitions = "normal") => {
  if (reducedMotion) return { duration: 0 };
  return transitions[preset];
};