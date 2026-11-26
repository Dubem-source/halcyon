import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Reveal from "@/components/Reveal";
import SafeImage from "@/components/SafeImage";
import { projects } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  return { title: p?.title ?? "Project", description: p?.summary };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const i = projects.findIndex((x) => x.slug === slug);
  if (i === -1) notFound();
  const p = projects[i];
  const next = projects[(i + 1) % projects.length];

  return (
    <article className="px-4 pb-24 pt-36 md:px-6 md:pt-44">
      <Reveal>
        <Link href="/#work" className="text-sm text-muted transition-colors hover:text-accent">
          ← All work
        </Link>
        <h1 className="mt-6 font-display text-6xl font-semibold leading-[0.92] tracking-[-0.055em] md:text-[10rem]">
          {p.title}
        </h1>
      </Reveal>

      <Reveal delay={0.1} className="mt-14 grid gap-8 border-t border-ink/15 pt-8 text-sm md:grid-cols-4">
        <div><p className="mb-2 text-muted">Client</p><p>{p.client}</p></div>
        <div><p className="mb-2 text-muted">Year</p><p>{p.year}</p></div>
        <div className="md:col-span-2"><p className="mb-2 text-muted">Services</p><p>{p.services.join(" · ")}</p></div>
      </Reveal>

      <Reveal delay={0.15} className="relative mt-12 aspect-[16/9] overflow-hidden rounded-xl">
        <SafeImage src={p.image} alt={p.title} priority sizes="100vw" />
      </Reveal>

      <Reveal className="mt-16 grid gap-10 md:grid-cols-[1fr_2fr]">
        <p className="text-xs uppercase tracking-[0.2em] text-accent">The story</p>
        <p className="max-w-2xl font-display text-2xl leading-snug tracking-tight md:text-4xl">{p.summary}</p>
      </Reveal>

      <Link
        href={`/work/${next.slug}`}
        className="group mt-28 flex items-end justify-between gap-6 border-t border-ink/15 pt-10"
      >
        <span>
          <span className="mb-3 block text-sm text-muted">Next project</span>
          <span className="font-display text-5xl font-semibold tracking-[-0.05em] transition-transform duration-500 group-hover:translate-x-3 md:text-8xl">
            {next.title}
          </span>
        </span>
        <span className="grid h-16 w-16 place-items-center rounded-full bg-ink text-2xl text-paper transition-colors group-hover:bg-accent">
          →
        </span>
      </Link>
    </article>
  );
}
