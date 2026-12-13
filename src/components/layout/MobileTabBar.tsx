"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { navItems } from "@/lib/nav";
import { cn } from "@/lib/utils";

/** Phone navigation: fixed to the bottom edge, five equal slots, labels always visible.
 *  Only the active pill moves; nothing grows or shifts. */
export default function MobileTabBar() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Primary"
      className="enter pointer-events-none fixed inset-x-0 bottom-0 z-50 px-3 pb-[max(0.5rem,env(safe-area-inset-bottom))] md:hidden"
      style={{ "--i": 6 } as React.CSSProperties}
    >
      <ul className="glass pointer-events-auto mx-auto grid max-w-md grid-cols-5 rounded-3xl p-1.5">
        {navItems.map(({ href, label, Icon }) => {
          const active = pathname.startsWith(href);
          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative flex h-14 flex-col items-center justify-center gap-1 rounded-2xl text-[10px] font-medium transition active:scale-95",
                  active ? "text-electric" : "text-soft/70",
                )}
              >
                {active && (
                  <motion.span
                    layoutId="tab-pill"
                    aria-hidden
                    className="absolute inset-0 rounded-2xl bg-electric/15 ring-1 ring-electric/40"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  />
                )}
                <Icon size={20} aria-hidden className="relative" />
                <span className="relative">{label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
