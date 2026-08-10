"use client";

import { FC, ReactNode } from "react";
import { ThemeProvider } from "./ThemeProvider";
import { MotionProvider } from "./MotionProvider";
import { NavigationProvider } from "./NavigationProvider";

interface ProvidersProps {
  children: ReactNode;
}

export const Providers: FC<ProvidersProps> = ({ children }) => {
  return (
    <ThemeProvider defaultTheme="system">
      <MotionProvider>
        <NavigationProvider>{children}</NavigationProvider>
      </MotionProvider>
    </ThemeProvider>
  );
};