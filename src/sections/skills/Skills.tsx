"use client";
import { useEffect, useState } from "react";
import Reveal from "@/components/common/Reveal";
import SectionHeading from "@/components/common/SectionHeading";
import GlassIcons from "@/components/reactbits/GlassIcons";
import { useTheme } from "@/components/layout/ThemeProvider";
import { useLowPower } from "@/hooks/useLowPower";
import { skillGroups } from "@/data/skills";
import { techIcon } from "@/lib/techIcons";
import type { SkillGroup } from "@/types";
import { cn } from "@/lib/utils";

function useDesktop() {
  const [desktop, setDesktop] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const apply = () => setDesktop(mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);
  return desktop;
}

function StaticTile({ label }: { label: string }) {
  const t = techIcon(label);
  return (
    <li className="flex flex-col items-center gap-2 text-center">
      <span
        className="grid h-14 w-14 place-items-center rounded-2xl shadow-md [&>svg]:h-7 [&>svg]:w-7"
        style={{ background: t.plate }}
      >
        {t.node}
      </span>
      <span className="flex min-h-[2rem] items-center justify-center font-mono text-[11px] leading-tight text-soft/70">
        {label}
      </span>
    </li>
  );
}

function Panel({
  group,
  index,
  wide,
}: {
  group: SkillGroup;
  index: number;
  wide: boolean;
}) {
  const { theme } = useTheme();
  const desktop = useDesktop();
  const low = useLowPower();
  const exploring = group.id === "exploring";
  const count = String(group.items.length).padStart(2, "0");

  return (
    <div
      className={cn(
        "glass h-full rounded-2xl p-6 sm:p-8",
        exploring && "border-dashed",
      )}
    >
      <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-signal">
            SYS-0{index + 1}
          </p>
          <h3 className="mt-2 font-display text-2xl font-bold tracking-tight sm:text-3xl">
            {group.label}
          </h3>
          <p className="mt-1 text-sm text-soft/60">{group.blurb}</p>
        </div>
        <p className="shrink-0 rounded-full border border-white/15 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-soft/60">
          {exploring ? "In progress" : `${count} modules`}
        </p>
      </div>

      <div className="mt-8">
        {low === false ? (
          <div className="flex justify-center pb-2">
            <GlassIcons
              theme={theme}
              size={desktop ? 60 : 52}
              gap={desktop ? 40 : 22}
              columns={
                desktop ? (wide ? Math.min(group.items.length, 8) : 3) : 3
              }
              labels="always"
              items={group.items.map((label) => {
                const t = techIcon(label);
                return { id: label, label, color: t.plate, icon: t.node };
              })}
            />
          </div>
        ) : (
          <ul className="grid grid-cols-3 gap-x-3 gap-y-6 sm:grid-cols-4">
            {group.items.map((label) => (
              <StaticTile key={label} label={label} />
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      className="px-6 pb-24 pt-32"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          id="skills-title"
          index="02"
          eyebrow="Ship Systems"
          title="TECH ARSENAL."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {skillGroups.map((g, i) => {
            const wide = g.id === "frontend" || g.id === "exploring";
            return (
              <Reveal
                key={g.id}
                delay={i * 0.08}
                className={cn(wide && "md:col-span-2")}
              >
                <Panel group={g} index={i} wide={wide} />
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
