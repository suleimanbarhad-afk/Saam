export interface Project {
  slug: string;
  title: string;
  description: string;
  technologies: string[];
  githubUrl: string;
  liveUrl: string;
  status: "draft" | "in-progress" | "completed";
  problem: string;
  solution: string;
  features: string[];
  architecture: string[];
  challenges: string[];
  lessons: string[];
}

export const projects: Project[] = [
  {
    slug: "unimind",
    title: "UniMind",
    description:
      "A student support chatbot with anonymous referral workflows for accessible, privacy-conscious support.",
    technologies: ["Django", "Python", "APIs", "AI integration"],
    githubUrl: "#",
    liveUrl: "#",
    status: "in-progress",
    problem:
      "Students may need support resources that are easy to discover while preserving their privacy.",
    solution:
      "UniMind explores a Django-based student support chatbot that combines automated conversation, API integration, and anonymous referral workflows.",
    features: [
      "Student support chatbot interface",
      "Anonymous referral workflow",
      "Django and Python application structure",
      "API and AI integration points",
    ],
    architecture: [
      "Django application",
      "Python-based conversational and referral logic",
      "External API and AI integration boundary",
    ],
    challenges: [
      "Designing a useful support flow without exposing unnecessary student information",
      "Integrating AI responses with predictable application behavior",
    ],
    lessons: [
      "Privacy needs to be designed into the workflow rather than added afterward",
      "External AI integrations benefit from clear boundaries and validation",
    ],
  },
  {
    slug: "stocksense-ai",
    title: "StockSense AI",
    description:
      "A machine learning project exploring stock market data pipelines, analysis, and prediction workflows.",
    technologies: ["Python", "FastAPI", "PostgreSQL", "Machine Learning"],
    githubUrl: "#",
    liveUrl: "#",
    status: "in-progress",
    problem:
      "Raw market data can be difficult to interpret consistently without organized pipelines and analytical workflows.",
    solution:
      "StockSense AI explores a Python and FastAPI project for preparing market data, supporting analysis, and experimenting with machine learning models.",
    features: [
      "Python data preparation workflows",
      "FastAPI service boundary",
      "PostgreSQL-backed data storage",
      "Machine learning analysis experiments",
    ],
    architecture: [
      "FastAPI application",
      "Python data and model components",
      "PostgreSQL data store",
      "External or configurable market data source",
    ],
    challenges: [
      "Structuring data consistently across collection and analysis stages",
      "Separating pipeline logic from API and model concerns",
    ],
    lessons: [
      "Reliable data preparation is a foundation for meaningful analysis",
      "Data provenance and reproducibility are important engineering concerns",
    ],
  },
  {
    slug: "hostel-management-system",
    title: "Hostel Management System",
    description:
      "A room request and complaint platform with administrative approval and Firebase authentication.",
    technologies: ["Firebase", "Firestore", "JavaScript", "Web"],
    githubUrl: "#",
    liveUrl: "#",
    status: "in-progress",
    problem:
      "Hostel room requests and complaints require a clear workflow between students and administrators.",
    solution:
      "The Hostel Management System explores a web platform with room requests, complaint reporting, administrative approval, Firebase authentication, and Firestore data.",
    features: [
      "Room request submission",
      "Complaint reporting",
      "Administrative approval workflow",
      "Firebase authentication",
      "Firestore data storage",
    ],
    architecture: [
      "Web application interface",
      "Firebase authentication service",
      "Firestore document data",
      "Administrative and student workflow boundaries",
    ],
    challenges: [
      "Defining clear roles and permissions",
      "Keeping request and complaint states understandable",
    ],
    lessons: [
      "Administrative workflows need explicit states and clear ownership",
      "Authentication and authorization should be planned with the data model",
    ],
  },
];
