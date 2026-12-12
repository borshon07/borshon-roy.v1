"use client";
import { useEffect, useRef } from "react";

const R = 260; // spotlight radius in px
const r2 = (n: number) => Math.round(n * 100) / 100;

/** Soft light that follows the mouse. Mouse devices only. The loop stops when the light has caught up. */
export default function Spotlight() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;

    let tx = 0;
    let ty = 0;
    let x = 0;
    let y = 0;
    let raf = 0;
    let shown = false;

    const draw = () => {
      raf = 0;
      x += (tx - x) * 0.12;
      y += (ty - y) * 0.12;
      el.style.transform = `translate3d(${r2(x - R)}px,${r2(y - R)}px,0)`;
      if (Math.hypot(tx - x, ty - y) > 0.4) raf = requestAnimationFrame(draw);
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      tx = e.clientX;
      ty = e.clientY;
      if (!shown) {
        shown = true;
        x = tx;
        y = ty;
        el.style.opacity = "1";
      }
      if (!raf) raf = requestAnimationFrame(draw);
    };
    const leave = () => {
      shown = false;
      el.style.opacity = "0";
    };

    const root = document.documentElement;
    window.addEventListener("pointermove", move, { passive: true });
    root.addEventListener("mouseleave", leave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
      root.removeEventListener("mouseleave", leave);
    };
  }, []);

  return (
    <div
      ref={ref}
      className="absolute left-0 top-0 rounded-full opacity-0 transition-opacity duration-500 will-change-transform"
      style={{
        width: R * 2,
        height: R * 2,
        transform: "translate3d(-9999px,-9999px,0)",
        background: "radial-gradient(closest-side, rgb(var(--c-electric) / 0.16), transparent)",
      }}
    />
  );
}