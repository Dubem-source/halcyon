"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import SafeImage from "./SafeImage";
import { EASE } from "@/lib/motion";
import { images, testimonials } from "@/lib/site";

export default function Testimonials() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % testimonials.length), 7000);
    return () => clearInterval(t);
  }, [i]);
  const t = testimonials[i];

  return (
    <section className="bg-ink px-4 py-24 text-paper md:px-6 md:py-36">
      <p className="mb-10 text-xs uppercase tracking-[0.2em] text-accent">Kind words</p>
      <div className="min-h-[22rem] md:min-h-[26rem]">
        <AnimatePresence mode="wait">
          <motion.figure
            key={i}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -24 }}
            transition={{ duration: 0.6, ease: EASE }}
          >
            <blockquote className="max-w-5xl font-display text-3xl font-medium leading-[1.12] tracking-[-0.03em] md:text-6xl">
              “{t.quote}”
            </blockquote>
            <figcaption className="mt-10 flex items-center gap-4">
              <span className="relative h-14 w-14 overflow-hidden rounded-full">
                <SafeImage src={images.avatars[i]} alt={t.name} sizes="56px" />
              </span>
              <span>
                <span className="block font-medium">{t.name}</span>
                <span className="text-sm text-paper/60">{t.role}</span>
              </span>
            </figcaption>
          </motion.figure>
        </AnimatePresence>
      </div>
      <div className="mt-10 flex gap-3">
        {testimonials.map((_, n) => (
          <button
            key={n}
            onClick={() => setI(n)}
            aria-label={`Show testimonial ${n + 1}`}
            className={`h-1 rounded-full transition-all duration-500 ${n === i ? "w-14 bg-accent" : "w-6 bg-paper/25"}`}
          />
        ))}
      </div>
    </section>
  );
}
