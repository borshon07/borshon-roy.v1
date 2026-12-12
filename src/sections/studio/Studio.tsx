import Reveal from "@/components/common/Reveal";
import SectionHeading from "@/components/common/SectionHeading";
import LinkPill from "@/sections/projects/LinkPill";
import TechChips from "@/sections/projects/TechChips";
import { beyond, workSteps } from "@/data/studio";

export default function Studio() {
  return (
    <section id="studio" aria-labelledby="studio-title" className="px-6 pb-32 pt-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading id="studio-title" index="04" eyebrow="Studio" title="THE STUDIO." />

        <h3 className="mb-8 font-mono text-xs uppercase tracking-[0.3em] text-signal">How I work</h3>
        <ol className="space-y-5">
          {workSteps.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.05}>
              <li className="glass grid gap-4 rounded-2xl p-6 sm:grid-cols-[5rem_1fr] sm:p-8">
                <span className="font-display text-5xl font-bold text-outline" aria-hidden>{s.n}</span>
                <div>
                  <h4 className="font-display text-2xl font-semibold">{s.title}</h4>
                  <p className="mt-2 max-w-2xl text-soft/70">{s.text}</p>
                  {s.tools.length > 0 && (
                    <div className="mt-5">
                      <TechChips items={s.tools} />
                    </div>
                  )}
                </div>
              </li>
            </Reveal>
          ))}
        </ol>

        <h3 className="mb-8 mt-24 font-mono text-xs uppercase tracking-[0.3em] text-signal">Beyond the code</h3>
        <div className="grid gap-5 md:grid-cols-3">
          {beyond.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.08}>
              <div className="glass h-full rounded-2xl p-6">
                <h4 className="font-display text-xl font-semibold">{c.title}</h4>
                <p className="mt-2 text-sm leading-relaxed text-soft/70">{c.text}</p>
                {c.tools && (
                  <div className="mt-5">
                    <TechChips items={c.tools} />
                  </div>
                )}
                {c.links && (
                  <div className="mt-5 flex flex-wrap gap-2">
                    {c.links.map((l) => (
                      <LinkPill key={l.label} href={l.href}>{l.label}</LinkPill>
                    ))}
                  </div>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}