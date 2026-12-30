import type { SkillCategoryRecord } from "@/features/projects/model";

export const skillCategories: readonly SkillCategoryRecord[] = [
  {
    id: "frontend",
    title: "Frontend Development",
    description:
      "Component-driven interfaces, semantic HTML, responsive systems, and accessible user interactions.",
    skills: [
      { id: "react", name: "React", context: "Interactive UI architecture & reusable components" },
      { id: "angular", name: "Angular", context: "Enterprise SPA views for Majadigi" },
      { id: "typescript", name: "TypeScript", context: "Strict typing across modern web apps" },
      { id: "tailwind", name: "Tailwind CSS", context: "Design tokens & responsive layouts" },
      { id: "html-css", name: "HTML / CSS", context: "Semantic structure & fluid typography" },
      {
        id: "javascript",
        name: "JavaScript",
        context: "Client interaction & async API integration",
      },
    ],
    relatedProjectIds: ["majadigi", "my-safe", "sd-pltb"],
    displayOrder: 1,
  },
  {
    id: "backend",
    title: "Backend & Database",
    description:
      "Relational modeling, MVC application structure, and RESTful APIs that support content-heavy portals.",
    skills: [
      {
        id: "laravel",
        name: "Laravel",
        context: "MVC architecture across My-Safe, Polowijen & SD PLTB",
      },
      { id: "php", name: "PHP", context: "Server-side web application logic" },
      { id: "mysql", name: "MySQL / SQL", context: "Structured relational schemas & queries" },
      {
        id: "rest-api",
        name: "RESTful APIs",
        context: "Frontend-backend & ML service integration",
      },
    ],
    relatedProjectIds: ["my-safe", "authentic-polowijen", "sd-pltb"],
    displayOrder: 2,
  },
  {
    id: "ai-ml",
    title: "AI & Machine Learning",
    description:
      "Applied NLP and computer vision pipelines supporting intelligent features inside software products.",
    skills: [
      { id: "python", name: "Python", context: "Modeling, preprocessing & evaluation pipelines" },
      {
        id: "tensorflow",
        name: "TensorFlow / Keras",
        context: "CNN training for food recognition",
      },
      { id: "tfjs", name: "TensorFlow.js", context: "Edge/browser model conversion & inference" },
      {
        id: "nlp",
        name: "IndoLER & IndoLegalBERT",
        context: "Legal entity extraction & verdict prediction",
      },
      {
        id: "sklearn",
        name: "Scikit-Learn",
        context: "Evaluation metrics & classical ML workflows",
      },
    ],
    relatedProjectIds: ["nutrimate"],
    displayOrder: 3,
  },
  {
    id: "tools",
    title: "Data & Development Tools",
    description:
      "Everyday engineering workflow tools for prototyping, version control, cloud deployment, and design handoff.",
    skills: [
      { id: "git", name: "Git & GitHub", context: "Version control & collaborative branching" },
      { id: "gcp", name: "Google Cloud Platform", context: "ML & app deployment support" },
      {
        id: "pandas-numpy",
        name: "Pandas & NumPy",
        context: "Feature engineering & dataset preparation",
      },
      { id: "jupyter", name: "Jupyter & Colab", context: "Experiment tracking & model notebooks" },
      { id: "figma", name: "Figma", context: "Design inspection & faithful UI implementation" },
      { id: "cpp-java", name: "C++ & Java", context: "Computer science & algorithmic foundations" },
    ],
    relatedProjectIds: ["majadigi", "nutrimate"],
    displayOrder: 4,
  },
];
