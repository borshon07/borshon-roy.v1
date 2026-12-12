"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import FolderIcon from "./FolderIcon";
import { folders } from "./folders";

/** Phone-only menu. The panel is portaled to <body> so the glass menu bar cannot trap its fixed position. */
export default function MobileMenu() {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        className="relative z-[62] inline-flex h-9 items-center gap-1.5 rounded-full border border-white/20 px-3 font-mono text-[11px] uppercase tracking-widest transition-colors hover:bg-white/10"
      >
        {open ? <X size={16} aria-hidden /> : <Menu size={16} aria-hidden />}
        {open ? "Close" : "Menu"}
      </button>

      {mounted &&
        createPortal(
          <AnimatePresence>
            {open && (
              <>
                <motion.button
                  type="button"
                  aria-label="Close menu"
                  className="fixed inset-0 z-[60] bg-void/50"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setOpen(false)}
                />
                <motion.nav
                  id="mobile-menu"
                  aria-label="Sections"
                  className="fixed inset-x-3 top-14 z-[61] rounded-2xl border border-white/15 bg-void/95 p-2 shadow-2xl"
                  initial={{ opacity: 0, y: -10, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.98 }}
                  transition={{ duration: 0.2 }}
                >
                  <ul>
                    {folders.map((f) => (
                      <li key={f.id}>
                        <Link
                          href={`/${f.id}`}
                          onClick={() => setOpen(false)}
                          className="flex items-center gap-4 rounded-xl px-3 py-3 transition-colors hover:bg-white/10"
                        >
                          <FolderIcon className="h-8 w-10" />
                          <span className="font-display text-lg font-semibold">
                            {f.label}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </motion.nav>
              </>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </div>
  );
}
