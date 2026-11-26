import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/layout/page-shell";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects",
  description: "Software projects and technical case studies.",
};

export default function ProjectsPage() {
  return (
    <PageShell
      eyebrow="Selected work"
      title="Projects and experiments"
      description="A collection of software projects spanning student support, machine learning, data systems, and web applications."
    >
      <div className="mt-12 grid gap-5 lg:grid-cols-3">
        {projects.map((project) => (
          <article
            key={project.slug}
            className="group overflow-hidden rounded-lg border border-white/8 bg-card transition-colors hover:border-violet-400/40"
          >
            <div className="relative flex h-44 items-end overflow-hidden border-b border-white/6 bg-zinc-950 p-5">
              <div className="absolute inset-0 site-grid opacity-40" />
              <div className="relative">
                <p className="font-mono text-xs text-zinc-600">PROJECT SCREENSHOT</p>
                <p className="mt-2 text-xs text-zinc-700">Placeholder — image pending</p>
              </div>
            </div>
            <div className="p-5">
              <h2 className="font-semibold text-zinc-100">{project.title}</h2>
              <p className="mt-3 min-h-24 text-sm leading-6 text-zinc-500">
                {project.description}
              </p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {project.technologies.map((technology) => (
                  <li
                    key={technology}
                    className="rounded border border-white/8 px-2 py-1 font-mono text-[11px] text-zinc-500"
                  >
                    {technology}
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex items-center justify-between border-t border-white/6 pt-4">
                <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-600">
                  Links pending
                </span>
                <Link
                  href={`/projects/${project.slug}`}
                  className="text-sm text-zinc-300 transition-colors group-hover:text-violet-400"
                >
                  View case study
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </PageShell>
  );
}
