export type ProjectLayoutVariant =
  | "landscape-feature"
  | "layered-dashboard"
  | "editorial-photo"
  | "compact-desktop"
  | "portrait-mobile";

export interface ImageAsset {
  readonly src: string;
  readonly alt: string;
  readonly width: number;
  readonly height: number;
  readonly objectPosition?: string;
  readonly scale?: number;
}

export interface ProjectRecord {
  readonly id: string;
  readonly slug: string;
  readonly title: string;
  readonly category: string;
  readonly filterCategory: "Web Development" | "Mobile Application";
  readonly period: string;
  readonly role: string;
  readonly summary: string;
  readonly problem: string;
  readonly solution: string;
  readonly highlights: readonly string[];
  readonly skillIds: readonly string[];
  readonly experienceId?: string;
  readonly layoutVariant: ProjectLayoutVariant;
  readonly featured: boolean;
  readonly featuredOrder?: number;
  readonly displayOrder: number;
  readonly published: boolean;
  readonly primaryImage?: ImageAsset;
  readonly secondaryImage?: ImageAsset;
  readonly liveUrl?: string;
  readonly repoUrl?: string;
}

export interface SkillItem {
  readonly id: string;
  readonly name: string;
  readonly context: string;
}

export interface SkillCategoryRecord {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly skills: readonly SkillItem[];
  readonly relatedProjectIds: readonly string[];
  readonly displayOrder: number;
}

export interface ExperienceRecord {
  readonly id: string;
  readonly period: string;
  readonly role: string;
  readonly organization: string;
  readonly summary: string;
  readonly contributions: readonly string[];
  readonly skillIds: readonly string[];
  readonly displayOrder: number;
}

export interface EducationRecord {
  readonly id: string;
  readonly institution: string;
  readonly degree: string;
  readonly program: string;
  readonly period: string;
  readonly gpa: string;
  readonly focusAreas: readonly string[];
}

export interface ResearchPipelineStep {
  readonly id: string;
  readonly label: string;
  readonly detail: string;
}

export interface ResearchMetric {
  readonly label: string;
  readonly value: string;
}

export interface ResearchRecord {
  readonly id: string;
  readonly title: string;
  readonly eyebrow: string;
  readonly summary: string;
  readonly problem: string;
  readonly method: string;
  readonly pipeline: readonly ResearchPipelineStep[];
  readonly metrics: readonly ResearchMetric[];
  readonly stack: readonly string[];
  readonly diagram?: ImageAsset;
}

export interface CertificationRecord {
  readonly id: string;
  readonly title: string;
  readonly issuer: string;
  readonly year?: string;
  readonly credentialUrl?: string;
  readonly displayOrder: number;
}

export interface SocialLinkRecord {
  readonly id: string;
  readonly label: string;
  readonly href: string;
  readonly handle: string;
  readonly kind: "email" | "github" | "linkedin";
}
