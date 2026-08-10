"use client";

import { FC, useEffect, useRef } from "react";

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], input, textarea, select, summary, label, [data-cursor="hover"]';

export const CustomCursor: FC = () => {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || prefersReducedMotion) return;

    document.documentElement.classList.add("custom-cursor");

    const position = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const ring = { x: position.x, y: position.y };
    let rafId = 0;

    const onMouseMove = (event: MouseEvent) => {
      position.x = event.clientX;
      position.y = event.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${position.x}px, ${position.y}px, 0) translate(-50%, -50%)`;
      }
    };

    const onMouseOver = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const interactive = !!target?.closest?.(INTERACTIVE_SELECTOR);
      ringRef.current?.classList.toggle("cursor-ring-hover", interactive);
    };

    const loop = () => {
      ring.x += (position.x - ring.x) * 0.16;
      ring.y += (position.y - ring.y) * 0.16;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ring.x}px, ${ring.y}px, 0) translate(-50%, -50%)`;
      }
      rafId = requestAnimationFrame(loop);
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("mouseover", onMouseOver, { passive: true });
    rafId = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseover", onMouseOver);
      cancelAnimationFrame(rafId);
      document.documentElement.classList.remove("custom-cursor");
    };
  }, []);

  return (
    <>
      <div ref={dotRef} className="cursor-dot" aria-hidden="true" />
      <div ref={ringRef} className="cursor-ring" aria-hidden="true" />
    </>
  );
};
