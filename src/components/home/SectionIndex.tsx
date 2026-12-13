"use client";
import Link from "next/link";

import { navItems } from "@/lib/nav";

/** Desktop navigation: a big numbered index. Hover fills the row (transform only, so it stays smooth). */
export default function SectionIndex() {
  return (
    <nav aria-label="Sections" className="w-full max-w-sm shrink-0">
      <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.3em] text-soft/50">
        Index
      </p>
      <ol className="border-t border-white/20">
        {navItems.map((it, i) => {
          const Icon = it.Icon;
          return (
            <li
              key={it.href}
              className="enter enter-left"
              style={{ "--i": 4 + i } as React.CSSProperties}
            >
              <Link
                href={it.href}
                data-cursor="OPEN"
                className="group relative flex items-center gap-5 border-b border-white/20 py-5 pr-2 outline-none"
              >
                <span
                  aria-hidden
                  className="absolute inset-0 origin-left scale-x-0 bg-electric/10 transition-transform duration-300 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100"
                />
                <span className="relative font-mono text-xs text-signal">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="relative min-w-0 flex-1">
                  <span className="block font-display text-3xl font-bold tracking-tight transition-transform duration-300 group-hover:translate-x-2">
                    {it.label}
                  </span>
                  <span className="block text-sm text-soft/60 transition-transform duration-300 group-hover:translate-x-2">
                    {it.hint}
                  </span>
                </span>
                <span className="relative grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/25 transition-colors duration-300 group-hover:border-electric group-hover:bg-electric group-hover:text-void group-focus-visible:border-electric group-focus-visible:bg-electric group-focus-visible:text-void">
                  <Icon size={18} aria-hidden />
                </span>
              </Link>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
