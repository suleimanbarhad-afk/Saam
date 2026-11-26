export interface Skill {
  name: string;
}

export interface SkillCategory {
  name: string;
  skills: Skill[];
}

export const skillCategories: SkillCategory[] = [
  {
    name: "Programming",
    skills: [
      { name: "Python" },
      { name: "JavaScript" },
      { name: "TypeScript" },
    ],
  },
  {
    name: "Frontend",
    skills: [
      { name: "React" },
      { name: "Next.js" },
      { name: "HTML" },
      { name: "CSS" },
      { name: "Tailwind CSS" },
    ],
  },
  {
    name: "Backend",
    skills: [
      { name: "Django" },
      { name: "FastAPI" },
      { name: "Node.js" },
    ],
  },
  {
    name: "Databases",
    skills: [
      { name: "PostgreSQL" },
      { name: "MongoDB" },
      { name: "Firebase" },
    ],
  },
  {
    name: "Development tools",
    skills: [
      { name: "Git" },
      { name: "GitHub" },
      { name: "Docker" },
      { name: "VS Code" },
    ],
  },
  {
    name: "Cloud",
    skills: [
      { name: "AWS" },
    ],
  },
];
