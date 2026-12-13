"use client";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

const DURATION = 1700; // ms the count takes
const STORAGE_KEY = "preloaded";
const LINES = ["mount /about", "load /skills", "index /projects", "open /studio", "link /contact"];
const STEPS = [10, 30, 50, 70, 88]; // percent at which each line appears

/** Boot-sequence intro. Transform and opacity only. The matching CSS lives in globals.css. */
export default function Preloader() {
  const numRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(0);
  const [phase, setPhase] = useState<"boot" | "exit">("boot");
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const html = document.documentElement;
    // the inline script in layout.tsx decides if the intro should run
    if (html.dataset.preloader !== "running") {
      setGone(true);
      return;
    }

    let raf = 0;
    let start = 0;
    let finished = false;
    const timers: number[] = [];

    const finish = () => {
      if (finished) return;
      finished = true;
      cancelAnimationFrame(raf);
      if (numRef.current) numRef.current.textContent = "100";
      if (barRef.current) barRef.current.style.transform = "scaleX(1)";
      setShown(LINES.length);
      setPhase("exit");
      html.dataset.preloader = "done"; // the home entrance starts together with the curtain
      try {
        sessionStorage.setItem(STORAGE_KEY, "1");
      } catch {
        /* private mode: the intro will simply play again next time */
      }
      timers.push(window.setTimeout(() => setGone(true), 1000));
    };

    const tick = (now: number) => {
      if (!start) start = now;
      const p = Math.min((now - start) / DURATION, 1);
      const eased = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
      const pct = Math.round(eased * 100);
      if (numRef.current) numRef.current.textContent = String(pct);
      if (barRef.current) barRef.current.style.transform = `scaleX(${eased})`;
      setShown(STEPS.filter((s) => pct >= s).length);
      if (p < 1) raf = requestAnimationFrame(tick);
      else timers.push(window.setTimeout(finish, 200));
    };

    raf = requestAnimationFrame(tick);
    window.addEventListener("pointerdown", finish, { once: true });
    window.addEventListener("keydown", finish, { once: true });

    return () => {
      cancelAnimationFrame(raf);
      timers.forEach((t) => window.clearTimeout(t));
      window.removeEventListener("pointerdown", finish);
      window.removeEventListener("keydown", finish);
    };
  }, []);

  if (gone) return null;

  return (
    <div className="preloader" data-state={phase} role="status" aria-live="polite">
      <span className="sr-only">Loading portfolio</span>

      <div aria-hidden>
        {/* the two halves the screen splits into */}
        <div className="preloader-half preloader-top" />
        <div className="preloader-half preloader-bottom" />

        <div className="preloader-content">
          <p className="absolute left-5 top-5 font-display text-xl font-bold sm:left-8 sm:top-8">
            BR<span className="text-signal">/</span>
          </p>
          <p className="absolute right-5 top-6 font-mono text-[10px] uppercase tracking-[0.3em] text-soft/50 sm:right-8 sm:top-9">
            Dinajpur, BD
          </p>
          <p className="absolute inset-x-0 bottom-6 text-center font-mono text-[10px] uppercase tracking-[0.3em] text-soft/40">
            <span className="hidden sm:inline">Press any key to skip</span>
            <span className="sm:hidden">Tap to skip</span>
          </p>

          {/* counter, above the seam */}
          <div className="absolute inset-x-0 bottom-1/2 flex justify-center px-6 pb-5">
            <div className="flex w-[min(88vw,520px)] items-end justify-between">
              <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-cyan-neon">booting borshon.os</p>
              <p className="font-display text-7xl font-bold leading-none tracking-tightest tabular-nums sm:text-8xl">
                <span ref={numRef}>0</span>
                <span className="text-electric">%</span>
              </p>
            </div>
          </div>

          {/* the seam: the progress line the screen splits along */}
          <div className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-soft/15">
            <span
              ref={barRef}
              className="absolute inset-0 origin-center bg-electric shadow-[0_0_18px_rgb(var(--c-electric)/0.9)]"
              style={{ transform: "scaleX(0)" }}
            />
          </div>

          {/* boot log, under the seam */}
          <div className="absolute inset-x-0 top-1/2 flex justify-center px-6 pt-5">
            <ul className="w-[min(88vw,520px)] space-y-1.5 font-mono text-[11px] sm:text-xs">
              {LINES.map((l, i) => (
                <li
                  key={l}
                  className={cn(
                    "flex items-center gap-2 transition-opacity duration-200",
                    i < shown ? "opacity-100" : "opacity-0"
                  )}
                >
                  <span className="text-signal">&gt;</span>
                  <span>{l}</span>
                  <span className="min-w-4 flex-1 -translate-y-[3px] border-b border-dotted border-soft/25" />
                  <span className="text-electric">ok</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}