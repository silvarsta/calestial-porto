import type { ProjectRecord } from "@/features/projects/model";

export const projects: readonly ProjectRecord[] = [
  {
    id: "majadigi",
    slug: "majadigi",
    title: "Majadigi",
    category: "Web Development",
    filterCategory: "Web Development",
    period: "Feb 2025 – Jun 2025",
    role: "Frontend Engineer Intern @ SEAL",
    summary:
      "East Java public service portal integrating responsive Angular interfaces with AI-assisted information search.",
    problem:
      "Regional public services needed a unified, fast web portal capable of presenting multilingual information and AI-assisted search cleanly to citizens.",
    solution:
      "Architected responsive Single Page Application views in Angular, translated Figma designs into reusable components, and connected RESTful APIs carrying ML outputs.",
    highlights: [
      "Built responsive SPA modules in Angular aligned with Figma specifications.",
      "Integrated RESTful APIs to render AI-driven search and structured public information.",
      "Collaborated cross-functionally with backend and design teams during delivery.",
    ],
    skillIds: ["angular", "typescript", "tailwind", "rest-api"],
    experienceId: "seal",
    layoutVariant: "landscape-feature",
    featured: true,
    featuredOrder: 1,
    displayOrder: 1,
    published: true,
    primaryImage: {
      src: "/images/projects/majadigi-preview.png",
      alt: "Majadigi public digital platform homepage preview",
      width: 1727,
      height: 902,
    },
    liveUrl: "https://majadigi.jatimprov.go.id/",
  },
  {
    id: "my-safe",
    slug: "my-safe",
    title: "My-Safe",
    category: "Web Application",
    filterCategory: "Web Development",
    period: "2025",
    role: "Full Stack Web Developer",
    summary:
      "Web-based anonymous reporting and psycho-legal support platform built with Laravel 12, Blade, MySQL, and Tailwind CSS.",
    problem:
      "Campus harassment incidents often go unreported due to privacy fears, stigma, and slow bureaucratic reporting flows.",
    solution:
      "Built a structured Laravel MVC portal featuring anonymous evidence submission, an emotional reflection journal, educational resources, and Task Force workflows.",
    highlights: [
      "Designed anonymous incident submission and evidence upload flows.",
      "Implemented the Edu-Zone learning portal and SEL-Corner reflection journal.",
      "Structured relational data and task-force management views in Laravel and MySQL.",
    ],
    skillIds: ["laravel", "php", "mysql", "tailwind"],
    layoutVariant: "layered-dashboard",
    featured: true,
    featuredOrder: 2,
    displayOrder: 2,
    published: true,
    primaryImage: {
      src: "/images/projects/my-safe-preview.png",
      alt: "My-Safe Edu-Zone digital safety learning portal screenshot",
      width: 1896,
      height: 897,
    },
    secondaryImage: {
      src: "/images/projects/my-safe-secondary.png",
      alt: "My-Safe SEL-Corner mood reflection interface screenshot",
      width: 1896,
      height: 898,
    },
    liveUrl: "https://mysafe-id.com/",
  },
  {
    id: "nutrimate",
    slug: "nutrimate",
    title: "NutriMate",
    category: "Mobile App",
    filterCategory: "Mobile Application",
    period: "Sep 2024 – Dec 2024",
    role: "Machine Learning Cohort @ Bangkit Academy",
    summary:
      "Localized Indonesian food recognition and personalized diet recommendation app powered by CNN, TensorFlow.js, and GCP.",
    problem:
      "Many nutrition apps focus on generic Western foods rather than localized Indonesian ingredients and realistic meal planning.",
    solution:
      "Trained a CNN classifier for food ingredient recognition, converted the model to TensorFlow.js for low-latency inference, and connected it with structured macro recommendations.",
    highlights: [
      "Achieved 96.59% validation accuracy on food ingredient classification with CNN.",
      "Converted trained Keras .h5 models to TensorFlow.js for mobile inference.",
      "Delivered as Bangkit Academy Capstone Project (C242-PS556).",
    ],
    skillIds: ["tensorflow", "tfjs", "python", "gcp"],
    experienceId: "bangkit",
    layoutVariant: "portrait-mobile",
    featured: true,
    featuredOrder: 3,
    displayOrder: 3,
    published: true,
    primaryImage: {
      src: "/images/projects/nutrimate-preview.png",
      alt: "NutriMate mobile screens showing meal recommendations and ingredient recognition",
      width: 1030,
      height: 622,
    },
    repoUrl: "https://github.com/Decomox/NutriMate.git",
  },
  {
    id: "authentic-polowijen",
    slug: "authentic-polowijen",
    title: "Authentic Polowijen",
    category: "Cultural CMS & Booking Portal",
    filterCategory: "Web Development",
    period: "2024",
    role: "Full Stack Web Developer",
    summary:
      "Dynamic cultural information system and workshop booking portal preserving heritage activities in Polowijen Cultural Village.",
    problem:
      "Local cultural assets, workshops, and visitor schedules lacked centralized digital documentation and accessible booking tools.",
    solution:
      "Developed a Laravel MVC portal combining video storytelling, heritage archives, event schedules, and workshop reservation management backed by MySQL.",
    highlights: [
      "Centralized cultural workshop listings, pricing, and availability.",
      "Built dynamic content sections for community history and media profiles.",
      "Streamlined online visitor coordination with structured database models.",
    ],
    skillIds: ["laravel", "php", "mysql", "bootstrap"],
    layoutVariant: "editorial-photo",
    featured: false,
    displayOrder: 4,
    published: true,
    primaryImage: {
      src: "/images/projects/authentic-polowijen-preview.png",
      alt: "Authentic Polowijen cultural workshop catalog screenshot",
      width: 1919,
      height: 906,
    },
    liveUrl: "https://capstone-dtei.um.ac.id/authentic-poliwijen/public/",
  },
  {
    id: "sd-pltb",
    slug: "sd-pltb",
    title: "SD PLTB Assessment",
    category: "Self-Assessment Web Portal",
    filterCategory: "Web Development",
    period: "2024",
    role: "Full Stack Web Developer",
    summary:
      "Digital self-assessment platform helping elementary schools evaluate disaster preparedness indicators and document evidence.",
    problem:
      "Manual paper-based school disaster readiness audits were inconsistent and hard to monitor across multiple institutions.",
    solution:
      "Built a structured Laravel, MySQL, and Tailwind CSS portal with multi-step assessment forms, document vault uploads, and automated readiness indexing.",
    highlights: [
      "Digitized standardized school preparedness questionnaires.",
      "Added evidence upload workflows for photos and supporting PDF records.",
      "Created clear status summaries for institutional readiness review.",
    ],
    skillIds: ["laravel", "php", "mysql", "tailwind"],
    layoutVariant: "compact-desktop",
    featured: false,
    displayOrder: 5,
    published: true,
    primaryImage: {
      src: "/images/projects/sd-pltb-preview.png",
      alt: "SD PLTB self-assessment platform landing interface",
      width: 1751,
      height: 901,
    },
  },
];
