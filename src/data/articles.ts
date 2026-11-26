export interface ArticlePreview {
  slug: string;
  title: string;
  category: string;
  date: string;
  readingTime: string;
  description: string;
}

export const articles: ArticlePreview[] = [
  {
    slug: "learning-python-from-zero-to-hero",
    title: "Learning Python from Zero to Hero",
    category: "Learning Journey",
    date: "Draft",
    readingTime: "Draft",
    description:
      "A structured roadmap for building Python fundamentals, practical projects, and consistent engineering habits.",
  },
  {
    slug: "understanding-data-pipelines-in-machine-learning",
    title: "Understanding Data Pipelines in Machine Learning",
    category: "Data Engineering",
    date: "Draft",
    readingTime: "Draft",
    description:
      "An overview of the data flow, reliability considerations, and components behind machine learning pipelines.",
  },
  {
    slug: "building-my-first-full-stack-application",
    title: "Building My First Full-Stack Application",
    category: "Web Development",
    date: "Draft",
    readingTime: "Draft",
    description:
      "A draft topic covering architecture choices, implementation decisions, and lessons for a first web application.",
  },
  {
    slug: "lessons-learned-from-building-unimind",
    title: "Lessons Learned from Building UniMind",
    category: "Software Engineering",
    date: "Draft",
    readingTime: "Draft",
    description:
      "A draft case study topic covering support workflows, privacy, integration boundaries, and engineering reflection.",
  },
  {
    slug: "introduction-to-cloud-computing-with-aws",
    title: "Introduction to Cloud Computing with AWS",
    category: "Cloud Computing",
    date: "Draft",
    readingTime: "Draft",
    description:
      "An introductory draft explaining core cloud concepts and the AWS services commonly used to build web applications.",
  },
];
