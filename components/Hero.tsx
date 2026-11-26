"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import SafeImage from "./SafeImage";
import { EASE } from "@/lib/motion";
import { images } from "@/lib/site";

const rise = (delay: number) => ({
  initial: { y: "110%" },
  animate: { y: "0%" },
  transition: { duration: 0.95, delay, ease: EASE },
});

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.06, 1.18]);

  return (
    <section ref={ref} className="px-4 pt-28 md:px-6 md:pt-32">
      {/* Split headline: line 1 left, line 2 right, stepping down like stairs */}
      <div className="flex flex-col md:grid md:grid-cols-[minmax(0,340px)_1fr] md:gap-x-6">
        <h1 className="contents">
          <span className="block overflow-hidden pb-[0.1em] font-display text-[clamp(3.4rem,10.6vw,11.5rem)] font-semibold leading-[0.9] tracking-[-0.055em] md:col-span-2">
            <motion.span className="block" {...rise(0.05)}>
              Brands that
            </motion.span>
          </span>
          <span className="order-2 block overflow-hidden pb-[0.1em] font-display text-[clamp(3.4rem,10.6vw,11.5rem)] font-semibold leading-[0.9] tracking-[-0.055em] text-accent md:order-none md:col-start-2 md:text-right">
            <motion.span className="block" {...rise(0.35)}>
              move people.
            </motion.span>
          </span>
        </h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="order-3 mt-5 max-w-xs text-[15px] leading-relaxed text-muted md:order-none md:col-start-1 md:row-start-2 md:mt-5"
        >
          Halcyon is an independent branding and digital studio. We design identities, websites and products for
          ambitious teams who want to be remembered.
        </motion.p>
      </div>

      {/* Photo + rotating badge overlapping its top edge */}
      <div className="relative mt-24 md:mt-28">
        <motion.div
          initial={{ y: -90, opacity: 0, rotate: -28 }}
          animate={{ y: 0, opacity: 1, rotate: -12 }}
          transition={{ duration: 1.1, delay: 0.75, ease: EASE }}
          className="absolute -top-16 left-[6%] z-10 grid h-32 w-32 place-items-center rounded-full bg-ink text-paper shadow-2xl md:-top-20 md:h-40 md:w-40"
        >
          <motion.svg
            viewBox="0 0 100 100"
            className="absolute inset-0 h-full w-full"
            animate={{ rotate: 360 }}
            transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
          >
            <defs>
              <path id="circ" d="M50,50 m-37,0 a37,37 0 1,1 74,0 a37,37 0 1,1 -74,0" />
            </defs>
            <text fontSize="9" fill="currentColor" className="font-display uppercase">
              <textPath href="#circ" textLength="228" lengthAdjust="spacing">Available for new projects ✦ 2027 ✦ </textPath>
            </text>
          </motion.svg>
          <span className="grid h-12 w-12 place-items-center rounded-full bg-accent text-xl text-white">↗</span>
        </motion.div>

        <motion.div
          initial={{ y: 4, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.6 }}
          className="relative h-[72vh] min-h-[440px] overflow-hidden rounded-xl bg-night"
        >
          <motion.div style={{ y: imgY, scale: imgScale }} className="absolute inset-0">
            <SafeImage src={images.hero} alt="The Halcyon team working together" priority sizes="100vw" />
          </motion.div>
          <div className="absolute inset-0 bg-black/25" />
          <div className="absolute bottom-6 left-6 right-6 flex flex-wrap items-end justify-between gap-6 text-paper md:bottom-8 md:left-8 md:right-8">
            <p className="max-w-[16rem] text-sm text-paper/85">Brand · Web · Product · Motion. Based in Lagos, working worldwide.</p>
            <div className="flex gap-8 md:gap-12">
              {[["120+", "Projects"], ["14", "Countries"], ["9", "Years"]].map(([n, l]) => (
                <div key={l}>
                  <div className="font-display text-3xl font-semibold tracking-tight md:text-5xl">{n}</div>
                  <div className="text-[11px] uppercase tracking-[0.12em] text-paper/70">{l}</div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
