import { Suspense, lazy } from "react";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { MotionProvider } from "@/components/providers/MotionProvider";
import { NavigationProvider } from "@/components/providers/NavigationProvider";
import { MainPage } from "@/components/MainPage";

const DeveloperMode = lazy(() =>
  import("@/components/system/DeveloperMode").then((m) => ({ default: m.DeveloperMode }))
);

export default function Home() {
  return (
    <ThemeProvider defaultTheme="system">
      <MotionProvider>
        <NavigationProvider>
          <MainPage />
          <Suspense fallback={null}>
            <DeveloperMode />
          </Suspense>
        </NavigationProvider>
      </MotionProvider>
    </ThemeProvider>
  );
}