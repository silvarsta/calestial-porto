import type {
  ProjectRecord,
  ResearchRecord,
  SkillCategoryRecord,
  SkillItem,
} from "@/features/projects/model";

export type RelationshipType = "foundation" | "integration" | "ecosystem";

export interface TechnologyRelationship {
  readonly id: string;
  readonly source: string;
  readonly target: string;
  readonly type: RelationshipType;
  readonly description: string;
}

export interface VerifiedWorkLink {
  readonly id: string;
  readonly title: string;
  readonly href: string;
  readonly kind: "project" | "research";
  readonly category: string;
  readonly summary: string;
  readonly verifiedSkillIds: readonly string[];
  readonly previewSrc?: string;
}

// Explicit semantic relationships grounded in technical architecture, never visual proximity
export const TECHNOLOGY_RELATIONSHIPS: readonly TechnologyRelationship[] = [
  // Frontend Development
  {
    id: "js-react",
    source: "javascript",
    target: "react",
    type: "foundation",
    description: "React is a JavaScript library for building component-based user interfaces.",
  },
  {
    id: "js-ts",
    source: "javascript",
    target: "typescript",
    type: "foundation",
    description: "TypeScript extends JavaScript with static type checking.",
  },
  {
    id: "ts-angular",
    source: "typescript",
    target: "angular",
    type: "foundation",
    description: "Angular uses TypeScript as its primary development language.",
  },
  {
    id: "react-ts",
    source: "react",
    target: "typescript",
    type: "integration",
    description: "TypeScript adds static type safety to React components, state, and props.",
  },
  {
    id: "htmlcss-tailwind",
    source: "html-css",
    target: "tailwind",
    type: "foundation",
    description: "Tailwind provides utility classes that compile directly to CSS rules.",
  },
  {
    id: "react-tailwind",
    source: "react",
    target: "tailwind",
    type: "integration",
    description: "Tailwind utility classes can be composed directly inside React JSX.",
  },
  {
    id: "angular-tailwind",
    source: "angular",
    target: "tailwind",
    type: "integration",
    description: "Tailwind integrates into Angular templates and component stylesheets.",
  },
  {
    id: "js-htmlcss",
    source: "javascript",
    target: "html-css",
    type: "ecosystem",
    description: "JavaScript controls DOM behavior and interactive CSS states in the browser.",
  },
  {
    id: "angular-htmlcss",
    source: "angular",
    target: "html-css",
    type: "ecosystem",
    description: "Angular components pair HTML templates with scoped CSS styling.",
  },

  // Backend & Database
  {
    id: "php-laravel",
    source: "php",
    target: "laravel",
    type: "foundation",
    description: "Laravel is a full-stack MVC web framework built on PHP.",
  },
  {
    id: "laravel-mysql",
    source: "laravel",
    target: "mysql",
    type: "integration",
    description: "Laravel connects to MySQL through its database layer and Eloquent ORM.",
  },
  {
    id: "laravel-restapi",
    source: "laravel",
    target: "rest-api",
    type: "integration",
    description: "Laravel provides routing, controllers, and JSON resources for RESTful APIs.",
  },

  // AI & Machine Learning
  {
    id: "python-tensorflow",
    source: "python",
    target: "tensorflow",
    type: "foundation",
    description: "TensorFlow and Keras model training pipelines are authored in Python.",
  },
  {
    id: "python-sklearn",
    source: "python",
    target: "sklearn",
    type: "foundation",
    description: "Scikit-Learn is a Python library for classical ML workflows and evaluation.",
  },
  {
    id: "python-nlp",
    source: "python",
    target: "nlp",
    type: "foundation",
    description:
      "IndoLER and IndoLegalBERT NLP pipelines are implemented and fine-tuned in Python.",
  },
  {
    id: "tensorflow-tfjs",
    source: "tensorflow",
    target: "tfjs",
    type: "ecosystem",
    description: "Trained TensorFlow/Keras models convert to TensorFlow.js for client inference.",
  },

  // Data & Development Tools (Figma and C++/Java intentionally remain independent stars)
  {
    id: "pandas-jupyter",
    source: "pandas-numpy",
    target: "jupyter",
    type: "integration",
    description: "Pandas and NumPy datasets are explored interactively inside Jupyter and Colab.",
  },
  {
    id: "git-gcp",
    source: "git",
    target: "gcp",
    type: "ecosystem",
    description: "Git repositories connect collaborative workflows to cloud deployment on GCP.",
  },
];

// Canonical alias table — strictly distinguishes distinct technologies (e.g. Java vs JavaScript)
const TECH_ALIAS_MAP: Record<string, string> = {
  react: "react",
  "react.js": "react",
  reactjs: "react",
  angular: "angular",
  typescript: "typescript",
  ts: "typescript",
  tailwind: "tailwind",
  tailwindcss: "tailwind",
  "tailwind css": "tailwind",
  "html-css": "html-css",
  "html / css": "html-css",
  html: "html-css",
  css: "html-css",
  javascript: "javascript",
  js: "javascript",
  laravel: "laravel",
  php: "php",
  mysql: "mysql",
  "mysql / sql": "mysql",
  "rest-api": "rest-api",
  "restful apis": "rest-api",
  "rest api": "rest-api",
  python: "python",
  tensorflow: "tensorflow",
  "tensorflow / keras": "tensorflow",
  keras: "tensorflow",
  tfjs: "tfjs",
  "tensorflow.js": "tfjs",
  nlp: "nlp",
  indoler: "nlp",
  indolegalbert: "nlp",
  "indoler & indolegalbert": "nlp",
  sklearn: "sklearn",
  "scikit-learn": "sklearn",
  git: "git",
  "git & github": "git",
  github: "git",
  gcp: "gcp",
  "google cloud platform": "gcp",
  "pandas-numpy": "pandas-numpy",
  "pandas & numpy": "pandas-numpy",
  pandas: "pandas-numpy",
  numpy: "pandas-numpy",
  jupyter: "jupyter",
  "jupyter & colab": "jupyter",
  figma: "figma",
  "cpp-java": "cpp-java",
  "c++ & java": "cpp-java",
};

export function normalizeTechnologyId(raw: string): string | null {
  const key = raw.trim().toLowerCase();
  if (!key) return null;
  // Explicitly reject distinct technologies that must never collapse into aliases
  if (
    key === "react native" ||
    key === "angularjs" ||
    key === "java" ||
    key === "node.js" ||
    key === "nodejs" ||
    key === "sql"
  ) {
    return null;
  }
  return TECH_ALIAS_MAP[key] ?? null;
}

export function buildVerifiedWorkCatalog(
  projects: readonly ProjectRecord[],
  research?: ResearchRecord
): readonly VerifiedWorkLink[] {
  const projectLinks: VerifiedWorkLink[] = projects.map((project) => {
    const normalized = Array.from(
      new Set(
        project.skillIds
          .map((id) => normalizeTechnologyId(id))
          .filter((id): id is string => Boolean(id))
      )
    );
    return {
      id: project.id,
      title: project.title,
      href: `/projects/${project.slug}`,
      kind: "project",
      category: project.category,
      summary: project.summary,
      verifiedSkillIds: normalized,
      previewSrc: project.primaryImage?.src,
    };
  });

  if (!research) return projectLinks;

  // Avoid duplicate catalog entries if the thesis research is also represented in published projects
  if (projectLinks.some((entry) => entry.id === research.id)) {
    return projectLinks;
  }

  const researchSkillIds = Array.from(
    new Set(
      research.stack
        .map((item) => normalizeTechnologyId(item))
        .filter((id): id is string => Boolean(id))
    )
  );

  if (researchSkillIds.length === 0) return projectLinks;

  return [
    ...projectLinks,
    {
      id: research.id,
      title: "IndoLegal AI",
      href: "/#research",
      kind: "research",
      category: research.eyebrow,
      summary: research.summary,
      verifiedSkillIds: researchSkillIds,
    },
  ];
}

export function getVerifiedWorkForTechnology(
  technologyId: string,
  catalog: readonly VerifiedWorkLink[]
): readonly VerifiedWorkLink[] {
  const canonical = normalizeTechnologyId(technologyId) ?? technologyId;
  return catalog.filter((entry) => entry.verifiedSkillIds.includes(canonical));
}

export function getRelationshipsForCategory(
  category: SkillCategoryRecord
): readonly TechnologyRelationship[] {
  const memberIds = new Set(category.skills.map((s) => s.id));
  return TECHNOLOGY_RELATIONSHIPS.filter(
    (rel) => memberIds.has(rel.source) && memberIds.has(rel.target)
  );
}

export function getRelationshipsForNode(
  technologyId: string,
  relationships: readonly TechnologyRelationship[]
): readonly TechnologyRelationship[] {
  return relationships.filter((rel) => rel.source === technologyId || rel.target === technologyId);
}

export function buildSkillIndex(
  categories: readonly SkillCategoryRecord[]
): ReadonlyMap<
  string,
  { readonly skill: SkillItem; readonly categoryId: string; readonly categoryTitle: string }
> {
  const map = new Map<
    string,
    { readonly skill: SkillItem; readonly categoryId: string; readonly categoryTitle: string }
  >();
  for (const cat of categories) {
    for (const skill of cat.skills) {
      map.set(skill.id, { skill, categoryId: cat.id, categoryTitle: cat.title });
    }
  }
  return map;
}

export interface ConstellationValidationResult {
  readonly ok: boolean;
  readonly errors: readonly string[];
}

export function validateConstellationGraph(
  categories: readonly SkillCategoryRecord[],
  relationships: readonly TechnologyRelationship[],
  projects: readonly ProjectRecord[],
  research?: ResearchRecord
): ConstellationValidationResult {
  const errors: string[] = [];
  const seenIds = new Set<string>();

  for (const cat of categories) {
    for (const skill of cat.skills) {
      if (seenIds.has(skill.id)) {
        errors.push(`Duplicate technology ID: ${skill.id}`);
      }
      seenIds.add(skill.id);
    }
  }

  const seenPairs = new Set<string>();
  for (const rel of relationships) {
    if (!seenIds.has(rel.source)) {
      errors.push(`Relationship ${rel.id} references unknown source: ${rel.source}`);
    }
    if (!seenIds.has(rel.target)) {
      errors.push(`Relationship ${rel.id} references unknown target: ${rel.target}`);
    }
    if (rel.source === rel.target) {
      errors.push(`Self-connection detected on: ${rel.source}`);
    }
    const pairKey = [rel.source, rel.target].sort().join("::");
    if (seenPairs.has(pairKey)) {
      errors.push(`Duplicate relationship pair: ${pairKey}`);
    }
    seenPairs.add(pairKey);
    if (!rel.description.trim()) {
      errors.push(`Missing technical reason for relationship: ${rel.id}`);
    }
  }

  const catalog = buildVerifiedWorkCatalog(projects, research);
  for (const work of catalog) {
    for (const skillId of work.verifiedSkillIds) {
      if (!seenIds.has(skillId)) {
        errors.push(`Work ${work.id} resolved to unknown skill ID: ${skillId}`);
      }
    }
  }

  return { ok: errors.length === 0, errors };
}
