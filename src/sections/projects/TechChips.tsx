"use client";
import { techIcon } from "@/lib/techIcons";

export default function TechChips({ items, max }: { items: string[]; max?: number }) {
  const shown = max ? items.slice(0, max) : items;
  const hidden = items.length - shown.length;

  return (
    <ul className="flex flex-wrap gap-2" aria-label="Technologies">
      {shown.map((label) => {
        const t = techIcon(label);
        return (
          <li key={label} className="glass inline-flex items-center gap-2 rounded-full py-1.5 pl-1.5 pr-3.5">
            <span
              className="grid h-7 w-7 place-items-center rounded-full [&>svg]:h-4 [&>svg]:w-4"
              style={{ background: t.plate }}
            >
              {t.node}
            </span>
            <span className="font-mono text-xs">{label}</span>
          </li>
        );
      })}
      {hidden > 0 && (
        <li className="inline-flex items-center rounded-full border border-white/20 px-3.5 py-1.5 font-mono text-xs text-soft/60">
          +{hidden} more
        </li>
      )}
    </ul>
  );
}