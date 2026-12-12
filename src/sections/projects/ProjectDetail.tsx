"use client";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Reveal from "@/components/common/Reveal";
import LinkPill from "@/sections/projects/LinkPill";
import ProjectShot from "@/sections/projects/ProjectShot";
import TechChips from "@/sections/projects/TechChips";
import { skillGroups } from "@/data/skills";
import type { Project } from "@/types";

/** Group the project's tech by the same categories as the Skills page. */
function groupTech(tech: string[]) {
  const groups = skillGroups
    .map((g) => ({ label: g.label, items: tech.filter((t) => g.items.includes(t)) }))
    .filter((g) => g.items.length > 0);
  const known = new Set(skillGroups.flatMap((g) => g.items));
  const other = tech.filter((t) => !known.has(t));
  return other.length ? [...groups, { label: "Libraries & services", items: other }] : groups;
}

interface Props {
  project: Project;
  prev: Project;
  next: Project;
}

export default function ProjectDetail({ project, prev, next }: Props) {
  const groups = groupTech(project.tech);

  return (
    <section aria-labelledby="project-title" className="px-6 pb-24 pt-32">
      <div className="mx-auto max-w-6xl">
        <Link
          href="/projects"
          className="mb-8 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-soft/60 transition-colors hover:text-cyan-neon"
        >
          <ArrowLeft size={14} aria-hidden /> All projects
        </Link>

        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-cyan-neon">Project {project.index}</p>
          <h1
            id="project-title"
            className="mt-3 font-display text-5xl font-bold leading-[0.95] tracking-tightest sm:text-7xl"
          >
            {project.title}
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-soft/75">{project.description}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            {project.live && <LinkPill href={project.live}>Live demo</LinkPill>}
            {project.client && <LinkPill href={project.client} icon="git">Client repo</LinkPill>}
            {project.server && <LinkPill href={project.server} icon="git">Server repo</LinkPill>}
            {project.github && <LinkPill href={project.github} icon="git">GitHub repo</LinkPill>}
          </div>
        </Reveal>

        <Reveal delay={0.1} className="group mt-12">
          <ProjectShot project={project} />
        </Reveal>

        <div className="mt-16 grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <Reveal>
            <h2 className="font-mono text-xs uppercase tracking-[0.3em] text-signal">Overview</h2>
            <p className="mt-4 text-soft/75">{project.description}</p>

            {project.highlights && project.highlights.length > 0 && (
              <>
                <h2 className="mt-10 font-mono text-xs uppercase tracking-[0.3em] text-signal">Highlights</h2>
                <ul className="mt-4 space-y-3">
                  {project.highlights.map((h) => (
                    <li key={h} className="flex gap-3 text-soft/75">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-electric" />
                      {h}
                    </li>
                  ))}
                </ul>
              </>
            )}
          </Reveal>

          <Reveal delay={0.1}>
            <h2 className="font-mono text-xs uppercase tracking-[0.3em] text-signal">Tech stack</h2>
            <div className="mt-4 space-y-6">
              {groups.map((g) => (
                <div key={g.label} className="glass rounded-2xl p-5">
                  <p className="mb-3 font-display text-lg font-semibold">{g.label}</p>
                  <TechChips items={g.items} />
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        <nav aria-label="More projects" className="mt-20 grid gap-4 sm:grid-cols-2">
          {[
            { p: prev, dir: "Previous" },
            { p: next, dir: "Next" },
          ].map(({ p, dir }) => (
            <Link
              key={dir}
              href={`/projects/${p.id}`}
              className="glass group flex items-center justify-between gap-4 rounded-2xl p-6 transition-colors hover:border-cyan-neon"
            >
              <span>
                <span className="block font-mono text-[11px] uppercase tracking-widest text-soft/50">{dir}</span>
                <span className="mt-1 block font-display text-xl font-semibold">{p.title}</span>
              </span>
              {dir === "Next" ? <ArrowRight size={18} aria-hidden /> : <ArrowLeft size={18} aria-hidden className="order-first" />}
            </Link>
          ))}
        </nav>
      </div>
    </section>
  );
}