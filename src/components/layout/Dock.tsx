"use client";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { motion, useMotionValue, useSpring, useTransform, type MotionValue } from "framer-motion";
import { FolderOpen, Home, Layers, Mail, Palette, User, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

const MotionLink = motion.create(Link);

const items: { href: string; label: string; Icon: LucideIcon }[] = [
  { href: "/", label: "Home", Icon: Home },
  { href: "/about", label: "About", Icon: User },
  { href: "/skills", label: "Skills", Icon: Layers },
  { href: "/projects", label: "Projects", Icon: FolderOpen },
  { href: "/studio", label: "Studio", Icon: Palette },
  { href: "/contact", label: "Contact", Icon: Mail },
];

const RESET = -9999;

function DockItem({
  href, label, Icon, active, mouseX,
}: { href: string; label: string; Icon: LucideIcon; active: boolean; mouseX: MotionValue<number> }) {
  const ref = useRef<HTMLAnchorElement>(null);

  // size grows as the mouse gets close, like the macOS dock
  const distance = useTransform(mouseX, (x) => {
    const r = ref.current?.getBoundingClientRect();
    return r ? x - (r.left + r.width / 2) : 999;
  });
  const size = useSpring(useTransform(distance, [-110, 0, 110], [42, 62, 42]), { stiffness: 320, damping: 24 });

  return (
    <li className="relative flex flex-col items-center">
      <MotionLink
        ref={ref}
        href={href}
        onClick={() => mouseX.set(RESET)}
        style={{ width: size, height: size }}
        aria-label={label}
        aria-current={active ? "page" : undefined}
        className={cn(
          "group relative grid place-items-center rounded-2xl border transition-colors",
          active
            ? "border-electric/60 bg-electric/20 text-electric"
            : "border-white/15 bg-white/5 text-soft/80 [@media(hover:hover)]:hover:text-cyan-neon"
        )}
      >
        <Icon size={20} aria-hidden />
        {/* tooltip only where real hover exists, so it never sticks after a tap */}
        <span className="pointer-events-none absolute -top-9 whitespace-nowrap rounded-md border border-white/15 bg-void/90 px-2 py-1 font-mono text-[10px] uppercase tracking-widest opacity-0 transition-opacity [@media(hover:hover)]:group-hover:opacity-100">
          {label}
        </span>
      </MotionLink>
      <span aria-hidden className={cn("mt-1.5 h-1 w-1 rounded-full", active ? "bg-electric" : "bg-transparent")} />
    </li>
  );
}

export default function Dock() {
  const pathname = usePathname();
  const mouseX = useMotionValue(RESET);

  // after a page change the dock shrinks back, until the mouse moves again
  useEffect(() => {
    mouseX.set(RESET);
  }, [pathname, mouseX]);

  return (
    <nav aria-label="Primary" className="pointer-events-none fixed inset-x-0 bottom-3 z-50 flex justify-center px-3">
      <ul
        // real mouse only: touch never magnifies, so nothing gets stuck big after a tap
        onPointerMove={(e) => {
          if (e.pointerType === "mouse") mouseX.set(e.clientX);
        }}
        onPointerLeave={() => mouseX.set(RESET)}
        className="glass glass-blur pointer-events-auto flex items-end gap-1.5 rounded-3xl px-3 pb-1.5 pt-2.5"
      >
        {items.map((it) => (
          <DockItem
            key={it.href}
            {...it}
            mouseX={mouseX}
            active={it.href === "/" ? pathname === "/" : pathname.startsWith(it.href)}
          />
        ))}
      </ul>
    </nav>
  );
}