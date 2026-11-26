"use client";

import Link from "next/link";
import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import { articles } from "@/data/articles";

export function BlogExplorer() {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");

  const categories = ["All", ...Array.from(new Set(articles.map((article) => article.category)))];
  const filteredArticles = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return articles.filter((article) => {
      const matchesCategory = category === "All" || article.category === category;
      const matchesQuery =
        normalizedQuery.length === 0 ||
        `${article.title} ${article.description} ${article.category}`
          .toLowerCase()
          .includes(normalizedQuery);
      return matchesCategory && matchesQuery;
    });
  }, [category, query]);

  return (
    <div className="mt-12">
      <div className="flex flex-col gap-4 border-y border-white/6 py-5 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-2" aria-label="Filter articles by category">
          {categories.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setCategory(item)}
              aria-pressed={category === item}
              className={`rounded-md border px-3 py-2 text-xs transition-colors ${
                category === item
                  ? "border-violet-400/50 bg-violet-400/10 text-violet-300"
                  : "border-white/8 text-zinc-500 hover:border-zinc-600 hover:text-zinc-200"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
        <label className="relative block md:w-72">
          <span className="sr-only">Search articles</span>
          <Search
            size={15}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-zinc-600"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search articles"
            className="h-10 w-full rounded-md border border-white/8 bg-card pl-9 pr-3 text-sm text-zinc-200 outline-none placeholder:text-zinc-600 focus:border-violet-400/50"
          />
        </label>
      </div>

      <div className="divide-y divide-white/6">
        {filteredArticles.map((article) => (
          <article key={article.slug} className="grid gap-4 py-7 md:grid-cols-[0.55fr_1.45fr]">
            <div>
              <p className="text-xs font-medium text-violet-400">{article.category}</p>
              <p className="mt-2 font-mono text-[11px] text-zinc-600">
                {article.date} / {article.readingTime}
              </p>
            </div>
            <div>
              <Link
                href={`/blog/${article.slug}`}
                className="text-lg font-semibold text-zinc-100 transition-colors hover:text-violet-400"
              >
                {article.title}
              </Link>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-zinc-500">
                {article.description}
              </p>
            </div>
          </article>
        ))}
        {filteredArticles.length === 0 && (
          <p className="py-10 text-sm text-zinc-500">No draft articles match this search.</p>
        )}
      </div>
    </div>
  );
}
