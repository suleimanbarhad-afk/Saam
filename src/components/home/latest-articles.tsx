import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { articles } from "@/data/articles";

export function LatestArticles() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-24">
      <div className="flex items-end justify-between gap-6">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-violet-400">
            04 / Writing
          </p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
            Latest articles
          </h2>
        </div>
        <Link
          href="/blog"
          className="hidden items-center gap-2 text-sm text-zinc-400 transition-colors hover:text-white sm:flex"
        >
          All articles
          <ArrowUpRight size={15} aria-hidden="true" />
        </Link>
      </div>

      <div className="mt-10 divide-y divide-white/6 border-y border-white/6">
        {articles.map((article) => (
          <article key={article.slug} className="group grid gap-4 py-6 md:grid-cols-[0.7fr_1.5fr_0.5fr] md:items-start">
            <div>
              <p className="text-xs font-medium text-violet-400">
                {article.category}
              </p>
              <p className="mt-2 font-mono text-xs text-zinc-600">
                {article.date} / {article.readingTime}
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-zinc-100">
                {article.title}
              </h3>
              <p className="mt-2 max-w-xl text-sm leading-6 text-zinc-500">
                {article.description}
              </p>
            </div>
            <Link
              href={`/blog/${article.slug}`}
              className="inline-flex items-center gap-1.5 justify-self-start text-sm text-zinc-500 transition-colors group-hover:text-zinc-100 md:justify-self-end"
              aria-label={`Read ${article.title}`}
            >
              Read
              <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
