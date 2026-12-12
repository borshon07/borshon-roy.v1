import type { Metadata } from "next";
import About from "@/sections/about/About";

export const metadata: Metadata = { title: "About" };

export default function Page() {
  return (
    <main className="flex-1">
      <About />
    </main>
  );
}