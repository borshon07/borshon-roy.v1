"use client";
import { motion } from "framer-motion";

export default function SectionHeading({
  index, eyebrow, title, id,
}: { index: string; eyebrow: string; title: string; id: string }) {
  const words = title.split(" ");
  return (
    <div className="mb-14">
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="mb-4 font-mono text-xs uppercase tracking-[0.3em] text-cyan-neon"
      >
        {index} / {eyebrow}
      </motion.p>
      <h2
        id={id}
        className="flex flex-wrap gap-x-[0.25em] font-display text-4xl font-bold leading-[0.95] tracking-tightest sm:text-6xl"
      >
        {words.map((w, i) => (
          <motion.span
            key={i}
            initial={{ opacity: 0, filter: "blur(12px)", y: 20 }}
            whileInView={{ opacity: 1, filter: "blur(0px)", y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
          >
            {w}
          </motion.span>
        ))}
      </h2>
    </div>
  );
}