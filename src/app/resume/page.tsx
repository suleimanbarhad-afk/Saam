import type { Metadata } from "next";
import { PageShell } from "@/components/layout/page-shell";
import { projects } from "@/data/projects";
import { skillCategories } from "@/data/skills";

export const metadata: Metadata = {
  title: "Resume",
  description: "Education, technical projects, and professional profile.",
};

export default function ResumePage() {
  return (
    <PageShell
      eyebrow="Curriculum vitae"
      title="Resume"
      description="Education, technical projects, skills, and contact profile."
    >
      <div className="mt-12 border-t border-white/6">
        <section className="grid gap-6 border-b border-white/6 py-10 md:grid-cols-[0.55fr_1.45fr]">
          <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-violet-400">
            Education
          </h2>
          <article>
            <h3 className="text-lg font-semibold text-zinc-100">
              Bachelor&apos;s degree in Computer Science
            </h3>
            <p className="mt-2 text-sm text-zinc-400">
              Islamic University in Uganda
            </p>
          </article>
        </section>

        <section className="grid gap-6 border-b border-white/6 py-10 md:grid-cols-[0.55fr_1.45fr]">
          <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-violet-400">
            Technical projects
          </h2>
          <div className="grid gap-3">
            {projects.map((project) => (
              <article
                key={project.slug}
                className="border-l border-violet-400/40 pl-4"
              >
                <h3 className="text-base font-semibold text-zinc-100">
                  {project.title}
                </h3>
                <p className="mt-1 text-sm leading-6 text-zinc-500">
                  {project.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="grid gap-6 border-b border-white/6 py-10 md:grid-cols-[0.55fr_1.45fr]">
          <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-violet-400">
            Technical skills
          </h2>
          <div className="grid gap-5 sm:grid-cols-2">
            {skillCategories.map((category) => (
              <div key={category.name}>
                <h3 className="font-mono text-[11px] uppercase tracking-wider text-zinc-600">
                  {category.name}
                </h3>
                <p className="mt-2 text-sm leading-6 text-zinc-400">
                  {category.skills.map((skill) => skill.name).join(", ")}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="grid gap-6 border-b border-white/6 py-10 md:grid-cols-[0.55fr_1.45fr]">
          <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-violet-400">
            Experience
          </h2>
          <p className="text-sm text-zinc-500">
            Verified relevant work experience has not been supplied.
          </p>
        </section>

        <section className="grid gap-6 border-b border-white/6 py-10 md:grid-cols-[0.55fr_1.45fr]">
          <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-violet-400">
            Certifications
          </h2>
          <p className="text-sm text-zinc-500">
            No verified certifications have been supplied.
          </p>
        </section>

        <section className="grid gap-6 py-10 md:grid-cols-[0.55fr_1.45fr]">
          <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-violet-400">
            Download
          </h2>
          <div>
            <button
              type="button"
              disabled
              className="inline-flex h-11 cursor-not-allowed items-center rounded-md border border-white/8 px-4 text-sm text-zinc-600"
              aria-describedby="resume-pdf-status"
            >
              Download PDF
            </button>
            <p id="resume-pdf-status" className="mt-3 text-xs text-zinc-600">
              A verified CV PDF has not been supplied.
            </p>
          </div>
        </section>
      </div>
    </PageShell>
  );
}
