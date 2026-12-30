import type { ExperienceRecord } from "@/features/projects/model";

export const experiences: readonly ExperienceRecord[] = [
  {
    id: "seal",
    period: "Feb 2025 – Jun 2025",
    role: "Frontend Engineer Intern",
    organization: "SEAL (Vendor Komdigi Jawa Timur)",
    summary:
      "Developed and maintained frontend architecture for the Majadigi public service platform using Angular.",
    contributions: [
      "Built responsive SPA components in Angular aligned closely with Figma design specs.",
      "Integrated RESTful APIs to present AI-assisted search and data views clearly.",
      "Collaborated with backend engineers and designers to improve interaction quality.",
    ],
    skillIds: ["angular", "typescript", "rest-api", "figma"],
    displayOrder: 1,
  },
  {
    id: "bangkit",
    period: "Sep 2024 – Dec 2024",
    role: "Machine Learning Cohort",
    organization: "Bangkit Academy (Google, Tokopedia, Gojek, Traveloka)",
    summary:
      "Completed an intensive 900-hour machine learning program culminating in the NutriMate capstone app.",
    contributions: [
      "Trained a CNN ingredient classifier in TensorFlow/Keras reaching 96.59% accuracy.",
      "Converted trained models to TensorFlow.js for low-latency mobile inference.",
      "Applied Git workflows and cross-functional collaboration with mobile and cloud cohorts.",
    ],
    skillIds: ["python", "tensorflow", "tfjs", "gcp"],
    displayOrder: 2,
  },
  {
    id: "asdos",
    period: "Aug 2024 – Dec 2024",
    role: "Teaching Assistant — Web Programming",
    organization: "Universitas Negeri Malang",
    summary:
      "Supported undergraduate full-stack web programming courses and hands-on lab sessions.",
    contributions: [
      "Mentored students across HTML, CSS, JavaScript, PHP, Laravel, and SQL.",
      "Facilitated lab debugging sessions focused on MVC architecture and clean separation.",
    ],
    skillIds: ["html-css", "javascript", "php", "laravel", "mysql"],
    displayOrder: 3,
  },
  {
    id: "drt",
    period: "2023 – 2025",
    role: "General Treasurer & KRSBI-H Member",
    organization: "Dewantara Research Team (DRT) UM",
    summary:
      "Balanced financial leadership with multidisciplinary robotics research for national competitions.",
    contributions: [
      "General Treasurer (2024–2025): managed budgeting, reporting, and fundraising for KRI.",
      "KRSBI-H Division (2023–2024): assisted with autonomous humanoid robot sensing and control.",
    ],
    skillIds: ["cpp-java"],
    displayOrder: 4,
  },
];
