"use client";
import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import Folder from "./Folder";
import { folders } from "./folders";
import MenuBar from "./MenuBar";
import WelcomeWindow from "./WelcomeWindow";
import FloatingGlyphs from "./FloatingGlyphs";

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
  const [opening, setOpening] = useState<Opening | null>(null);
  const timer = useRef<number>();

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
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => router.push(`/${id}`), 450);
  };

  return (
    <div className="relative flex flex-1 flex-col overflow-hidden">
            <FloatingGlyphs />
      <MenuBar menu />

      <div className="relative z-10 flex flex-1 flex-col px-4 py-6 md:block md:min-h-[620px] md:px-0 md:py-0">
        <WelcomeWindow />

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

      {/* the folder grows into the screen using transforms only */}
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