import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function CallToAction() {
  return (
    <section className="border-t border-white/6">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 px-5 py-20 sm:px-8 md:flex-row md:items-end md:py-24">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-violet-400">
            Let&apos;s build
          </p>
          <h2 className="mt-4 max-w-2xl text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
            Open to thoughtful projects, collaboration, and engineering
            opportunities.
          </h2>
        </div>
        <Link
          href="/contact"
          className="inline-flex h-12 shrink-0 items-center gap-2 rounded-md bg-violet-500 px-5 text-sm font-medium text-white transition-colors hover:bg-violet-400"
        >
          Start a conversation
          <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
