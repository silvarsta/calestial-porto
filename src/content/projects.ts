import type { ProjectRecord } from "@/features/projects/model";

const majadigiCover = {
  src: "/images/projects/majadigi-preview.png",
  alt: "Majadigi East Java public digital service portal homepage preview",
  width: 1727,
  height: 902,
} as const;

const mySafeCover = {
  src: "/images/projects/my-safe-preview.png",
  alt: "My-Safe Edu-Zone digital safety learning portal interface",
  width: 1896,
  height: 897,
} as const;

const mySafeSecondary = {
  src: "/images/projects/my-safe-secondary.png",
  alt: "My-Safe SEL-Corner emotional reflection interface",
  width: 1896,
  height: 898,
} as const;

const mySafeReport = {
  src: "/images/projects/my-safe-report.png",
  alt: "My-Safe Lapor-Aman anonymous incident reporting form",
  width: 1897,
  height: 903,
} as const;

const nutrimateCover = {
  src: "/images/projects/nutrimate-preview.png",
  alt: "NutriMate Android screens showing personalized meal plans and ingredient recognition",
  width: 1030,
  height: 622,
} as const;

const indolegalCover = {
  src: "/images/projects/indolegal-pipeline.png",
  alt: "IndoLegal AI Legal NLP research pipeline diagram from court documents through IndoLER and IndoLegalBERT",
  width: 1169,
  height: 827,
} as const;

const polowijenHero = {
  src: "/images/projects/authentic-polowijen-hero.png",
  alt: "Authentic Polowijen cultural village homepage featuring Kampung Budaya Polowijen entrance and video portal",
  width: 1919,
  height: 1079,
} as const;

const polowijenCatalog = {
  src: "/images/projects/authentic-polowijen-preview.png",
  alt: "Authentic Polowijen Sentra cultural workshop booking catalog",
  width: 1919,
  height: 906,
} as const;

const sdPltbCover = {
  src: "/images/projects/sd-pltb-preview.png",
  alt: "SD PLTB self-assessment platform landing interface",
  width: 1751,
  height: 901,
} as const;

const sdPltbDashboard = {
  src: "/images/projects/sd-pltb-dashboard.png",
  alt: "SD PLTB multi-step institutional evaluation questionnaire dashboard",
  width: 1917,
  height: 897,
} as const;

export const projects: readonly ProjectRecord[] = [
  {
    id: "majadigi",
    slug: "majadigi",
    title: "Majadigi",
    shortDescription:
      "East Java public service portal integrating responsive Angular interfaces with AI-assisted citizen search.",
    summary:
      "East Java public service portal integrating responsive Angular interfaces with AI-assisted citizen search.",
    category: "Web Development",
    projectType: "Public Service Portal",
    year: 2025,
    period: "Feb 2025 – Jun 2025",
    role: "Frontend Engineer Intern",
    organization: "SEAL (Vendor Komdigi Jawa Timur)",
    technologies: ["Angular", "TypeScript", "Tailwind CSS", "RESTful APIs"],
    skillIds: ["angular", "typescript", "tailwind", "rest-api"],
    experienceId: "seal",
    problem:
      "Regional public services needed a unified, fast web portal capable of presenting multilingual information and AI-assisted search cleanly to citizens.",
    solution:
      "Architected responsive Single Page Application views in Angular, translated Figma designs into reusable components, and connected RESTful APIs carrying ML outputs.",
    highlights: [
      "Built responsive SPA modules in Angular aligned with Figma specifications.",
      "Integrated RESTful APIs to render AI-driven search and structured public information.",
      "Collaborated cross-functionally with backend and design teams during delivery.",
    ],
    presentationVariant: "layered-browser",
    visualTheme: "lavender",
    layoutVariant: "landscape-feature",
    featured: true,
    featuredOrder: 1,
    displayOrder: 1,
    published: true,
    coverImage: majadigiCover,
    imageAlt: majadigiCover.alt,
    gallery: [majadigiCover],
    primaryImage: majadigiCover,
    liveUrl: "https://majadigi.jatimprov.go.id/",
    caseStudyBlocks: [
      {
        id: "majadigi-context",
        type: "narrative",
        heading: "Context & Challenge",
        body: "Regional public services needed a unified, fast web portal capable of presenting multilingual information and AI-assisted search cleanly to citizens.",
      },
      {
        id: "majadigi-delivery",
        type: "highlights",
        heading: "Engineering Contributions",
        items: [
          "Built responsive SPA modules in Angular aligned with Figma specifications.",
          "Integrated RESTful APIs to render AI-driven search and structured public information.",
          "Collaborated cross-functionally with backend and design teams during delivery.",
        ],
      },
    ],
  },
  {
    id: "my-safe",
    slug: "my-safe",
    title: "My-Safe",
    shortDescription:
      "Anonymous campus incident reporting and psycho-legal support platform built with Laravel 12, Blade, MySQL, and Tailwind CSS.",
    summary:
      "Anonymous campus incident reporting and psycho-legal support platform built with Laravel 12, Blade, MySQL, and Tailwind CSS.",
    category: "Information System",
    projectType: "Multi-Role Support Platform",
    year: 2025,
    period: "2025",
    role: "Full Stack Web Developer",
    technologies: ["Laravel 12", "PHP", "MySQL", "Blade", "Tailwind CSS"],
    skillIds: ["laravel", "php", "mysql", "tailwind"],
    problem:
      "Campus harassment incidents often go unreported due to privacy fears, stigma, and slow bureaucratic reporting flows.",
    solution:
      "Built a structured Laravel MVC portal featuring anonymous evidence submission, an emotional reflection journal, educational resources, and Task Force workflows.",
    highlights: [
      "Designed anonymous incident submission and evidence upload flows.",
      "Implemented the Edu-Zone learning portal and SEL-Corner reflection journal.",
      "Structured relational data and task-force management views in Laravel and MySQL.",
    ],
    presentationVariant: "multi-screen",
    visualTheme: "teal",
    layoutVariant: "layered-dashboard",
    featured: true,
    featuredOrder: 2,
    displayOrder: 2,
    published: true,
    coverImage: mySafeCover,
    imageAlt: mySafeCover.alt,
    gallery: [mySafeCover, mySafeSecondary, mySafeReport],
    primaryImage: mySafeCover,
    secondaryImage: mySafeSecondary,
    liveUrl: "https://mysafe-id.com/",
    caseStudyBlocks: [
      {
        id: "my-safe-overview",
        type: "narrative",
        heading: "Platform Architecture",
        body: "Combines anonymous reporting flows (Lapor-Aman), legal literacy modules (Edu-Zone), crisis support routing (Solusi Bijak), emotional reflection tools (SEL-Corner), and Task Force case management.",
      },
      {
        id: "my-safe-gallery",
        type: "gallery",
        heading: "Key Interfaces",
        images: [mySafeCover, mySafeSecondary, mySafeReport],
      },
    ],
  },
  {
    id: "nutrimate",
    slug: "nutrimate",
    title: "NutriMate",
    shortDescription:
      "Localized Indonesian food recognition and personalized diet recommendation mobile app powered by CNN, TensorFlow.js, and GCP.",
    summary:
      "Localized Indonesian food recognition and personalized diet recommendation mobile app powered by CNN, TensorFlow.js, and GCP.",
    category: "Mobile App",
    projectType: "Mobile & Machine Learning App",
    year: 2024,
    period: "Sep 2024 – Dec 2024",
    role: "Machine Learning Cohort",
    organization: "Bangkit Academy",
    technologies: ["TensorFlow", "TensorFlow.js", "Python", "Google Cloud"],
    skillIds: ["tensorflow", "tfjs", "python", "gcp"],
    experienceId: "bangkit",
    problem:
      "Many nutrition apps focus on generic Western foods rather than localized Indonesian ingredients and realistic meal planning.",
    solution:
      "Trained a CNN classifier for food ingredient recognition, converted the model to TensorFlow.js for low-latency inference, and connected it with structured macro recommendations.",
    highlights: [
      "Achieved 96.59% accuracy on food ingredient classification with CNN.",
      "Converted trained Keras .h5 models to TensorFlow.js for mobile inference.",
      "Delivered as Bangkit Academy Capstone Project (C242-PS556).",
    ],
    presentationVariant: "mobile-showcase",
    visualTheme: "cream",
    layoutVariant: "portrait-mobile",
    featured: true,
    featuredOrder: 3,
    displayOrder: 3,
    published: true,
    coverImage: nutrimateCover,
    imageAlt: nutrimateCover.alt,
    gallery: [nutrimateCover],
    primaryImage: nutrimateCover,
    repositoryUrl: "https://github.com/Decomox/NutriMate.git",
    caseStudyBlocks: [
      {
        id: "nutrimate-metrics",
        type: "metrics",
        heading: "Verified Model Outcomes",
        items: [
          { label: "CNN Accuracy", value: "96.59%" },
          { label: "Capstone ID", value: "C242-PS556" },
        ],
      },
    ],
  },
  {
    id: "indolegal-ai",
    slug: "indolegal-ai",
    title: "IndoLegal AI",
    shortDescription:
      "Entity-enriched Legal NLP pipeline combining IndoLER named entity extraction with IndoLegalBERT for Indonesian court decision prediction.",
    summary:
      "Entity-enriched Legal NLP pipeline combining IndoLER named entity extraction with IndoLegalBERT for Indonesian court decision prediction.",
    category: "AI & NLP",
    projectType: "Legal NLP Research",
    period: "Undergraduate Thesis",
    role: "AI / NLP Researcher",
    organization: "Universitas Negeri Malang",
    technologies: ["Python", "IndoLER", "IndoLegalBERT", "Scikit-Learn"],
    skillIds: ["python", "nlp", "sklearn"],
    problem:
      "Indonesian court rulings are lengthy and structurally complex. Raw-text baselines struggled to capture explicit legal relationships between charges, facts, and final verdicts.",
    solution:
      "Parsed 22,630 XML court documents and enriched text via IndoLER (XLM-RoBERTa) before fine-tuning IndoLegalBERT for multi-class verdict severity classification and duration regression.",
    highlights: [
      "Trained and evaluated across 22,630 Indonesian criminal court decision documents.",
      "Reached 86.61% F1-score (+9.8% over baseline) on severity classification.",
      "Adapted the classification head with P97 outlier clipping for sentence duration regression (56.52% R²).",
    ],
    presentationVariant: "research-visualization",
    visualTheme: "amethyst",
    layoutVariant: "landscape-feature",
    featured: false,
    displayOrder: 4,
    published: true,
    coverImage: indolegalCover,
    imageAlt: indolegalCover.alt,
    gallery: [indolegalCover],
    primaryImage: indolegalCover,
    caseStudyBlocks: [
      {
        id: "indolegal-metrics",
        type: "metrics",
        heading: "Empirical Evaluation",
        items: [
          { label: "Dataset Size", value: "22,630 cases" },
          { label: "F1-Score", value: "86.61%" },
          { label: "vs. Baseline", value: "+9.8%" },
          { label: "Regression R²", value: "56.52%" },
        ],
      },
      {
        id: "indolegal-pipeline",
        type: "pipeline",
        heading: "Legal NLP Pipeline",
        steps: [
          { id: "docs", label: "Court XML", detail: "22,630 criminal court decisions" },
          { id: "indoler", label: "IndoLER", detail: "XLM-RoBERTa legal entity extraction" },
          { id: "bert", label: "IndoLegalBERT", detail: "Severity & duration fine-tuning" },
        ],
      },
    ],
  },
  {
    id: "authentic-polowijen",
    slug: "authentic-polowijen",
    title: "Authentic Polowijen",
    shortDescription:
      "Dynamic cultural information system and workshop booking portal preserving heritage activities in Polowijen Cultural Village.",
    summary:
      "Dynamic cultural information system and workshop booking portal preserving heritage activities in Polowijen Cultural Village.",
    category: "Web Development",
    projectType: "Cultural CMS & Booking Portal",
    year: 2024,
    period: "2024",
    role: "Full Stack Web Developer",
    organization: "Kampung Budaya Polowijen",
    technologies: ["Laravel", "PHP", "MySQL", "Bootstrap"],
    skillIds: ["laravel", "php", "mysql"],
    problem:
      "Local cultural assets, workshops, and visitor schedules lacked centralized digital documentation and accessible booking tools.",
    solution:
      "Developed a Laravel MVC portal combining video storytelling, heritage archives, event schedules, and workshop reservation management backed by MySQL.",
    highlights: [
      "Centralized cultural workshop listings, pricing, and availability in the Sentra catalog.",
      "Built dynamic content sections for community history, video profiles, and media galleries.",
      "Streamlined online visitor coordination with authenticated booking workflows.",
    ],
    presentationVariant: "editorial-landscape",
    visualTheme: "blush",
    layoutVariant: "editorial-photo",
    featured: false,
    displayOrder: 5,
    published: true,
    coverImage: polowijenHero,
    imageAlt: polowijenHero.alt,
    gallery: [polowijenHero, polowijenCatalog],
    primaryImage: polowijenHero,
    secondaryImage: polowijenCatalog,
    liveUrl: "https://capstone-dtei.um.ac.id/authentic-poliwijen/public/",
    caseStudyBlocks: [
      {
        id: "polowijen-gallery",
        type: "gallery",
        heading: "Heritage Portal & Sentra Booking",
        images: [polowijenHero, polowijenCatalog],
      },
    ],
  },
  {
    id: "sd-pltb",
    slug: "sd-pltb",
    title: "SD PLTB Assessment",
    shortDescription:
      "Digital self-assessment platform helping elementary schools evaluate readiness indicators, upload evidence, and track institutional scores.",
    summary:
      "Digital self-assessment platform helping elementary schools evaluate readiness indicators, upload evidence, and track institutional scores.",
    category: "Information System",
    projectType: "Self-Assessment Web Portal",
    year: 2024,
    period: "2024",
    role: "Full Stack Web Developer",
    technologies: ["Laravel", "PHP", "MySQL", "Tailwind CSS"],
    skillIds: ["laravel", "php", "mysql", "tailwind"],
    problem:
      "Manual paper-based school readiness audits were inconsistent and hard to monitor across multiple institutions.",
    solution:
      "Built a structured Laravel, MySQL, and Tailwind CSS portal with multi-step assessment questionnaires, document vault uploads, and automated readiness indexing.",
    highlights: [
      "Digitized standardized multi-stage school evaluation questionnaires.",
      "Added evidence upload workflows for photos and supporting PDF records.",
      "Created institutional scoring summaries and verification review views.",
    ],
    presentationVariant: "dashboard-perspective",
    visualTheme: "slate",
    layoutVariant: "compact-desktop",
    featured: false,
    displayOrder: 6,
    published: true,
    coverImage: sdPltbCover,
    imageAlt: sdPltbCover.alt,
    gallery: [sdPltbCover, sdPltbDashboard],
    primaryImage: sdPltbCover,
    secondaryImage: sdPltbDashboard,
    caseStudyBlocks: [
      {
        id: "sd-pltb-gallery",
        type: "gallery",
        heading: "Portal & Questionnaire Views",
        images: [sdPltbCover, sdPltbDashboard],
      },
    ],
  },
];
