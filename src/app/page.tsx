import type { Metadata } from "next";
import HomeDesktop from "@/components/home/HomeDesktop";
import { profile } from "@/data/profile";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
).replace(/\/$/, "");

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.title,
  url: siteUrl,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Dinajpur",
    addressCountry: "BD",
  },
  sameAs: [profile.github, profile.linkedin],
};

export default function Home() {
  return (
    <main className="flex flex-1 flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(person).replace(/</g, "\\u003c"),
        }}
      />
      <HomeDesktop />
    </main>
  );
}
