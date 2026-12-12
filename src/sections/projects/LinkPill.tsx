import { ArrowUpRight, Github } from "lucide-react";

export default function LinkPill({
  href, children, icon,
}: { href: string; children: React.ReactNode; icon?: "git" }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 font-mono text-xs uppercase tracking-widest transition-colors hover:border-cyan-neon hover:text-cyan-neon"
    >
      {icon === "git" ? <Github size={14} aria-hidden /> : <ArrowUpRight size={14} aria-hidden />}
      {children}
    </a>
  );
}