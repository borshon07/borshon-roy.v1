"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import SectionHeading from "@/components/common/SectionHeading";
import LinkPill from "@/sections/projects/LinkPill";
import ProjectShot from "@/sections/projects/ProjectShot";
import TechChips from "@/sections/projects/TechChips";
import type { Project } from "@/types";
import { cn } from "@/lib/utils";

const detailBtn =
  "inline-flex items-center gap-2 rounded-full bg-electric px-5 py-2.5 font-mono text-xs uppercase tracking-widest text-void transition-colors hover:bg-cyan-neon";

function Feature({ p, i }: { p: Project; i: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="group grid items-center gap-10 lg:grid-cols-12"
    >
      <div className={cn("lg:col-span-7", i % 2 === 1 && "lg:order-2")}>
        <ProjectShot project={p} />
      </div>

      <div className={cn("lg:col-span-5", i % 2 === 1 && "lg:order-1")}>
        <p className="font-display text-7xl font-bold text-outline sm:text-8xl" aria-hidden>{p.index}</p>
        <h3 className="mt-2 font-display text-4xl font-bold tracking-tightest sm:text-5xl">
          <Link href={`/projects/${p.id}`} data-cursor="OPEN" className="transition-colors hover:text-cyan-neon">
            {p.title}
          </Link>
        </h3>
        <p className="mt-4 text-soft/70">{p.description}</p>

        <div className="mt-6">
          <TechChips items={p.tech} max={8} />
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link href={`/projects/${p.id}`} className={detailBtn}>
            Case study <ArrowRight size={14} aria-hidden />
          </Link>
          {p.live && <LinkPill href={p.live}>Live</LinkPill>}
          {p.client && <LinkPill href={p.client} icon="git">Client</LinkPill>}
          {p.server && <LinkPill href={p.server} icon="git">Server</LinkPill>}
          {p.github && <LinkPill href={p.github} icon="git">GitHub</LinkPill>}
        </div>
      </div>
    </motion.article>
  );
}

interface Props {
  items: Project[];
  id: string;
  index: string;
  eyebrow: string;
  title: string;
}

export default function Projects({ items, id, index, eyebrow, title }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="px-6 pb-32 pt-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading id={`${id}-title`} index={index} eyebrow={eyebrow} title={title} />
        <div className="space-y-32">
          {items.map((p, i) => (
            <Feature key={p.id} p={p} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}