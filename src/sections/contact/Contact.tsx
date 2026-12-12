import { Github, Linkedin, Mail } from "lucide-react";
import Reveal from "@/components/common/Reveal";
import { profile } from "@/data/profile";
import ContactForm from "./ContactForm";

const links = [
  { href: `mailto:${profile.email}`, label: profile.email, Icon: Mail },
  { href: profile.github, label: "GitHub", Icon: Github },
  { href: profile.linkedin, label: "LinkedIn", Icon: Linkedin },
];

export default function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="px-6 py-32"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="mb-4 font-mono text-xs uppercase tracking-[0.3em] text-cyan-neon">
            05 / Connection
          </p>
          <h2
            id="contact-title"
            className="font-display text-[clamp(2.5rem,7vw,6rem)] font-bold leading-[0.92] tracking-tightest"
          >
            HAVE AN IDEA?
            <span className="block text-electric">
              LET&apos;S BUILD SOMETHING GREAT.
            </span>
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-12 lg:grid-cols-[1fr_1.3fr]">
          <Reveal>
            <ul className="space-y-4">
              {links.map(({ href, label, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    {...(href.startsWith("http")
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className="group flex items-center gap-4 rounded-2xl border border-white/10 p-5 transition-colors hover:border-electric/60"
                  >
                    <Icon
                      className="text-electric group-hover:text-cyan-neon"
                      size={20}
                      aria-hidden
                    />
                    <span className="font-mono text-sm">{label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.1}>
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
