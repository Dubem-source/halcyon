"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import Reveal from "./Reveal";
import { EASE } from "@/lib/motion";
import { services } from "@/lib/site";

export default function Services() {
  const [open, setOpen] = useState(0);
  return (
    <section id="services" className="bg-night px-4 py-24 text-paper md:px-6 md:py-36">
      <Reveal className="mb-16 max-w-3xl">
        <p className="mb-4 text-xs uppercase tracking-[0.2em] text-accent">What we do</p>
        <h2 className="font-display text-5xl font-semibold leading-[0.95] tracking-[-0.045em] md:text-8xl">
          One studio, four ways to help
        </h2>
      </Reveal>

      <div className="border-b border-paper/15">
        {services.map((s, i) => {
          const active = open === i;
          return (
            <div key={s.title} className="border-t border-paper/15">
              <button
                onClick={() => setOpen(active ? -1 : i)}
                aria-expanded={active}
                className="group flex w-full items-center gap-6 py-7 text-left md:gap-12 md:py-10"
              >
                <span className="w-10 font-display text-sm text-paper/40">0{i + 1}</span>
                <span
                  className={`flex-1 font-display text-3xl font-semibold tracking-tight transition-all duration-500 md:text-6xl ${
                    active ? "text-accent" : "group-hover:translate-x-3"
                  }`}
                >
                  {s.title}
                </span>
                <span
                  className={`grid h-11 w-11 place-items-center rounded-full border border-paper/25 text-xl transition-transform duration-500 ${
                    active ? "rotate-45 bg-accent border-accent" : ""
                  }`}
                >
                  +
                </span>
              </button>
              <AnimatePresence initial={false}>
                {active && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.6, ease: EASE }}
                    className="overflow-hidden"
                  >
                    <div className="grid gap-6 pb-10 md:grid-cols-[auto_1fr_1fr] md:gap-12">
                      <span className="hidden w-10 md:block" />
                      <p className="max-w-md text-lg text-paper/70">{s.text}</p>
                      <ul className="flex flex-wrap content-start gap-2">
                        {s.tags.map((t) => (
                          <li key={t} className="rounded-full border border-paper/20 px-4 py-1.5 text-sm text-paper/80">
                            {t}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
}
