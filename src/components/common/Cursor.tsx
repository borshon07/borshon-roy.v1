"use client";
import { useEffect, useRef, useState } from "react";
import { SCENE_CURSOR_EVENT } from "@/lib/cursor";

// TUNE HERE
const SIZES = [26, 20, 15, 11]; // blob diameters (lead first)
const LAG = [0.34, 0.2, 0.12, 0.075]; // lower = longer liquid tail
const STRETCH = 0.75; // lead blob stretch when moving fast
const LIMIT = 100; // max tail distance (px)
const BOX = 240; // filter box size (px)

interface Flags {
  dom: string | null;
  scene: string | null;
  hot: boolean;
  text: boolean;
  down: boolean;
  away: boolean;
}

const clamp = (n: number) => Math.max(-LIMIT, Math.min(LIMIT, n));
const r2 = (n: number) => Math.round(n * 100) / 100;

export default function Cursor() {
  const [on, setOn] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const gooRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const blobRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;

    setOn(true);
    document.documentElement.classList.add("custom-cursor");

    const f: Flags = { dom: null, scene: null, hot: false, text: false, down: false, away: false };
    let scale = 1;
    let alpha = 0.92;

    const mouse = { x: -300, y: -300 };
    const pos = SIZES.map(() => ({ x: -300, y: -300 }));
    let k = 1;
    let a = 0;
    let vx = 0;
    let vy = 0;
    let moved = false;
    let raf = 0;

    const tick = () => {
      raf = 0;
      const prevX = pos[0].x;
      const prevY = pos[0].y;
      pos[0].x += (mouse.x - pos[0].x) * LAG[0];
      pos[0].y += (mouse.y - pos[0].y) * LAG[0];
      for (let i = 1; i < pos.length; i++) {
        pos[i].x += (pos[i - 1].x - pos[i].x) * LAG[i];
        pos[i].y += (pos[i - 1].y - pos[i].y) * LAG[i];
      }

      vx += (pos[0].x - prevX - vx) * 0.25;
      vy += (pos[0].y - prevY - vy) * 0.25;
      const s = Math.min(Math.hypot(vx, vy) / 26, 1);
      const angle = (Math.atan2(vy, vx) * 180) / Math.PI;

      const targetA = moved ? alpha : 0;
      k += (scale - k) * 0.14;
      a += (targetA - a) * 0.14;

      if (rootRef.current) rootRef.current.style.transform = `translate3d(${r2(pos[0].x)}px,${r2(pos[0].y)}px,0)`;
      if (labelRef.current) labelRef.current.style.transform = `translate3d(${r2(pos[0].x)}px,${r2(pos[0].y)}px,0)`;
      if (gooRef.current) gooRef.current.style.opacity = String(r2(a));

      blobRefs.current.forEach((el, i) => {
        if (!el) return;
        if (i === 0) {
          el.style.transform = `translate(-50%,-50%) rotate(${r2(angle)}deg) scale(${r2(k * (1 + s * STRETCH))},${r2(k * (1 - s * 0.35))})`;
        } else {
          const dx = clamp(pos[i].x - pos[0].x);
          const dy = clamp(pos[i].y - pos[0].y);
          el.style.transform = `translate(${r2(dx)}px,${r2(dy)}px) translate(-50%,-50%) scale(${r2(k)})`;
        }
      });

      // keep animating only while something is still moving; otherwise the loop stops
      let gap = Math.hypot(mouse.x - pos[0].x, mouse.y - pos[0].y);
      for (let i = 1; i < pos.length; i++) {
        gap = Math.max(gap, Math.hypot(pos[i - 1].x - pos[i].x, pos[i - 1].y - pos[i].y));
      }
      const busy = gap > 0.15 || s > 0.004 || Math.abs(scale - k) > 0.003 || Math.abs(targetA - a) > 0.004;
      if (busy) raf = requestAnimationFrame(tick);
    };

    const wake = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const refresh = () => {
      const shown = f.scene ?? f.dom;
      setLabel(shown);
      if (f.away || f.text) {
        scale = f.text ? 0.3 : 1;
        alpha = 0;
      } else if (shown) {
        scale = 3.1;
        alpha = 0.4;
      } else if (f.hot) {
        scale = 2;
        alpha = 0.5;
      } else {
        scale = 1;
        alpha = 0.92;
      }
      if (f.down) scale *= 0.8;
      wake();
    };

    const move = (e: PointerEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      if (!moved) {
        moved = true;
        pos.forEach((p) => {
          p.x = mouse.x;
          p.y = mouse.y;
        });
      }
      if (f.away) {
        f.away = false;
        refresh();
      }
      wake();
    };
    const over = (e: PointerEvent) => {
      const t = e.target;
      if (!(t instanceof Element)) return;
      f.dom = t.closest<HTMLElement>("[data-cursor]")?.dataset.cursor ?? null;
      f.hot = !!t.closest("a, button, [role='tab'], [data-cursor]");
      f.text = !!t.closest("input, textarea, select");
      refresh();
    };
    const scene = (e: Event) => {
      f.scene = (e as CustomEvent<string | null>).detail;
      refresh();
    };
    const press = () => {
      f.down = true;
      refresh();
    };
    const release = () => {
      f.down = false;
      refresh();
    };
    const leave = () => {
      f.away = true;
      refresh();
    };
    const enter = () => {
      f.away = false;
      refresh();
    };

    const root = document.documentElement;
    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerover", over);
    window.addEventListener("pointerdown", press);
    window.addEventListener("pointerup", release);
    window.addEventListener(SCENE_CURSOR_EVENT, scene);
    root.addEventListener("mouseleave", leave);
    root.addEventListener("mouseenter", enter);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerover", over);
      window.removeEventListener("pointerdown", press);
      window.removeEventListener("pointerup", release);
      window.removeEventListener(SCENE_CURSOR_EVENT, scene);
      root.removeEventListener("mouseleave", leave);
      root.removeEventListener("mouseenter", enter);
      root.classList.remove("custom-cursor");
    };
  }, []);

  if (!on) return null;

  return (
    <>
      {/* goo filter: blur the blobs, then sharpen the alpha so they merge like liquid */}
      <svg aria-hidden width="0" height="0" className="pointer-events-none absolute">
        <defs>
          <filter id="liquid-goo" colorInterpolationFilters="sRGB">
            <feGaussianBlur in="SourceGraphic" stdDeviation="4" result="blur" />
            <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -8" />
          </filter>
        </defs>
      </svg>

      <div ref={rootRef} aria-hidden className="pointer-events-none fixed left-0 top-0 z-[100]">
        <div
          ref={gooRef}
          className="absolute"
          style={{ width: BOX, height: BOX, left: -BOX / 2, top: -BOX / 2, filter: "url(#liquid-goo)", opacity: 0 }}
        >
          {SIZES.map((size, i) => (
            <div
              key={i}
              ref={(el) => {
                blobRefs.current[i] = el;
              }}
              className="absolute left-1/2 top-1/2 rounded-full bg-electric"
              style={{ width: size, height: size, willChange: "transform" }}
            />
          ))}
        </div>
      </div>

      {/* label sits outside the filter so the text stays sharp */}
      <div ref={labelRef} aria-hidden className="pointer-events-none fixed left-0 top-0 z-[101]">
        <span
          className="absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap font-mono text-[9px] uppercase tracking-widest text-soft transition-opacity duration-200"
          style={{ opacity: label ? 1 : 0 }}
        >
          {label}
        </span>
      </div>
    </>
  );
}