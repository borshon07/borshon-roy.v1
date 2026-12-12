import type { Metadata } from "next";
import Skills from "@/sections/skills/Skills";

export const metadata: Metadata = { title: "Skills" };

export default function Page() {
  return (
    <main className="flex-1">
      <Skills />
    </main>
  );
}