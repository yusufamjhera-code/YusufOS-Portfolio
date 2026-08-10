"use client";

import { FC, useEffect, useState } from "react";

interface TypewriterProps {
  titles: string[];
  reducedMotion: boolean;
  typeSpeed?: number;
  deleteSpeed?: number;
  pauseMs?: number;
}

export const Typewriter: FC<TypewriterProps> = ({
  titles,
  reducedMotion,
  typeSpeed = 55,
  deleteSpeed = 28,
  pauseMs = 1800,
}) => {
  const [text, setText] = useState("");
  const [index, setIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reducedMotion) return;
    if (titles.length === 0) return;

    const current = titles[index % titles.length];
    let timeout: ReturnType<typeof setTimeout>;

    if (!deleting) {
      if (text.length < current.length) {
        timeout = setTimeout(() => setText(current.slice(0, text.length + 1)), typeSpeed);
      } else {
        timeout = setTimeout(() => setDeleting(true), pauseMs);
      }
    } else {
      if (text.length > 0) {
        timeout = setTimeout(() => setText(current.slice(0, text.length - 1)), deleteSpeed);
      } else {
        timeout = setTimeout(() => {
          setDeleting(false);
          setIndex((prev) => (prev + 1) % titles.length);
        }, 220);
      }
    }

    return () => clearTimeout(timeout);
  }, [text, deleting, index, titles, reducedMotion, typeSpeed, deleteSpeed, pauseMs]);

  if (reducedMotion) return <span>{titles[0] ?? ""}</span>;

  return (
    <span aria-live="off">
      {text}
      <span
        className="ml-0.5 inline-block w-[2px] h-[1em] translate-y-[0.12em] bg-[#4ec9b0] animate-caret"
        aria-hidden="true"
      />
    </span>
  );
};
