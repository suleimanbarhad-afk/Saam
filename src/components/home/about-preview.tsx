import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function AboutPreview() {
  return (
    <section className="border-y border-white/6">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 sm:px-8 md:grid-cols-[0.65fr_1.35fr] md:py-24">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-violet-400">
            01 / About
          </p>
        </div>
        <div>
          <h2 className="max-w-2xl text-3xl font-semibold leading-tight tracking-tight text-zinc-100 sm:text-4xl">
            Building with curiosity, discipline, and an engineer&apos;s attention
            to detail.
          </h2>
          <p className="mt-6 max-w-2xl leading-7 text-zinc-400">
            I&apos;m Suleiman Osman Dahir, a Computer Science graduate from the
            Islamic University in Uganda. I&apos;m interested in software
            engineering, full-stack development, Python, machine learning,
            artificial intelligence, cloud computing, and data engineering.
          </p>
          <Link
            href="/about"
            className="mt-7 inline-flex items-center gap-2 text-sm font-medium text-zinc-100 transition-colors hover:text-violet-400"
          >
            More about my journey
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
