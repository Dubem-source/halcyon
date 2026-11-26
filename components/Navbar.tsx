"use client";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { EASE } from "@/lib/motion";
import { site } from "@/lib/site";

const links = [
  { label: "Work", href: "/#work" },
  { label: "Services", href: "/#services" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 40);
    setHidden(y > prev && y > 200 && !open);
  });

  return (
    <>
      <motion.header
        animate={{ y: hidden ? "-110%" : "0%" }}
        transition={{ duration: 0.4, ease: EASE }}
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
          scrolled && !open ? "bg-paper/80 backdrop-blur-md" : ""
        }`}
      >
        <nav className="mx-auto grid max-w-[1600px] grid-cols-[1fr_auto] items-center px-6 py-5 md:grid-cols-[1fr_auto_1fr] md:px-8">
          <Link href="/" className="font-display text-xl font-bold tracking-tight">
            {site.name}
            <span className="text-accent">.</span>
          </Link>

          <ul className="hidden items-center gap-1 rounded-full border border-ink/10 bg-paper/70 p-1 text-sm backdrop-blur md:flex">
            {links.map((l) => (
              <li key={l.label}>
                <Link
                  href={l.href}
                  className="block rounded-full px-5 py-2 transition-colors hover:bg-ink hover:text-paper"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center justify-end gap-3">
            <Link
              href="/#contact"
              className="hidden rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-paper transition-transform hover:scale-105 md:block"
            >
              Start a project
            </Link>
            <button
              onClick={() => setOpen((v) => !v)}
              aria-label="Toggle menu"
              className="relative z-50 grid h-10 w-10 place-items-center rounded-full border border-ink/15 md:hidden"
            >
              <span className={`absolute h-px w-4 bg-current transition-transform ${open ? "rotate-45" : "-translate-y-1"}`} />
              <span className={`absolute h-px w-4 bg-current transition-transform ${open ? "-rotate-45" : "translate-y-1"}`} />
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ clipPath: "circle(0% at 90% 4%)" }}
            animate={{ clipPath: "circle(150% at 90% 4%)" }}
            exit={{ clipPath: "circle(0% at 90% 4%)" }}
            transition={{ duration: 0.7, ease: EASE }}
            className="fixed inset-0 z-40 flex flex-col justify-center bg-night px-8 text-paper md:hidden"
          >
            {links.map((l, i) => (
              <motion.div
                key={l.label}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0, transition: { delay: 0.25 + i * 0.07, duration: 0.6, ease: EASE } }}
              >
                <Link
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block py-2 font-display text-6xl font-semibold tracking-tight"
                >
                  {l.label}
                </Link>
              </motion.div>
            ))}
            <p className="mt-10 text-sm text-paper/60">{site.email}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
