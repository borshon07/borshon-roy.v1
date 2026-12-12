import type { Metadata } from "next";
import Studio from "@/sections/studio/Studio";

export const metadata: Metadata = { title: "The Studio" };

export default function Page() {
  return (
    <main className="flex-1">
      <Studio />
    </main>
  );
}