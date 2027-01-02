import type { ImageAsset } from "@/features/projects/model";

export interface Profile {
  readonly name: string;
  readonly firstName: string;
  readonly lastName: string;
  readonly role: string;
  readonly location: string;
  readonly email: string;
  readonly greeting: string;
  readonly valueProposition: string;
  readonly cvPath: string;
  readonly cvFileName: string;
  readonly portrait: ImageAsset;
  readonly aboutLead: string;
  readonly aboutParagraphs: readonly string[];
  readonly editorialStatement: string;
}

export const profile: Profile = {
  name: "Silvana Ovarista",
  firstName: "Silvana",
  lastName: "Ovarista",
  role: "Web Developer",
  location: "Malang, East Java, Indonesia",
  email: "silvarsta29@gmail.com",
  greeting: "Portfolio of",
  valueProposition:
    "I build web experiences that make complex systems easier to use, from public services and CMS platforms to intelligent applications powered by NLP.",
  cvPath: "/cv/silvana-ovarista-cv.pdf",
  cvFileName: "Silvana-Ovarista-CV.pdf",
  portrait: {
    src: "/images/profile/portrait-placeholder-cutout.png",
    alt: "Editorial portrait illustration placeholder for Silvana Ovarista",
    width: 1024,
    height: 1024,
    objectPosition: "50% 8%",
    scale: 1.06,
  },
  aboutLead:
    "Informatics Engineering graduate (GPA 3.89/4.00) from Universitas Negeri Malang, focused on turning complex workflows into calm, dependable web software.",
  aboutParagraphs: [
    "My core work centers on frontend architecture and full-stack web development using React, Angular, Laravel, TypeScript, and SQL. I care about clear hierarchy, responsive behavior across devices, and maintainable component boundaries.",
    "Alongside web engineering, I bring practical background in Machine Learning and Natural Language Processing through Bangkit Academy and undergraduate legal NLP research, helping bridge data-driven models with interfaces people can actually use.",
  ],
  editorialStatement:
    "Thoughtful interfaces turn complex systems, whether public portals or language models, into tools that feel effortless to navigate.",
};
