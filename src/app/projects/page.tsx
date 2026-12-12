import type { Metadata } from "next";
import Projects from "@/sections/projects/Projects";
import { projects } from "@/data/projects";

export const metadata: Metadata = { title: "Projects" };

export default function Page() {
  return (
    <main className="flex-1">
      <Projects items={projects} id="projects" index="03" eyebrow="Projects" title="THINGS I'VE BUILT." />
    </main>
  );
}