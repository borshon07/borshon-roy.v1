import type { Metadata } from "next";
import Contact from "@/sections/contact/Contact";

export const metadata: Metadata = { title: "Contact" };

export default function Page() {
  return (
    <main className="flex-1">
      <Contact />
    </main>
  );
}