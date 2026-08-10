import { Suspense, lazy } from "react";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { MotionProvider } from "@/components/providers/MotionProvider";
import { NavigationProvider } from "@/components/providers/NavigationProvider";
import { MainPage } from "@/components/MainPage";
import { CustomCursor } from "@/components/ui/CustomCursor";

const DeveloperMode = lazy(() =>
  import("@/components/system/DeveloperMode").then((m) => ({ default: m.DeveloperMode }))
);

export default function Home() {
  return (
    <ThemeProvider>
      <MotionProvider>
        <NavigationProvider>
          <CustomCursor />
          <MainPage />
          <Suspense fallback={null}>
            <DeveloperMode />
          </Suspense>
        </NavigationProvider>
      </MotionProvider>
    </ThemeProvider>
  );
}