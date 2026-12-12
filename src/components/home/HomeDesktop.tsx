"use client";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import { useTheme } from "@/components/layout/ThemeProvider";
import { useLowPower } from "@/hooks/useLowPower";
import Folder from "./Folder";
import { folders } from "./folders";
import MenuBar from "./MenuBar";
import WelcomeWindow from "./WelcomeWindow";

const NeonGlyphs = dynamic(() => import("@/components/reactbits/NeonGlyphs"), { ssr: false });
const glyphColors = ["#FF7A2F", "#FFB57E", "#FFD166", "#E05A14", "#FF9A5C"];

// lean settings: 1x resolution, light bloom, small chromatic effect
const glyphProps = { dpr: 1, glow: 0.3, aberration: 0.2, depth: 8, cellSize: 18 };

interface Opening {
  id: string;
  cx: number;
  cy: number;
  w: number;
  h: number;
  vw: number;
  vh: number;
}

export default function HomeDesktop() {
  const router = useRouter();
  const reduce = useReducedMotion();
  const { theme } = useTheme();
  const low = useLowPower();
  const deskRef = useRef<HTMLDivElement>(null);
  const [opening, setOpening] = useState<Opening | null>(null);
  const [hidden, setHidden] = useState(false);

  // stop rendering while the tab is in the background
  useEffect(() => {
    const on = () => setHidden(document.hidden);
    document.addEventListener("visibilitychange", on);
    return () => document.removeEventListener("visibilitychange", on);
  }, []);

  const open = (id: string, rect: DOMRect) => {
    if (opening) return;
    if (reduce) {
      router.push(`/${id}`);
      return;
    }
    setOpening({
      id,
      cx: rect.left + rect.width / 2,
      cy: rect.top + rect.height / 2,
      w: rect.width,
      h: rect.height,
      vw: window.innerWidth,
      vh: window.innerHeight,
    });
    window.setTimeout(() => router.push(`/${id}`), 450);
  };

  return (
    <div className="relative flex flex-1 flex-col overflow-hidden bg-void">
      <div aria-hidden className="static-bg pointer-events-none absolute inset-0 z-0" />
      {low === false && (
        <div aria-hidden className="pointer-events-none absolute inset-0 z-0">
          <NeonGlyphs
            colors={glyphColors}
            lightMode={theme === "light"}
            paused={hidden || !!opening}
            {...glyphProps}
          />
        </div>
      )}
      {/* soft veil behind the welcome window keeps its text readable */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(70%_60%_at_22%_55%,rgb(var(--c-void)/0.6),transparent_70%)]"
      />

      <MenuBar menu />

      <div
        ref={deskRef}
        className="relative z-10 flex flex-1 flex-col px-4 py-6 md:block md:min-h-[620px] md:px-0 md:py-0"
      >
        <WelcomeWindow constraintsRef={deskRef} />

        {/* folders live on the desktop; phones use the menu in the top bar */}
        <ul
          aria-label="Folders"
          className="hidden md:absolute md:right-6 md:top-6 md:grid md:grid-cols-1 md:gap-2"
        >
          {folders.map((f, i) => (
            <motion.li
              key={f.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + i * 0.07, duration: 0.5 }}
            >
              <Folder item={f} onOpen={open} />
            </motion.li>
          ))}
        </ul>
      </div>

      {/* the folder grows into the screen using transforms only (no layout work) */}
      {opening && (
        <motion.div
          aria-hidden
          className="pointer-events-none fixed left-0 top-0 z-[80] bg-void will-change-transform"
          style={{ width: opening.vw, height: opening.vh }}
          initial={{
            x: opening.cx - opening.vw / 2,
            y: opening.cy - opening.vh / 2,
            scaleX: opening.w / opening.vw,
            scaleY: opening.h / opening.vh,
            opacity: 0.9,
          }}
          animate={{ x: 0, y: 0, scaleX: 1, scaleY: 1, opacity: 1 }}
          transition={{ duration: 0.42, ease: [0.65, 0, 0.35, 1] }}
        />
      )}
    </div>
  );
}