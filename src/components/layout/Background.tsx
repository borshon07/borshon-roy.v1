"use client";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { useLowPower } from "@/hooks/useLowPower";
import { useTheme, type Theme } from "./ThemeProvider";

const LetterGlitch = dynamic(() => import("@/components/reactbits/LetterGlitch"), { ssr: false });

const palette: Record<Theme, { glitchColors: string[]; baseColor: string }> = {
  dark: { glitchColors: ["#FF7A2F", "#FFB57E", "#FFD166", "#E05A14"], baseColor: "#C9A58C" },
  light: { glitchColors: ["#E05A14", "#C46C00", "#B04810", "#FF7A2F"], baseColor: "#5A2E14" },
};

export default function Background() {
  const pathname = usePathname();
  const { theme } = useTheme();
  const low = useLowPower();
  const [idle, setIdle] = useState(false);

  // load the WebGL background after the page has settled, so it never competes with navigation
  useEffect(() => {
    if (low !== false) return;
    const run = () => {
      void import("@/components/reactbits/LetterGlitch"); // warm the chunk
      setIdle(true);
    };
    if ("requestIdleCallback" in window) {
      const id = window.requestIdleCallback(run, { timeout: 1500 });
      return () => window.cancelIdleCallback(id);
    }
    const timeoutId = globalThis.setTimeout(run, 800);
    return () => window.clearTimeout(timeoutId);
  }, [low]);

  if (pathname === "/") return null; // home draws its own background

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10">
      <div className="static-bg absolute inset-0" />
      {low === false && idle && (
        <LetterGlitch
          {...palette[theme]}
          lightMode={theme === "light"}
          dpr={1}
          fontSize={18}
          speed={0.6}
          glitchAmount={0.25}
          interactive={false}
          intro={false}
          baseOpacity={theme === "light" ? 0.07 : 0.12}
          centerFade={0.55}
          edgeFade={0.1}
        />
      )}
      <div className={theme === "light" ? "absolute inset-0 bg-void/75" : "absolute inset-0 bg-void/45"} />
    </div>
  );
}