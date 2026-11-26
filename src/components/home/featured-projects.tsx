import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/data/projects";

export function FeaturedProjects() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-24">
      <div className="flex items-end justify-between gap-6">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-violet-400">
            02 / Selected work
          </p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
            Featured projects
          </h2>
        </div>
        <Link
          href="/projects"
          className="hidden items-center gap-2 text-sm text-zinc-400 transition-colors hover:text-white sm:flex"
        >
          View all
          <ArrowUpRight size={15} aria-hidden="true" />
        </Link>
      </div>

      <div className="mt-10 grid gap-5 lg:grid-cols-3">
        {projects.map((project, index) => (
          <article
            key={project.slug}
            className="group overflow-hidden rounded-lg border border-white/8 bg-card transition-colors hover:border-violet-400/40"
          >
            <div className="relative flex h-44 items-end border-b border-white/6 bg-zinc-950 p-5">
              <div className="absolute inset-0 opacity-40 site-grid" />
              <span className="relative font-mono text-xs text-zinc-600">
                0{index + 1} / PROJECT
              </span>
            </div>
            <div className="p-5">
              <h3 className="text-xl font-semibold text-zinc-100">
                {project.title}
              </h3>
              <p className="mt-3 min-h-20 text-sm leading-6 text-zinc-400">
                {project.description}
              </p>
              <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies">
                {project.technologies.map((technology) => (
                  <li
                    key={technology}
                    className="rounded border border-white/8 px-2 py-1 font-mono text-[11px] text-zinc-500"
                  >
                    {technology}
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex items-center justify-between border-t border-white/6 pt-4 text-xs">
                <span className="text-zinc-600">Repository / Demo: placeholder</span>
                <Link
                  href={`/projects/${project.slug}`}
                  className="inline-flex items-center gap-1.5 text-zinc-300 transition-colors group-hover:text-violet-400"
                  aria-label={`View ${project.title} details`}
                >
                  Details
                  <ArrowUpRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
