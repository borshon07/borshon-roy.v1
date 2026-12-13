import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
} from "lucide-react";
import TechChips from "@/sections/projects/TechChips";
import { profile } from "@/data/profile";
import SelectedWork from "./SelectedWork";

const stack = ["React.js", "Next.js", "TypeScript", "Node.js", "MongoDB"];

const links = [
  { href: profile.github, label: "GitHub", Icon: Github },
  { href: profile.linkedin, label: "LinkedIn", Icon: Linkedin },
  { href: `mailto:${profile.email}`, label: "Email", Icon: Mail },
];

function Avatar() {
  return profile.photo ? (
    <Image
      src={profile.photo}
      alt={`Portrait of ${profile.name}`}
      width={72}
      height={72}
      priority
      className="h-[72px] w-[72px] shrink-0 rounded-2xl object-cover"
    />
  ) : (
    <span
      aria-hidden
      className="grid h-[72px] w-[72px] shrink-0 place-items-center rounded-2xl bg-electric font-display text-2xl font-bold text-void"
    >
      BR
    </span>
  );
}

/** Phone home screen: who, what, proof and how to reach me, all in the first two screens. */
export default function MobileHome() {
  return (
    <div className="px-4 pb-6 pt-5">
      <section
        aria-labelledby="m-title"
        className="enter glass rounded-3xl p-5"
        style={{ "--i": 2 } as React.CSSProperties}
      >
        <div className="flex items-center gap-4">
          <Avatar />
          <div className="min-w-0">
            <h1
              id="m-title"
              className="font-display text-[26px] font-bold leading-tight tracking-tight"
            >
              {profile.name}
            </h1>
            <p className="font-display text-base font-semibold text-electric">
              {profile.title}
            </p>
            <p className="mt-0.5 font-mono text-[11px] uppercase tracking-widest text-soft/60">
              {profile.location}
            </p>
          </div>
        </div>

        <p className="mt-5 text-[15px] leading-relaxed text-soft/80">
          {profile.heroText}
        </p>

        <div className="mt-5">
          <TechChips items={stack} />
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3">
          <Link
            href="/projects"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-electric font-mono text-xs uppercase tracking-widest text-void active:scale-[0.98]"
          >
            View projects <ArrowRight size={14} aria-hidden />
          </Link>
          <Link
            href="/contact"
            className="inline-flex h-12 items-center justify-center rounded-full border border-white/25 font-mono text-xs uppercase tracking-widest active:scale-[0.98]"
          >
            Contact
          </Link>
        </div>

        <ul className="mt-3 grid grid-cols-3 gap-3">
          {links.map(({ href, label, Icon }) => (
            <li key={label}>
              <a
                href={href}
                {...(href.startsWith("http")
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                className="flex h-11 items-center justify-center gap-2 rounded-xl border border-white/15 text-sm active:bg-white/10"
              >
                <Icon size={16} aria-hidden /> {label}
              </a>
            </li>
          ))}
        </ul>

        <p className="mt-5 flex items-start gap-2 text-xs leading-relaxed text-soft/60">
          <GraduationCap size={16} className="mt-px shrink-0" aria-hidden />
          Diploma in Computer Science &amp; Technology, Dinajpur Government
          Polytechnic Institute. Expected graduation 2030.
        </p>
      </section>

      <SelectedWork />
    </div>
  );
}
