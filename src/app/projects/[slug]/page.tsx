import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/layout/page-shell";
import { projects } from "@/data/projects";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  return {
    title: project?.title ?? "Project",
    description: project?.description,
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  const relatedProjects = projects.filter((item) => item.slug !== project.slug);

  return (
    <PageShell
      eyebrow="Project case study"
      title={project.title}
      description={project.description}
    >
      <div className="mt-12 border-t border-white/6">
        <div className="relative flex h-72 items-center justify-center overflow-hidden border-b border-white/6 bg-zinc-950">
          <div className="absolute inset-0 site-grid opacity-40" />
          <div className="relative text-center">
            <p className="font-mono text-xs uppercase tracking-widest text-zinc-600">
              Project screenshot
            </p>
            <p className="mt-2 text-xs text-zinc-700">Placeholder — assets pending</p>
          </div>
        </div>

        {[
          { title: "Problem statement", content: project.problem },
          { title: "Proposed solution", content: project.solution },
        ].map((section) => (
          <section
            key={section.title}
            className="grid gap-6 border-b border-white/6 py-10 md:grid-cols-[0.55fr_1.45fr]"
          >
            <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-violet-400">
              {section.title}
            </h2>
            <p className="max-w-3xl text-base leading-7 text-zinc-400">
              {section.content}
            </p>
          </section>
        ))}

        {[
          { title: "Main features", items: project.features },
          { title: "Architecture overview", items: project.architecture },
          { title: "Development challenges", items: project.challenges },
          { title: "Lessons learned", items: project.lessons },
        ].map((section) => (
          <section
            key={section.title}
            className="grid gap-6 border-b border-white/6 py-10 md:grid-cols-[0.55fr_1.45fr]"
          >
            <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-violet-400">
              {section.title}
            </h2>
            <ul className="grid gap-3 sm:grid-cols-2">
              {section.items.map((item) => (
                <li
                  key={item}
                  className="rounded-md border border-white/8 bg-card p-4 text-sm leading-6 text-zinc-400"
                >
                  {item}
                </li>
              ))}
            </ul>
          </section>
        ))}

        <section className="grid gap-6 border-b border-white/6 py-10 md:grid-cols-[0.55fr_1.45fr]">
          <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-violet-400">
            Technologies
          </h2>
          <ul className="flex flex-wrap gap-2">
            {project.technologies.map((technology) => (
              <li
                key={technology}
                className="rounded border border-white/8 px-3 py-2 font-mono text-xs text-zinc-400"
              >
                {technology}
              </li>
            ))}
          </ul>
        </section>

        <section className="grid gap-6 py-10 md:grid-cols-[0.55fr_1.45fr]">
          <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-violet-400">
            Links
          </h2>
          <div className="flex flex-wrap gap-3 text-sm">
            <span className="rounded-md border border-white/8 px-4 py-2 text-zinc-600">
              GitHub repository — placeholder
            </span>
            <span className="rounded-md border border-white/8 px-4 py-2 text-zinc-600">
              Live demonstration — placeholder
            </span>
          </div>
        </section>

        <section className="border-t border-white/6 py-10">
          <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-violet-400">
            Related projects
          </h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {relatedProjects.map((relatedProject) => (
              <Link
                key={relatedProject.slug}
                href={`/projects/${relatedProject.slug}`}
                className="rounded-md border border-white/8 bg-card p-5 transition-colors hover:border-violet-400/40"
              >
                <h3 className="font-semibold text-zinc-100">
                  {relatedProject.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-zinc-500">
                  {relatedProject.description}
                </p>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </PageShell>
  );
}
