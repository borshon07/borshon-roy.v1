import Image from "next/image";
import Reveal from "@/components/common/Reveal";
import SectionHeading from "@/components/common/SectionHeading";
import { profile } from "@/data/profile";

const principles = [
  { k: "Build useful things", v: "I care about solving real-world problems through code, not just shipping pages." },
  { k: "Keep learning", v: "I enjoy picking up new technologies and steadily improving my development skills." },
  { k: "Create good experiences", v: "Digital products should feel clear, fast, and a little bit memorable." },
];

const record = [
  ["Name", profile.name],
  ["Role", profile.title],
  ["Base", profile.location],
  ["Education", "Diploma in Computer Science & Technology"],
  ["Institute", "Dinajpur Government Polytechnic Institute"],
  ["Status", "Currently studying, expected graduation 2030"],
];

function Portrait() {
  return (
    <div className="relative mx-auto w-full max-w-xs sm:max-w-sm lg:max-w-none">
      <div className="glass relative aspect-[4/5] overflow-hidden rounded-3xl p-2">
        <div className="relative h-full w-full overflow-hidden rounded-2xl bg-graphite">
          {profile.photo ? (
            <Image
              src={profile.photo}
              alt={`Portrait of ${profile.name}`}
              fill
              priority
              sizes="(min-width: 1024px) 380px, 80vw"
              className="object-cover"
            />
          ) : (
            <div className="grid h-full w-full place-items-center bg-[radial-gradient(circle_at_30%_20%,rgb(var(--c-electric)/0.3),transparent_60%)]">
              <span aria-hidden className="font-display text-8xl font-bold text-outline">BR</span>
            </div>
          )}
        </div>
      </div>

      {/* corner brackets */}
      <span aria-hidden className="absolute -left-2 -top-2 h-6 w-6 border-l-2 border-t-2 border-electric" />
      <span aria-hidden className="absolute -right-2 -top-2 h-6 w-6 border-r-2 border-t-2 border-electric" />
      <span aria-hidden className="absolute -bottom-2 -left-2 h-6 w-6 border-b-2 border-l-2 border-electric" />
      <span aria-hidden className="absolute -bottom-2 -right-2 h-6 w-6 border-b-2 border-r-2 border-electric" />

      <p className="glass absolute -bottom-4 left-6 rounded-full px-4 py-2 font-mono text-[11px] uppercase tracking-widest">
        {profile.location}
      </p>
    </div>
  );
}

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="px-6 pb-32 pt-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading id="about-title" index="01" eyebrow="About" title="ABOUT ME." />

        <div className="grid gap-14 lg:grid-cols-[minmax(0,380px)_1fr] lg:gap-16">
          <Reveal className="lg:sticky lg:top-28 lg:self-start">
            <Portrait />
          </Reveal>

          <div>
            <Reveal>
              <p className="font-display text-2xl leading-snug sm:text-3xl">{profile.intro}</p>
            </Reveal>

            <ul className="mt-12 space-y-6">
              {principles.map((p, i) => (
                <Reveal key={p.k} delay={i * 0.1}>
                  <li className="flex gap-5 border-t border-white/10 pt-6">
                    <span className="font-mono text-xs text-signal">0{i + 1}</span>
                    <div>
                      <h3 className="font-display text-lg font-semibold">{p.k}</h3>
                      <p className="mt-1 text-soft/70">{p.v}</p>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ul>

            <Reveal delay={0.15} className="mt-12">
              <div className="glass rounded-2xl p-6">
                <p className="mb-5 font-mono text-xs uppercase tracking-[0.3em] text-cyan-neon">Profile</p>
                <dl className="divide-y divide-white/10">
                  {record.map(([k, v]) => (
                    <div key={k} className="flex flex-col gap-1 py-3 sm:flex-row sm:gap-6">
                      <dt className="w-28 shrink-0 font-mono text-xs uppercase tracking-widest text-soft/60">{k}</dt>
                      <dd className="text-sm">{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}