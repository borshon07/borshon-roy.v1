"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import ThemeToggle from "@/components/layout/ThemeToggle";
import { profile } from "@/data/profile";
import { cn } from "@/lib/utils";

interface Props {
  title?: string; // page name on inner pages (like the active app name on a Mac)
  fixed?: boolean;
}

export default function MenuBar({ title, fixed = false }: Props) {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const t = window.setInterval(() => setNow(new Date()), 30_000);
    return () => window.clearInterval(t);
  }, []);

  const time = now?.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
  const date = now?.toLocaleDateString([], {
    weekday: "short",
    day: "numeric",
    month: "short",
  });

  return (
    <div
      className={cn(
        "glass flex h-14 items-center justify-between rounded-none border-x-0 border-t-0 px-3 text-[13px] sm:px-4",
        fixed ? "fixed inset-x-0 top-0 z-50" : "relative z-20",
      )}
    >
      <div className="flex min-w-0 items-center gap-3">
        {/* big, obvious way back to the home screen */}
        <Link
          href="/"
          aria-label="Go to home"
          title="Home"
          className="inline-flex h-10 shrink-0 items-center whitespace-nowrap rounded-xl border border-white/25 px-3.5 font-display text-lg font-bold leading-none transition-colors hover:border-cyan-neon hover:text-cyan-neon active:scale-95"
        >
          BR<span className="text-signal">/</span>
        </Link>
        {title ? (
          <span className="truncate font-mono text-xs font-semibold uppercase tracking-widest">
            {title}
          </span>
        ) : (
          <>
            <span className="truncate font-semibold">{profile.name}</span>
            <span className="hidden text-soft/60 sm:inline">
              {profile.title}
            </span>
          </>
        )}
      </div>
      <div className="flex items-center gap-2 sm:gap-3">
        <span
          className="hidden font-mono text-xs text-soft/70 sm:inline"
          suppressHydrationWarning
        >
          {date} {time}
        </span>
        <ThemeToggle />
      </div>
    </div>
  );
}
