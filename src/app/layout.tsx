import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { profile } from "@/data/profile";
import Providers from "@/components/layout/Providers";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Background from "@/components/layout/Background";
import Preloader from "@/components/common/Preloader";

const space = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
  display: "swap",
});
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});
const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
const googleVerification = process.env.GOOGLE_SITE_VERIFICATION;
const description =
  "Borshon Roy is a MERN Stack Developer from Dinajpur, Bangladesh, building modern web applications and interactive digital experiences.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Borshon Roy — MERN Stack Developer",
    template: "%s | Borshon Roy",
  },
  description,
  keywords: [
    "Borshon Roy",
    "Barshon Roy",
    "borshon07",
    "MERN Stack Developer",
    "Full-Stack Developer",
    "React",
    "Next.js",
    "Node.js",
    "Express.js",
    "MongoDB",
    "TypeScript",
    "Dinajpur",
    "Bangladesh",
  ],
  authors: [{ name: profile.name, url: profile.github }],
  creator: profile.name,
  publisher: profile.name,
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  ...(googleVerification
    ? {
        verification: { google: googleVerification },
      }
    : {}),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    title: "Borshon Roy — MERN Stack Developer",
    description,
    siteName: "Borshon Roy",
    images: [
      {
        url: "/projects-image/mentorlagbe.png",
        width: 1200,
        height: 630,
        alt: "Borshon Roy — MERN Stack Developer Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Borshon Roy — MERN Stack Developer",
    description,
    images: ["/projects-image/mentorlagbe.png"],
  },
};
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#0E0A08",
};

const PRELOADER = true; // set to false to remove the intro completely

// runs before first paint: sets the theme and decides if the intro plays (once per session, home only, not for reduced motion)
const themeScript = `(function(){try{var d=document.documentElement;var t=localStorage.getItem("theme");d.dataset.theme=(t==="light"||t==="dark")?t:"dark";var skip=${
  PRELOADER ? "false" : "true"
}||location.pathname!=="/"||sessionStorage.getItem("preloaded")||matchMedia("(prefers-reduced-motion: reduce)").matches;d.dataset.preloader=skip?"off":"running"}catch(e){document.documentElement.dataset.theme="dark";document.documentElement.dataset.preloader="off"}})();`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const sameAsLinks = Array.from(
    new Set(
      [
        profile.github || "https://github.com/borshon07",
        "linkedin" in profile && typeof profile.linkedin === "string"
          ? profile.linkedin
          : "https://www.linkedin.com/in/borshon-roy09/",
        "https://www.facebook.com/barshon.roy.07",
        "https://www.instagram.com/uzumaki_br07/",
      ].filter((link): link is string => Boolean(link)),
    ),
  );

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Borshon Roy",
    alternateName: ["Barshon Roy", "borshon07"],
    url: siteUrl,
    jobTitle: "MERN Stack Developer",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Dinajpur",
      addressCountry: "BD",
    },
    ...(sameAsLinks.length > 0 ? { sameAs: sameAsLinks } : {}),
  };

  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`${space.variable} ${inter.variable} ${mono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-svh">
        {PRELOADER && <Preloader />}
        <Providers>
          <div className="relative isolate flex min-h-svh flex-col bg-void">
            <Background />
            <Navbar />
            <div className="flex flex-1 flex-col">{children}</div>
            <Footer />
          </div>
        </Providers>
      </body>
    </html>
  );
}
