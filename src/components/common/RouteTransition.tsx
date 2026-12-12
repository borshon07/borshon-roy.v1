"use client";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { useReducedMotion } from "framer-motion";
import { pageLabel } from "@/lib/pages";

type Phase = "cover" | "reveal";

export default function RouteTransition() {
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const prev = useRef(pathname);
  const [view, setView] = useState<{ label: string; phase: Phase } | null>(null);

  // instant feedback: cover the screen the moment an internal link is clicked
  useEffect(() => {
    if (reduce) return;
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest<HTMLAnchorElement>("a");
      if (!a || a.target === "_blank" || a.hasAttribute("download")) return;
      if (a.closest("[data-route-anim='self']")) return; // folders run their own animation
      const href = a.getAttribute("href");
      if (!href || !href.startsWith("/")) return;
      const url = new URL(href, window.location.href);
      if (url.pathname === window.location.pathname) return;
      setView({ label: pageLabel(url.pathname), phase: "cover" });
    };
    // capture phase: runs before Next's own link handler
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [reduce]);

  // the new page is ready: fade the cover away (before paint, so there is no flash)
  useLayoutEffect(() => {
    if (prev.current === pathname) return;
    prev.current = pathname;
    setView({ label: pageLabel(pathname), phase: "reveal" });
  }, [pathname]);

  useEffect(() => {
    if (!view) return;
    // a cover that never gets a page change (failed navigation) is cleared after 6s
    const t = window.setTimeout(() => setView(null), view.phase === "cover" ? 6000 : 700);
    return () => window.clearTimeout(t);
  }, [view]);

  if (reduce || !view) return null;

  return (
    <div key={view.phase} data-phase={view.phase} aria-hidden className="liquid pointer-events-none fixed inset-0 z-[90]">
      <div className="liquid-sheet absolute inset-0" />
      <div className="absolute inset-0 grid place-items-center">
        <div className="liquid-blob absolute h-40 w-40" />
        <p className="liquid-label relative font-mono text-xs uppercase tracking-[0.4em]">{view.label}</p>
      </div>
    </div>
  );
}