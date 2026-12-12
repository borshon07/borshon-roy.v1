import type { ReactNode } from "react";
import { Code2, Cuboid, ShieldCheck, Sparkles, Webhook, type LucideIcon } from "lucide-react";
import {
  siBetterauth, siCss, siExpress, siFramer, siGit, siGithub, siGsap, siHeroui, siHtml5,
  siJavascript, siJsonwebtokens, siMongodb, siNextdotjs, siNodedotjs, siNpm, siPostman,
  siReact, siReacthookform, siShadcnui, siStripe, siSwiper, siTailwindcss, siThreedotjs,
  siTypescript, siVercel, siZod,
  type SimpleIcon,
} from "simple-icons";

const brand: Record<string, SimpleIcon> = {
  HTML5: siHtml5,
  CSS3: siCss,
  JavaScript: siJavascript,
  TypeScript: siTypescript,
  "React.js": siReact,
  "Next.js": siNextdotjs,
  "Tailwind CSS": siTailwindcss,
  "Framer Motion": siFramer,
  "Node.js": siNodedotjs,
  "Express.js": siExpress,
  MongoDB: siMongodb,
  "Better Auth": siBetterauth,
  Git: siGit,
  GitHub: siGithub,
  Vercel: siVercel,
  Postman: siPostman,
  npm: siNpm,
  "Three.js": siThreedotjs,
  GSAP: siGsap,
  Stripe: siStripe,
  JWT: siJsonwebtokens,
  "shadcn/ui": siShadcnui,
  Swiper: siSwiper,
  Zod: siZod,
  "React Hook Form": siReacthookform,
  HeroUI: siHeroui,
};

// no official brand logo: clean generic icons instead of a fake one
const generic: Record<string, LucideIcon> = {
  "REST API": Webhook,
  Authentication: ShieldCheck,
  "VS Code": Code2,
  "React Three Fiber": Cuboid,
  "Advanced Animation": Sparkles,
};

const rgb = (hex: string) => [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16)) as [number, number, number];

function luminance(hex: string) {
  const [r, g, b] = rgb(hex).map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function shade(hex: string, k: number) {
  const part = (n: number) => Math.round(n * k).toString(16).padStart(2, "0");
  const [r, g, b] = rgb(hex);
  return `#${part(r)}${part(g)}${part(b)}`;
}

export interface TechIcon {
  plate: string; // CSS gradient behind the icon
  node: ReactNode;
}

export function techIcon(label: string): TechIcon {
  const b = brand[label];
  if (b) {
    const lum = luminance(b.hex);
    const nearBlack = lum < 0.08;
    const plate = nearBlack
      ? "linear-gradient(135deg, #5a606c, #1c1f27)"
      : `linear-gradient(135deg, #${b.hex}, ${shade(b.hex, 0.62)})`;
    const ink = nearBlack ? "#ffffff" : lum > 0.5 ? "#111111" : "#ffffff";
    return {
      plate,
      node: (
        <svg viewBox="0 0 24 24" width={30} height={30} fill={ink} role="img" aria-label={b.title}>
          <path d={b.path} />
        </svg>
      ),
    };
  }

  const Generic = generic[label];
  return {
    plate: "linear-gradient(135deg, #ff9a5c, #e05a14)",
    node: Generic ? (
      <Generic size={26} color="#ffffff" strokeWidth={2} aria-label={label} />
    ) : (
      <span className="font-mono text-sm font-bold text-[#ffffff]">{label.slice(0, 2)}</span>
    ),
  };
}