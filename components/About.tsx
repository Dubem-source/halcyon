"use client";
import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView, useScroll, useTransform, type MotionValue } from "motion/react";
import SafeImage from "./SafeImage";
import { images, stats } from "@/lib/site";

const statement =
  "We are a small, senior team that cares about the details. We turn sharp thinking into brands, websites and products people love to use.";

function Word({ word, range, progress }: { word: string; range: [number, number]; progress: MotionValue<number> }) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  return (
    <span className="mr-[0.28em] inline-block">
      <motion.span style={{ opacity }}>{word}</motion.span>
    </span>
  );
}

function CountUp({ to, suffix }: { to: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, to, { duration: 1.8, ease: "easeOut", onUpdate: (v) => setN(Math.round(v)) });
    return () => c.stop();
  }, [inView, to]);
  return (
    <span ref={ref}>
      {n}
      {suffix}
    </span>
  );
}

export default function About() {
  const textRef = useRef<HTMLParagraphElement>(null);
  const bandRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: textRef, offset: ["start 0.85", "end 0.5"] });
  const band = useScroll({ target: bandRef, offset: ["start end", "end start"] });
  const bandY = useTransform(band.scrollYProgress, [0, 1], ["-12%", "12%"]);
  const words = statement.split(" ");

  return (
    <section id="about" className="px-4 py-24 md:px-6 md:py-36">
      <p className="mb-8 text-xs uppercase tracking-[0.2em] text-accent">About</p>
      <p
        ref={textRef}
        className="max-w-6xl font-display text-4xl font-medium leading-[1.08] tracking-[-0.035em] md:text-7xl"
      >
        {words.map((w, i) => (
          <Word key={i} word={w} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} />
        ))}
      </p>

      <div ref={bandRef} className="relative mt-20 h-[60vh] min-h-[360px] overflow-hidden rounded-xl md:mt-28">
        <motion.div style={{ y: bandY }} className="absolute -inset-y-[14%] inset-x-0">
          <SafeImage src={images.about} alt="Working session at the studio" sizes="100vw" />
        </motion.div>
      </div>

      <dl className="mt-16 grid grid-cols-2 gap-y-12 md:mt-24 md:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="border-t border-ink/15 pt-5">
            <dt className="font-display text-6xl font-semibold tracking-[-0.05em] md:text-8xl">
              <CountUp to={s.value} suffix={s.suffix} />
            </dt>
            <dd className="mt-2 text-sm text-muted">{s.label}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
