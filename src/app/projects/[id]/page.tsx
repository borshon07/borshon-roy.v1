import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProjectDetail from "@/sections/projects/ProjectDetail";
import { projects } from "@/data/projects";

type Params = { id: string };
// `params` is a plain object in older Next and a Promise in newer Next; awaiting handles both.
type Props = { params: Promise<Params> | Params };

export function generateStaticParams() {
  return projects.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const p = projects.find((x) => x.id === id);
  return { title: p?.title ?? "Project", description: p?.description };
}

export default async function Page({ params }: Props) {
  const { id } = await params;
  const i = projects.findIndex((p) => p.id === id);
  if (i < 0) notFound();

  return (
    <main className="flex-1">
      <ProjectDetail
        project={projects[i]}
        prev={projects[(i - 1 + projects.length) % projects.length]}
        next={projects[(i + 1) % projects.length]}
      />
    </main>
  );
}