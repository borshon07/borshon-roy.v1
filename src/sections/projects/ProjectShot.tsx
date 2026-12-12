import Image from "next/image";
import type { Project } from "@/types";

export default function ProjectShot({ project }: { project: Project }) {
  return (
    <div className="overflow-hidden rounded-xl border border-white/10 bg-graphite">
      <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3" aria-hidden>
        <span className="h-2.5 w-2.5 rounded-full bg-signal" />
        <span className="h-2.5 w-2.5 rounded-full bg-soft/20" />
        <span className="h-2.5 w-2.5 rounded-full bg-soft/20" />
        <span className="ml-3 truncate font-mono text-[10px] text-soft/40">
          {project.live?.replace("https://", "") ?? project.title.toLowerCase()}
        </span>
      </div>
      <div className="relative aspect-[16/10] overflow-hidden">
        {project.screenshot ? (
          <Image
            src={project.screenshot}
            alt={`${project.title} screenshot`}
            fill
            sizes="(min-width: 1024px) 55vw, 100vw"
            className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center bg-[radial-gradient(circle_at_center,rgb(var(--c-electric)/0.15),transparent_70%)]">
            <p className="font-mono text-xs uppercase tracking-widest text-soft/40">Screenshot coming soon</p>
          </div>
        )}
      </div>
    </div>
  );
}