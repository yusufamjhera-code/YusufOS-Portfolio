"use client";

import { FC, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useMotion } from "@/components/providers/MotionProvider";
import { CheckCircle, Loader2, Cpu, Database, Globe, Zap } from "lucide-react";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

interface BootSequenceProps {
  onComplete: () => void;
  className?: string;
}

const BOOT_STEPS = [
  { id: "init", label: "YusufOS", icon: Cpu, duration: 600 },
  { id: "system", label: "System Initializing...", icon: Loader2, duration: 400 },
  { id: "modules", label: "Loading Modules...", icon: Database, duration: 400 },
  { id: "mission", label: "Mission Control Ready", icon: Globe, duration: 300 },
  { id: "research", label: "Research Lab Ready", icon: Zap, duration: 300 },
  { id: "capabilities", label: "Capabilities Matrix Ready", icon: Cpu, duration: 300 },
  { id: "complete", label: "Workspace Online", icon: CheckCircle, duration: 400 },
] as const;

export const BootSequence: FC<BootSequenceProps> = ({ onComplete, className }) => {
  const { reducedMotion } = useMotion();
  const [currentStep, setCurrentStep] = useState(0);
  const [completed, setCompleted] = useState(false);
  const [showBoot, setShowBoot] = useState(true);

  // Check if user has seen boot sequence before
  useEffect(() => {
    const hasSeenBoot = localStorage.getItem("yusufos-boot-seen");
    if (hasSeenBoot || reducedMotion) {
      setShowBoot(false);
      onComplete();
    }
  }, [reducedMotion, onComplete]);

  useEffect(() => {
    if (!showBoot || completed) return;

    const runBoot = async () => {
      for (let i = 0; i < BOOT_STEPS.length; i++) {
        if (!showBoot) return;
        setCurrentStep(i);
        await new Promise(resolve => setTimeout(resolve, BOOT_STEPS[i].duration));
      }
      setCompleted(true);
      localStorage.setItem("yusufos-boot-seen", "true");
      setTimeout(() => {
        setShowBoot(false);
        onComplete();
      }, 300);
    };

    runBoot();
  }, [showBoot, completed, onComplete]);

  if (!showBoot) return null;

  return (
    <motion.div
      className={cn(
        "fixed inset-0 z-50 flex items-center justify-center bg-background",
        className
      )}
      initial={reducedMotion ? { opacity: 1 } : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 1.02 }}
      transition={{ duration: reducedMotion ? 0 : 0.3 }}
    >
      <div className="text-center">
        {/* Logo */}
        <motion.div
          initial={reducedMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: reducedMotion ? 0 : 0.5, ease: "easeOut" }}
          className="mb-8"
        >
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-primary to-primary/70 mb-4">
            <Cpu className="h-10 w-10 text-white" />
          </div>
          <motion.h1
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.4, delay: 0.2 }}
            className="text-3xl font-bold tracking-tight bg-gradient-to-r from-foreground to-muted-foreground bg-clip-text text-transparent"
          >
            YusufOS
          </motion.h1>
          <motion.p
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: reducedMotion ? 0 : 0.4, delay: 0.4 }}
            className="text-sm text-muted-foreground mt-2"
          >
            Intelligent Engineering Workspace
          </motion.p>
        </motion.div>

        {/* Boot Steps */}
        <motion.div
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.4, delay: 0.6 }}
          className="max-w-md mx-auto text-left"
        >
          <div className="space-y-2">
            {BOOT_STEPS.map((step, index) => (
              <motion.div
                key={step.id}
                initial={reducedMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                animate={{
                  opacity: index <= currentStep ? 1 : 0.3,
                  x: 0,
                }}
                transition={{ duration: reducedMotion ? 0 : 0.3, delay: index * 0.05 }}
                className={cn(
                  "flex items-center gap-3 px-4 py-2 rounded-lg transition-all",
                  index <= currentStep ? "text-foreground" : "text-muted-foreground/50",
                  index === currentStep && !completed && "bg-primary/10"
                )}
              >
                <motion.span
                  className="flex-shrink-0 w-5 h-5 flex items-center justify-center"
                  animate={index === currentStep && !completed ? { scale: [1, 1.1, 1] } : {}}
                  transition={{ duration: 0.8, repeat: Infinity }}
                >
                  <step.icon className={cn("h-4 w-4", index <= currentStep ? "text-primary" : "text-muted-foreground")} />
                </motion.span>
                <span className="text-sm font-mono">{step.label}</span>
                {index === currentStep && !completed && (
                  <motion.span className="ml-auto flex items-center gap-1 text-primary text-xs">
                    <Loader2 className="h-3 w-3 animate-spin" />
                    <span>Loading...</span>
                  </motion.span>
                )}
                {index < currentStep && (
                  <CheckCircle className="ml-auto h-4 w-4 text-green-500" />
                )}
              </motion.div>
            ))}
          </div>

          {/* Progress Bar */}
          <motion.div
            initial={reducedMotion ? { scaleX: 1 } : { scaleX: 0 }}
            animate={{ scaleX: (currentStep + 1) / BOOT_STEPS.length }}
            transition={{ duration: reducedMotion ? 0 : 0.3, ease: "easeOut" }}
            className="mt-6 h-1 bg-muted rounded-full overflow-hidden"
          >
            <motion.div
              className="h-full bg-gradient-to-r from-primary to-primary/70 rounded-full"
              animate={completed ? { scaleX: 1 } : {}}
            />
          </motion.div>
        </motion.div>

        {/* Version */}
        <motion.p
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.4, delay: 1.2 }}
          className="mt-10 text-xs text-muted-foreground/50 font-mono"
        >
          Version 1.0.0 • Build 2026.07
        </motion.p>
      </div>
    </motion.div>
  );
};