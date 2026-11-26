import Link from "next/link";
import Reveal from "./Reveal";
import SafeImage from "./SafeImage";
import { projects } from "@/lib/site";

const spans = ["md:col-span-7", "md:col-span-5", "md:col-span-5", "md:col-span-7", "md:col-span-7", "md:col-span-5"];

export default function Work() {
  return (
    <section id="work" className="px-4 py-24 md:px-6 md:py-36">
      <div className="mb-14 flex items-end justify-between gap-6">
        <Reveal>
          <p className="mb-4 text-xs uppercase tracking-[0.2em] text-accent">Selected work</p>
          <h2 className="font-display text-5xl font-semibold leading-[0.95] tracking-[-0.045em] md:text-8xl">
            Recent projects
          </h2>
        </Reveal>
        <span className="hidden font-display text-6xl text-ink/15 md:block">({String(projects.length).padStart(2, "0")})</span>
      </div>

      <div className="grid gap-x-6 gap-y-14 md:grid-cols-12">
        {projects.map((p, i) => (
          <Reveal key={p.slug} className={spans[i]} delay={(i % 2) * 0.1}>
            <Link href={`/work/${p.slug}`} className="group block">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                <div className="absolute inset-0 transition-transform duration-[900ms] ease-out group-hover:scale-[1.06]">
                  <SafeImage src={p.image} alt={p.title} sizes="(min-width: 768px) 60vw, 100vw" />
                </div>
                <div className="absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/25" />
                <span className="absolute bottom-5 right-5 grid h-20 w-20 scale-50 place-items-center rounded-full bg-accent text-sm font-medium text-white opacity-0 transition-all duration-500 group-hover:scale-100 group-hover:opacity-100">
                  View ↗
                </span>
              </div>
              <div className="mt-5 flex items-start justify-between gap-4">
                <h3 className="font-display text-2xl font-semibold tracking-tight md:text-3xl">{p.title}</h3>
                <div className="text-right text-sm text-muted">
                  <div>{p.category}</div>
                  <div>{p.year}</div>
                </div>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
