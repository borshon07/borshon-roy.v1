"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { projects } from "@/data/projects";
import { techIcon } from "@/lib/techIcons";

/** Overlapping round tech logos, one tight line. */
function MiniIcons({ items, max = 5 }: { items: string[]; max?: number }) {
  const shown = items.slice(0, max);
  const rest = items.length - shown.length;

  return (
    <ul className="flex items-center" aria-label="Technologies used">
      {shown.map((label, i) => {
        const t = techIcon(label);
        return (
          <li
            key={label}
            title={label}
            className="-ml-2 grid h-8 w-8 place-items-center rounded-full ring-2 ring-void first:ml-0 [&>svg]:h-4 [&>svg]:w-4"
            style={{ background: t.plate, zIndex: shown.length - i }}
          >
            {t.node}
            <span className="sr-only">{label}</span>
          </li>
        );
      })}
      {rest > 0 && (
        <li className="-ml-2 grid h-8 min-w-8 place-items-center rounded-full bg-soft/15 px-2 font-mono text-[10px] ring-2 ring-void">
          +{rest}
        </li>
      )}
    </ul>
  );
}

export default function SelectedWork() {
  return (
    <section
      aria-labelledby="m-work"
      className="enter mt-8"
      style={{ "--i": 4 } as React.CSSProperties}
    >
      <div className="mb-4 flex items-end justify-between">
        <h2
          id="m-work"
          className="font-mono text-[11px] uppercase tracking-[0.3em] text-signal"
        >
          Selected work
        </h2>
        <span className="font-mono text-[11px] text-soft/50">
          {String(projects.length).padStart(2, "0")} projects
        </span>
      </div>

      <ul className="space-y-4">
        {projects.map((p, i) => (
          <motion.li
            key={p.id}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{
              duration: 0.6,
              delay: i * 0.08,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            <motion.article
              whileTap={{ scale: 0.985 }}
              className="group glass relative overflow-hidden rounded-3xl p-5 pl-6"
            >
              {/* accent line fills while pressed (and on hover where a mouse exists) */}
              <span
                aria-hidden
                className="absolute bottom-5 left-0 top-5 w-1 origin-top scale-y-[0.35] rounded-full bg-gradient-to-b from-electric to-signal transition-transform duration-500 group-active:scale-y-100 [@media(hover:hover)]:group-hover:scale-y-100"
              />
              {/* big outlined index as a watermark */}
              <span
                aria-hidden
                className="pointer-events-none absolute -right-1 -top-4 select-none font-display text-8xl font-bold text-outline opacity-60"
              >
                {p.index}
              </span>

              <div>
                <h3 className="font-display text-2xl font-bold tracking-tight">
                  {p.title}
                </h3>
                <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-soft/70">
                  {p.description}
                </p>

                <div className="mt-4">
                  <MiniIcons items={p.tech} />
                </div>

                <div className="mt-5 flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-electric">
                    Case study
                    <ArrowRight
                      size={14}
                      aria-hidden
                      className="transition-transform duration-300 group-active:translate-x-1.5 [@media(hover:hover)]:group-hover:translate-x-1.5"
                    />
                  </span>

                  {p.live && (
                    <a
                      href={p.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="relative z-20 inline-flex h-10 items-center gap-1.5 rounded-full border border-white/25 px-4 font-mono text-[11px] uppercase tracking-widest transition-colors active:bg-white/10"
                    >
                      Live <ArrowUpRight size={14} aria-hidden />
                    </a>
                  )}
                </div>
              </div>

              {/* the whole card opens the case study */}
              <Link
                href={`/projects/${p.id}`}
                aria-label={`${p.title}: open case study`}
                className="absolute inset-0 z-10 rounded-3xl"
              />
            </motion.article>
          </motion.li>
        ))}
      </ul>

      <Link
        href="/projects"
        className="mt-4 flex h-12 items-center justify-center gap-2 rounded-full border border-white/25 font-mono text-xs uppercase tracking-widest active:bg-white/10"
      >
        All projects <ArrowRight size={14} aria-hidden />
      </Link>
    </section>
  );
}
