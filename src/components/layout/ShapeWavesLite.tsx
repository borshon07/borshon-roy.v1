"use client";
import { useEffect, useRef } from "react";

type RGB = [number, number, number];

function readVar(name: string, fallback: RGB): RGB {
  const p = getComputedStyle(document.documentElement)
    .getPropertyValue(name)
    .trim()
    .split(/\s+/)
    .map(Number);
  return p.length === 3 && p.every((n) => !Number.isNaN(n)) ? [p[0], p[1], p[2]] : fallback;
}

/** Canvas fallback for browsers without WebGPU. */
export default function ShapeWavesLite() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cell = window.matchMedia("(pointer: coarse)").matches ? 30 : 22;
    const mouse = { x: -9999, y: -9999 };
    let w = 0;
    let h = 0;
    let raf = 0;
    let last = 0;
    let base = readVar("--c-soft", [255, 243, 232]);
    let accent = readVar("--c-electric", [255, 122, 47]);

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      const time = t * 0.001;
      const cols = Math.ceil(w / cell);
      const rows = Math.ceil(h / cell);

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const x = c * cell + cell / 2;
          const y = r * cell + cell / 2;
          let k =
            (Math.sin(x * 0.011 + y * 0.007 - time * 1.1) * 0.5 + 0.5) * 0.65 +
            (Math.sin(x * 0.005 - y * 0.012 + time * 0.7) * 0.5 + 0.5) * 0.35;

          const dx = x - mouse.x;
          const dy = y - mouse.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < 22500) k += (1 - Math.sqrt(d2) / 150) * 0.6;
          k = Math.min(k, 1);

          const m = k * k * k;
          const R = Math.round(base[0] + (accent[0] - base[0]) * m);
          const G = Math.round(base[1] + (accent[1] - base[1]) * m);
          const B = Math.round(base[2] + (accent[2] - base[2]) * m);
          ctx.fillStyle = `rgba(${R},${G},${B},${0.07 + 0.5 * k * k})`;

          const s = cell * (0.16 + 0.5 * k) * 0.5;
          const shape = (Math.floor(c / 7) + Math.floor(r / 7) * 2) % 3;
          ctx.beginPath();
          if (shape === 0) {
            ctx.arc(x, y, s, 0, Math.PI * 2);
          } else if (shape === 1) {
            ctx.rect(x - s, y - s, s * 2, s * 2);
          } else {
            ctx.moveTo(x, y - s);
            ctx.lineTo(x + s, y + s);
            ctx.lineTo(x - s, y + s);
            ctx.closePath();
          }
          ctx.fill();
        }
      }
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (reduce) draw(0);
    };

    const loop = (t: number) => {
      raf = requestAnimationFrame(loop);
      if (document.hidden || t - last < 33) return;
      last = t;
      draw(t);
    };

    const onMove = (e: PointerEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    const themeObserver = new MutationObserver(() => {
      base = readVar("--c-soft", base);
      accent = readVar("--c-electric", accent);
      if (reduce) draw(0);
    });
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    resize();
    window.addEventListener("resize", resize);
    if (!reduce) {
      window.addEventListener("pointermove", onMove, { passive: true });
      raf = requestAnimationFrame(loop);
    }

    return () => {
      cancelAnimationFrame(raf);
      themeObserver.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className="pointer-events-none absolute inset-0 h-full w-full" />;
}