import type { Metadata } from "next";
import { PageShell } from "@/components/layout/page-shell";
import { skillCategories } from "@/data/skills";

export const metadata: Metadata = {
  title: "Skills",
  description: "Programming languages, frameworks, databases, tools, and cloud technologies.",
};

export default function SkillsPage() {
  return (
    <PageShell
      eyebrow="Technical profile"
      title="Skills and technology"
      description="A categorized view of languages, frameworks, databases, tools, and cloud technologies I use or continue to develop."
    >
      <div className="mt-12 grid border-l border-t border-white/6 md:grid-cols-2">
        {skillCategories.map((category) => (
          <section
            key={category.name}
            className="border-b border-r border-white/6 p-5 sm:p-6"
          >
            <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-violet-400">
              {category.name}
            </h2>
            <ul className="mt-5 space-y-3">
              {category.skills.map((skill) => (
                <li
                  key={skill.name}
                  className="border-b border-white/6 pb-3 last:border-0"
                >
                  <span className="text-sm font-medium text-zinc-200">
                    {skill.name}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <p className="mt-6 max-w-2xl text-xs leading-5 text-zinc-600">
        Proficiency levels are intentionally not displayed until verified.
      </p>
    </PageShell>
  );
}
