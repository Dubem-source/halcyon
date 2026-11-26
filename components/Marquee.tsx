import { clients } from "@/lib/site";

export default function Marquee() {
  const row = [...clients, ...clients];
  return (
    <section className="overflow-hidden border-y border-ink/10 py-8 md:py-10" aria-label="Selected clients">
      <div className="flex w-max animate-marquee items-center hover:[animation-play-state:paused]">
        {row.map((c, i) => (
          <span key={i} className="flex items-center font-display text-4xl font-medium tracking-tight md:text-6xl">
            <span className="px-8 md:px-12">{c}</span>
            <span className="text-accent">✦</span>
          </span>
        ))}
      </div>
    </section>
  );
}
