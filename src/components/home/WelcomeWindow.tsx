"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { profile } from "@/data/profile";

export default function WelcomeWindow() {
  return (
    <motion.section
      aria-labelledby="welcome-title"
      initial={{ opacity: 0, y: 24, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="glass w-full max-w-xl overflow-hidden rounded-2xl"
    >
      {/* hover anywhere on the card to glitch it */}
      <div className="glitch-card">
        <div className="glitch-inner">
          <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
            <span aria-hidden className="h-3 w-3 rounded-full bg-signal" />
            <span aria-hidden className="h-3 w-3 rounded-full bg-soft/25" />
            <span aria-hidden className="h-3 w-3 rounded-full bg-soft/25" />
            <span className="mx-auto pr-12 font-mono text-[11px] tracking-widest text-soft/50">welcome.txt</span>
          </div>

          <div className="p-8">
            <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-cyan-neon">{profile.location}</p>
            <h1
              id="welcome-title"
              className="mt-3 font-display text-[clamp(2.4rem,4.2vw,3.75rem)] font-bold leading-[0.98] tracking-tightest"
            >
              {profile.name}
              <span className="block text-electric">{profile.title}</span>
            </h1>

            <p className="mt-5 leading-relaxed text-soft/75">{profile.intro}</p>
            <p className="mt-4 font-mono text-xs leading-relaxed text-soft/50">
              Currently studying: Diploma in Computer Science &amp; Technology, Dinajpur Government Polytechnic
              Institute.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 rounded-full bg-electric px-6 py-3 font-mono text-xs uppercase tracking-widest text-void transition-colors hover:bg-cyan-neon"
              >
                View projects <ArrowRight size={14} aria-hidden />
              </Link>
              <Link
                href="/contact"
                className="rounded-full border border-white/25 px-6 py-3 font-mono text-xs uppercase tracking-widest transition-colors hover:border-cyan-neon hover:text-cyan-neon"
              >
                Contact
              </Link>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}