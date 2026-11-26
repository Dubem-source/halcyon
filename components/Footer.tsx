"use client";
import Link from "next/link";
import { motion } from "motion/react";
import Reveal from "./Reveal";
import { EASE } from "@/lib/motion";
import { site } from "@/lib/site";

export default function Footer() {
  return (
    <footer id="contact" className="overflow-hidden bg-night text-paper">
      <div className="px-4 pb-10 pt-24 md:px-6 md:pt-36">
        <Reveal>
          <p className="mb-6 text-xs uppercase tracking-[0.2em] text-accent">Let’s talk</p>
          <h2 className="font-display text-6xl font-semibold leading-[0.92] tracking-[-0.05em] md:text-[9.5rem]">
            Have a project <br className="hidden md:block" />
            in mind?
          </h2>
        </Reveal>

        <Reveal delay={0.1} className="mt-12 flex flex-wrap items-center gap-6">
          <a
            href={`mailto:${site.email}`}
            className="group relative inline-block font-display text-2xl tracking-tight md:text-4xl"
          >
            {site.email}
            <span className="absolute -bottom-1 left-0 h-px w-full origin-left bg-accent transition-transform duration-500 group-hover:scale-x-0" />
          </a>
          <Link
            href={`mailto:${site.email}`}
            className="rounded-full bg-accent px-7 py-3.5 text-sm font-medium text-white transition-transform hover:scale-105"
          >
            Start a project ↗
          </Link>
        </Reveal>

        <div className="mt-24 grid gap-10 border-t border-paper/15 pt-10 text-sm md:grid-cols-4">
          <div>
            <p className="mb-3 text-paper/50">Studio</p>
            <p>{site.city}</p>
          </div>
          <div>
            <p className="mb-3 text-paper/50">Say hello</p>
            <p>{site.email}</p>
          </div>
          <div className="md:col-span-2">
            <p className="mb-3 text-paper/50">Follow</p>
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {site.socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} className="transition-colors hover:text-accent">
                    {s.label} ↗
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Giant wordmark */}
      <motion.div
        initial={{ y: "35%", opacity: 0 }}
        whileInView={{ y: "0%", opacity: 1 }}
        viewport={{ once: true, margin: "-10%" }}
        transition={{ duration: 1.2, ease: EASE }}
        aria-hidden
        className="select-none whitespace-nowrap text-center font-display text-[24vw] font-bold leading-[0.78] tracking-[-0.07em] text-paper"
      >
        {site.name}
        <span className="text-accent">.</span>
      </motion.div>
      <p className="px-4 py-6 text-xs text-paper/40 md:px-6">© {new Date().getFullYear()} {site.full}. All rights reserved.</p>
    </footer>
  );
}
