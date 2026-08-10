"use client";

import { FC, useCallback, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useNotification } from "./NotificationSystem";
import { Sparkles } from "lucide-react";

const KONAMI_CODE = [
  "ArrowUp",
  "ArrowUp",
  "ArrowDown",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "ArrowLeft",
  "ArrowRight",
  "KeyB",
  "KeyA",
];

const KONAMI_MESSAGES = [
  "🎮 Konami Code activated! Welcome to the secret club!",
  "🎉 You found the hidden Easter egg! You're a true explorer!",
  "🚀 YusufOS remembers curious minds like yours.",
];

const createConfetti = () => {
  const colors = ["#3b82f6", "#fbbf24", "#10b981", "#ef4444", "#8b5cf6"];
  for (let i = 0; i < 50; i++) {
    const confetti = document.createElement("div");
    confetti.style.cssText = `
      position: fixed;
      width: 10px;
      height: 10px;
      background: ${colors[Math.floor(Math.random() * colors.length)]};
      left: ${Math.random() * 100}vw;
      top: -10px;
      z-index: 9999;
      pointer-events: none;
      border-radius: ${Math.random() > 0.5 ? "50%" : "0"};
    `;
    document.body.appendChild(confetti);

    const animation = confetti.animate(
      [
        { transform: "translateY(0) rotate(0deg)", opacity: 1 },
        {
          transform: `translateY(${100 + Math.random() * 50}vh) rotate(${Math.random() * 720}deg)`,
          opacity: 0,
        },
      ],
      {
        duration: 2000 + Math.random() * 1000,
        easing: "cubic-bezier(0.25, 0.46, 0.45, 0.94)",
      }
    );

    animation.onfinish = () => confetti.remove();
  }
};

export const HiddenDiscoveries: FC = () => {
  const [keySequence, setKeySequence] = useState<string[]>([]);
  const [showMessage, setShowMessage] = useState<string | null>(null);
  const { notify } = useNotification();

  const triggerKonami = useCallback(
    (message: string) => {
      setShowMessage(message);
      notify({
        type: "success",
        title: "Easter Egg Found!",
        message,
        duration: 5000,
      });

      createConfetti();
    },
    [notify]
  );

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const newSequence = [...keySequence, e.code].slice(-KONAMI_CODE.length);
      setKeySequence(newSequence);

      if (newSequence.join(",") === KONAMI_CODE.join(",")) {
        const message = KONAMI_MESSAGES[Math.floor(Math.random() * KONAMI_MESSAGES.length)];
        triggerKonami(message);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [keySequence, triggerKonami]);

  // Keyboard shortcuts for hidden features
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ctrl/Cmd + Shift + D for Developer Mode
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === "D") {
        e.preventDefault();
        notify({
          type: "info",
          title: "Developer Shortcut",
          message: "⌘⇧D - Developer Mode toggle (check bottom-right)",
          duration: 3000,
        });
      }

      // Ctrl/Cmd + Shift + T for theme cycle
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === "T") {
        e.preventDefault();
        notify({
          type: "info",
          title: "Theme Shortcut",
          message: "⌘⇧T - Cycle themes (System → Dark → Light)",
          duration: 3000,
        });
      }

      // Ctrl/Cmd + Shift + M for motion toggle
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === "M") {
        e.preventDefault();
        notify({
          type: "info",
          title: "Motion Shortcut",
          message: "⌘⇧M - Toggle reduced motion preference",
          duration: 3000,
        });
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [notify]);

  if (!showMessage) return null;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9, y: -20 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="fixed bottom-24 left-1/2 -translate-x-1/2 z-50 max-w-md"
      onClick={() => setShowMessage(null)}
    >
      <div className="bg-background border border-border/50 rounded-xl shadow-2xl p-6 backdrop-blur-xl">
        <div className="flex items-start gap-3">
          <div className="p-2 rounded-lg bg-primary/10 text-primary flex-shrink-0">
            <Sparkles className="h-6 w-6" />
          </div>
          <div className="flex-1">
            <p className="font-medium text-foreground">{showMessage}</p>
            <p className="text-sm text-muted-foreground mt-1">
              Click anywhere to dismiss
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};