"use client";
import { usePathname } from "next/navigation";
import { Github, Linkedin, Mail } from "lucide-react";
import { profile } from "@/data/profile";
import { cn } from "@/lib/utils";

const links = [
  { href: profile.github, label: "GitHub", Icon: Github },
  { href: profile.linkedin, label: "LinkedIn", Icon: Linkedin },
  { href: `mailto:${profile.email}`, label: "Email", Icon: Mail },
];

export default function Footer() {
  const isHome = usePathname() === "/";

  return (
    <footer
      className={cn(
        "glass relative z-10 rounded-none border-x-0 border-b-0 px-6 py-4 pb-24",
        isHome && "md:pb-4",
      )}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 font-mono text-[11px] text-white/60">
        <p>
          © {new Date().getFullYear()} {profile.name}
          <span className="hidden sm:inline"> · {profile.location}</span>
        </p>
        <ul className="flex items-center gap-4">
          {links.map(({ href, label, Icon }) => (
            <li key={label}>
              <a
                href={href}
                aria-label={label}
                {...(href.startsWith("http")
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                className="transition-colors hover:text-cyan-neon"
              >
                <Icon size={16} aria-hidden />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
