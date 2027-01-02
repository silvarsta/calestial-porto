export type ProjectLayoutVariant =
  | "landscape-feature"
  | "layered-dashboard"
  | "editorial-photo"
  | "compact-desktop"
  | "portrait-mobile";

export type ProjectPresentationVariant =
  | "layered-browser"
  | "mobile-showcase"
  | "dashboard-perspective"
  | "editorial-landscape"
  | "research-visualization"
  | "multi-screen";

export type ProjectVisualTheme = "lavender" | "teal" | "cream" | "blush" | "slate" | "amethyst";

export type ProjectSortOption = "newest" | "oldest";
export type ProjectViewMode = "gallery" | "index";

export interface ImageAsset {
  readonly src: string;
  readonly alt: string;
  readonly width: number;
  readonly height: number;
  readonly caption?: string;
  readonly objectPosition?: string;
  readonly scale?: number;
}

/**
 * Modular, typed case-study content blocks ready for Phase 6B detail views and future CMS/Supabase migration.
 * Never stores raw HTML strings.
 */
export type ProjectCaseStudyBlock =
  | {
      readonly id: string;
      readonly type: "narrative";
      readonly heading: string;
      readonly body: string;
    }
  | {
      readonly id: string;
      readonly type: "highlights";
      readonly heading: string;
      readonly items: readonly string[];
    }
  | {
      readonly id: string;
      readonly type: "metrics";
      readonly heading: string;
      readonly items: readonly { readonly label: string; readonly value: string }[];
    }
  | {
      readonly id: string;
      readonly type: "pipeline";
      readonly heading: string;
      readonly steps: readonly {
        readonly id: string;
        readonly label: string;
        readonly detail: string;
      }[];
    }
  | {
      readonly id: string;
      readonly type: "gallery";
      readonly heading: string;
      readonly images: readonly ImageAsset[];
    };

export interface ProjectRecord {
  readonly id: string;
  readonly slug: string;
  readonly title: string;
  readonly shortDescription: string;
  /** Alias preserved for landing-page & detail-page consumers */
  readonly summary: string;
  /** Primary editorial domain category used for dynamic archive filtering */
  readonly category: string;
  /** Specific artifact/product descriptor (e.g., Public Service Portal, Cultural CMS) */
  readonly projectType: string;
  /** Verified release/delivery year when available (omitted if unverified) */
  readonly year?: number;
  /** Human-readable timeline label */
  readonly period: string;
  readonly role: string;
  readonly organization?: string;
  /** Human-readable stack labels for display and archive search */
  readonly technologies: readonly string[];
  /** Canonical skill IDs linked to src/content/skills.ts and Technology Constellation */
  readonly skillIds: readonly string[];
  readonly experienceId?: string;
  readonly problem: string;
  readonly solution: string;
  readonly highlights: readonly string[];
  readonly presentationVariant: ProjectPresentationVariant;
  readonly visualTheme: ProjectVisualTheme;
  /** Landing Selected Work layout variant */
  readonly layoutVariant: ProjectLayoutVariant;
  readonly featured: boolean;
  readonly featuredOrder?: number;
  readonly displayOrder: number;
  readonly published: boolean;
  readonly coverImage?: ImageAsset;
  readonly imageAlt?: string;
  readonly gallery?: readonly ImageAsset[];
  /** Compatibility aliases for existing homepage Selected Work & Phase 3 detail views */
  readonly primaryImage?: ImageAsset;
  readonly secondaryImage?: ImageAsset;
  readonly liveUrl?: string;
  readonly repositoryUrl?: string;
  readonly caseStudyBlocks?: readonly ProjectCaseStudyBlock[];
}

export interface ProjectArchiveMetadata {
  readonly totalCount: number;
  readonly categories: readonly string[];
  readonly minYear: number | null;
  readonly maxYear: number | null;
  readonly yearRangeLabel: string | null;
}

export interface ProjectQueryFilters {
  readonly category?: string;
  readonly search?: string;
  readonly sort?: ProjectSortOption;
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
