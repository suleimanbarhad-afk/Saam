const technologyGroups = [
  { label: "Languages", technologies: ["Python", "JavaScript", "TypeScript"] },
  { label: "Frontend", technologies: ["React", "Next.js", "HTML", "CSS"] },
  { label: "Backend", technologies: ["Django", "FastAPI", "Node.js"] },
  { label: "Databases", technologies: ["PostgreSQL", "MongoDB", "Firebase"] },
  { label: "DevOps", technologies: ["Docker", "Git", "GitHub"] },
  { label: "Cloud & AI", technologies: ["AWS", "Machine Learning", "APIs"] },
];

export function TechnologyStack() {
  return (
    <section className="border-y border-white/6 bg-zinc-950/30">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-24">
        <p className="font-mono text-xs uppercase tracking-[0.22em] text-violet-400">
          03 / Technology
        </p>
        <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
          Tools across the stack
        </h2>
        <div className="mt-10 grid border-l border-t border-white/6 sm:grid-cols-2 lg:grid-cols-3">
          {technologyGroups.map((group) => (
            <div
              key={group.label}
              className="min-h-40 border-b border-r border-white/6 p-5"
            >
              <h3 className="font-mono text-xs uppercase tracking-wider text-zinc-500">
                {group.label}
              </h3>
              <ul className="mt-5 space-y-2">
                {group.technologies.map((technology) => (
                  <li key={technology} className="text-sm text-zinc-300">
                    {technology}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
