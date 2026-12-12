"use client";
import Link from "next/link";
import { motion, useDragControls } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { profile } from "@/data/profile";
import { useMediaQuery } from "@/hooks/useMediaQuery";

export default function WelcomeWindow({ constraintsRef }: { constraintsRef: React.RefObject<HTMLElement> }) {
  const controls = useDragControls();
  const desktop = useMediaQuery("(min-width: 768px)");

  return (
    <div className="pointer-events-none md:absolute md:inset-0 md:flex md:items-center md:pl-[7vw] md:pr-44">
      <motion.section
        aria-labelledby="welcome-title"
        drag={desktop}
        dragControls={controls}
        dragListener={false}
        dragConstraints={constraintsRef}
        dragMomentum={false}
        dragElastic={0.05}
        initial={{ opacity: 0, y: 24, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="glass pointer-events-auto w-full max-w-xl overflow-hidden rounded-2xl"
      >
        <div
          data-cursor={desktop ? "DRAG" : undefined}
          onPointerDown={(e) => desktop && controls.start(e)}
          className="flex items-center gap-2 border-b border-white/10 px-4 py-3 md:touch-none"
        >
          <span aria-hidden className="h-3 w-3 rounded-full bg-signal" />
          <span aria-hidden className="h-3 w-3 rounded-full bg-soft/25" />
          <span aria-hidden className="h-3 w-3 rounded-full bg-soft/25" />
          <span className="mx-auto pr-12 font-mono text-[11px] tracking-widest text-soft/50">welcome.txt</span>
        </div>

        <div className="p-5 sm:p-8">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-cyan-neon sm:tracking-[0.3em]">
            {profile.location}
          </p>
          <h1
            id="welcome-title"
            className="mt-3 font-display text-[clamp(2rem,8.5vw,3.75rem)] font-bold leading-[0.98] tracking-tightest"
          >
            {profile.name}
            <span className="block text-electric">{profile.title}</span>
          </h1>

          <p className="mt-5 text-[15px] leading-relaxed text-soft/75 sm:text-base">{profile.intro}</p>
          <p className="mt-4 font-mono text-xs leading-relaxed text-soft/50">
            Currently studying: Diploma in Computer Science &amp; Technology, Dinajpur Government Polytechnic Institute.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 rounded-full bg-electric px-5 py-3 font-mono text-xs uppercase tracking-widest text-void transition-colors hover:bg-cyan-neon sm:px-6"
            >
              View projects <ArrowRight size={14} aria-hidden />
            </Link>
            <Link
              href="/contact"
              className="rounded-full border border-white/25 px-5 py-3 font-mono text-xs uppercase tracking-widest transition-colors hover:border-cyan-neon hover:text-cyan-neon sm:px-6"
            >
              Contact
            </Link>
          </div>

          <p className="mt-6 hidden font-mono text-[10px] uppercase tracking-[0.3em] text-soft/40 md:block">
            Open a folder on the right →
          </p>
          <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.3em] text-soft/40 md:hidden">
            Open the menu ↗ to explore
          </p>
        </div>
      </motion.section>
    </div>
  );
}