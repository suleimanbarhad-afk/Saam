import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { PageShell } from "@/components/layout/page-shell";

export const metadata: Metadata = {
  title: "About",
  description: "Professional background, education, interests, and goals.",
};

export default function AboutPage() {
  return (
    <PageShell
      eyebrow="Professional profile"
      title="Building useful software and strengthening the craft."
      description="I am Suleiman Osman Dahir, a Computer Science graduate focused on developing practical digital products and building a strong foundation across modern software engineering."
    >
      <div className="mt-16 border-t border-white/6">
        <section className="grid gap-8 border-b border-white/6 py-10 md:grid-cols-[0.55fr_1.45fr]">
          <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-violet-400">
            Introduction
          </h2>
          <div className="grid items-start gap-8 sm:grid-cols-[220px_1fr]">
            <div className="overflow-hidden rounded-lg border border-white/8 bg-zinc-950/40 p-2">
              <Image
                src="/images/suleiman-profile.webp"
                alt="Suleiman Osman Dahir"
                width={698}
                height={714}
                className="h-auto w-full object-contain"
                sizes="220px"
              />
            </div>
            <div className="max-w-2xl space-y-5 text-base leading-7 text-zinc-400">
              <p>
                I approach software development as a continuous process of
                understanding problems, testing assumptions, and turning ideas
                into systems that people can use reliably.
              </p>
              <p>
                My interests span full-stack development, Python, machine learning,
                artificial intelligence, cloud computing, and data engineering.
                I am especially interested in work where thoughtful engineering
                meets clear practical value.
              </p>
            </div>
          </div>
        </section>

        <section className="grid gap-8 border-b border-white/6 py-10 md:grid-cols-[0.55fr_1.45fr]">
          <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-violet-400">
            Education
          </h2>
          <article className="rounded-lg border border-white/8 bg-card p-6">
            <p className="font-mono text-xs uppercase tracking-wider text-zinc-600">
              Degree
            </p>
            <h3 className="mt-3 text-xl font-semibold text-zinc-100">
              Bachelor&apos;s in Computer Science
            </h3>
            <p className="mt-2 text-sm text-zinc-400">
              Islamic University in Uganda
            </p>
          </article>
        </section>

        <section className="grid gap-8 border-b border-white/6 py-10 md:grid-cols-[0.55fr_1.45fr]">
          <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-violet-400">
            Interests
          </h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {[
              "Software Engineering",
              "Full-Stack Development",
              "Python Development",
              "Machine Learning",
              "Artificial Intelligence",
              "Cloud Computing",
              "Data Engineering",
            ].map((interest) => (
              <div
                key={interest}
                className="border-l border-violet-400/40 px-4 py-2 text-sm text-zinc-300"
              >
                {interest}
              </div>
            ))}
          </div>
        </section>

        <section className="grid gap-8 border-b border-white/6 py-10 md:grid-cols-[0.55fr_1.45fr]">
          <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-violet-400">
            Learning philosophy
          </h2>
          <div className="max-w-3xl space-y-5 text-base leading-7 text-zinc-400">
            <p>
              Strong software is built through fundamentals, repetition,
              documentation, and reflection. I prefer to understand why a
              system works rather than only reproducing familiar patterns.
            </p>
            <p>
              My learning process combines coursework, technical reading,
              project implementation, debugging, and revisiting previous
              decisions with new information.
            </p>
          </div>
        </section>

        <section className="grid gap-8 py-10 md:grid-cols-[0.55fr_1.45fr]">
          <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-violet-400">
            Career direction
          </h2>
          <div>
            <p className="max-w-3xl text-base leading-7 text-zinc-400">
              My immediate goal is to grow as a reliable software engineer,
              contribute to meaningful products, and deepen my understanding
              of backend systems, web applications, data pipelines, and
              AI-enabled software.
            </p>
            <Link
              href="/skills"
              className="mt-7 inline-flex items-center gap-2 text-sm font-medium text-zinc-100 transition-colors hover:text-violet-400"
            >
              Explore my skills
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </section>
      </div>
    </PageShell>
  );
}
