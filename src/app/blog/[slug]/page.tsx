import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/layout/page-shell";
import { articles } from "@/data/articles";
import { compileBlogArticle } from "@/lib/blog";

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);
  return {
    title: article?.title ?? "Article",
    description: article?.description,
    alternates: article
      ? { canonical: `/blog/${article.slug}` }
      : undefined,
    openGraph: article
      ? {
          title: `${article.title} | Suleiman`,
          description: article.description,
          type: "article",
          url: `/blog/${article.slug}`,
        }
      : undefined,
    twitter: article
      ? {
          card: "summary",
          title: `${article.title} | Suleiman`,
          description: article.description,
        }
      : undefined,
  };
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);

  if (!article) {
    notFound();
  }

  let content: React.ReactNode = null;
  try {
    const compiled = await compileBlogArticle(slug);
    content = compiled.content;
  } catch {
    content = (
      <p className="text-zinc-400">
        This draft outline is available, but verified MDX content has not been
        supplied yet.
      </p>
    );
  }

  return (
    <PageShell
      eyebrow={article.category}
      title={article.title}
      description="This is a draft article topic. The full verified article will be published in the blog phase."
    >
      <article className="mt-12 grid gap-10 border-t border-white/6 pt-10 lg:grid-cols-[0.55fr_1.45fr]">
        <aside>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-violet-400">
            Draft outline
          </p>
          <nav className="mt-5 space-y-2" aria-label="Table of contents">
            {[
              "Introduction",
              "Core concepts",
              "Practical considerations",
              "Next steps",
            ].map((item, index) => (
              <a
                key={item}
                href={`#section-${index + 1}`}
                className="block text-sm text-zinc-500 transition-colors hover:text-zinc-200"
              >
                {String(index + 1).padStart(2, "0")} / {item}
              </a>
            ))}
          </nav>
        </aside>
        <div className="max-w-3xl">
          <div className="border-b border-white/6 pb-8 [&>*:first-child]:mt-0">
            {content}
          </div>
          <div className="mt-8">
            <p className="font-mono text-xs uppercase tracking-wider text-zinc-600">
              Related articles
            </p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {articles
                .filter((item) => item.slug !== article.slug)
                .slice(0, 2)
                .map((relatedArticle) => (
                  <Link
                    key={relatedArticle.slug}
                    href={`/blog/${relatedArticle.slug}`}
                    className="rounded-md border border-white/8 bg-card p-4 text-sm text-zinc-300 transition-colors hover:border-violet-400/40"
                  >
                    {relatedArticle.title}
                  </Link>
                ))}
            </div>
          </div>
        </div>
      </article>
    </PageShell>
  );
}
