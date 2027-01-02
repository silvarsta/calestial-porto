import type {
  ProjectRecord,
  ProjectSortOption,
  ProjectViewMode,
  ProjectVisualTheme,
} from "./model";
import { ALL_CATEGORIES_VALUE } from "./queries";

export interface VisualThemeTokens {
  readonly frameBg: string;
  readonly glowColor: string;
  readonly accentTint: string;
}

export const VISUAL_THEME_MAP: Record<ProjectVisualTheme, VisualThemeTokens> = {
  lavender: {
    frameBg: "var(--frame-lavender)",
    glowColor: "rgba(188, 168, 214, 0.34)",
    accentTint: "var(--decorative-lavender)",
  },
  teal: {
    frameBg: "var(--frame-teal)",
    glowColor: "rgba(128, 200, 184, 0.3)",
    accentTint: "var(--secondary)",
  },
  cream: {
    frameBg: "var(--frame-cream)",
    glowColor: "rgba(220, 195, 155, 0.34)",
    accentTint: "var(--decorative-gold)",
  },
  blush: {
    frameBg: "var(--frame-blush)",
    glowColor: "rgba(234, 178, 195, 0.3)",
    accentTint: "var(--decorative-rose)",
  },
  slate: {
    frameBg: "var(--frame-slate)",
    glowColor: "rgba(150, 168, 223, 0.3)",
    accentTint: "var(--decorative-powder-blue)",
  },
  amethyst: {
    frameBg: "var(--frame-amethyst)",
    glowColor: "rgba(176, 148, 224, 0.34)",
    accentTint: "var(--decorative-lavender)",
  },
};

export function getVisualThemeTokens(theme: ProjectVisualTheme): VisualThemeTokens {
  return VISUAL_THEME_MAP[theme] ?? VISUAL_THEME_MAP.lavender;
}

export interface ProjectDestination {
  readonly href: string;
  readonly label: string;
  readonly external: boolean;
}

/**
 * Resolves a guaranteed-valid destination for a project.
 * Uses real external links when present, or the verified internal detail route when slug is valid.
 */
export function getProjectPrimaryDestination(project: ProjectRecord): ProjectDestination | null {
  if (project.slug.trim()) {
    return {
      href: `/projects/${project.slug}`,
      label: `View ${project.title}`,
      external: false,
    };
  }
  if (project.liveUrl) {
    return {
      href: project.liveUrl,
      label: `Visit ${project.title} live site`,
      external: true,
    };
  }
  if (project.repositoryUrl) {
    return {
      href: project.repositoryUrl,
      label: `View ${project.title} repository`,
      external: true,
    };
  }
  return null;
}

export function getProjectExternalLink(project: ProjectRecord): ProjectDestination | null {
  if (project.liveUrl) {
    return {
      href: project.liveUrl,
      label: "Live Site",
      external: true,
    };
  }
  if (project.repositoryUrl) {
    return {
      href: project.repositoryUrl,
      label: "GitHub",
      external: true,
    };
  }
  return null;
}

export function formatDisplayDomain(url?: string): string | undefined {
  if (!url) return undefined;
  return url.replace(/^https?:\/\/|\/$/g, "");
}

export function getProjectTimeBadge(project: ProjectRecord): string {
  return project.year ? String(project.year) : project.period;
}

export type GalleryRowPattern =
  | "pattern-a" // 7-col landscape + 5-col supporting portrait/compact
  | "pattern-b" // 5-col compact + 7-col wide landscape
  | "pattern-c" // 12-col full-width editorial highlight (artwork + side info)
  | "pattern-d"; // 6-col + 6-col balanced with varied aspect ratio & caption rhythm

export interface GalleryLayoutItem {
  readonly project: ProjectRecord;
  readonly index: number;
  readonly colSpanClass: string;
  readonly stageAspectClass: string;
  readonly captionPosition: "below" | "side";
  readonly emphasizeTitle: boolean;
  readonly showSignatureStar: boolean;
  readonly staggerOffsetClass: string;
  readonly celestialAccent: "orbit-top-right" | "orbit-bottom-left" | "star-cluster" | "none";
}

export interface GalleryRowGroup {
  readonly id: string;
  readonly pattern: GalleryRowPattern;
  readonly items: readonly GalleryLayoutItem[];
  readonly showInterludeAfter: boolean;
  readonly interludeVariant: "constellation-right" | "constellation-left";
}

function prefersWideFeature(project: ProjectRecord): boolean {
  return (
    project.presentationVariant === "research-visualization" ||
    project.presentationVariant === "editorial-landscape" ||
    project.presentationVariant === "layered-browser" ||
    project.presentationVariant === "dashboard-perspective"
  );
}

/**
 * Computes an adaptive 12-column asymmetric editorial layout for any number of projects (0, 1, 2, 3, 5, 6, 20+).
 * Recalculates cleanly after filtering/sorting without binding to project names or fixed array lengths.
 */
export function buildAsymmetricGalleryRows(
  projects: readonly ProjectRecord[]
): readonly GalleryRowGroup[] {
  const total = projects.length;
  if (total === 0) return [];

  // Single project: full-width Pattern C editorial showcase
  if (total === 1) {
    return [
      {
        id: `row-0-${projects[0].id}`,
        pattern: "pattern-c",
        showInterludeAfter: false,
        interludeVariant: "constellation-right",
        items: [
          {
            project: projects[0],
            index: 0,
            colSpanClass: "lg:col-span-12",
            stageAspectClass: "aspect-[16/10] lg:aspect-[16/10.5]",
            captionPosition: "side",
            emphasizeTitle: true,
            showSignatureStar: true,
            staggerOffsetClass: "",
            celestialAccent: "orbit-top-right",
          },
        ],
      },
    ];
  }

  const rows: GalleryRowGroup[] = [];
  let cursor = 0;
  let rowIndex = 0;

  while (cursor < total) {
    const remaining = total - cursor;

    // Last single item after pairs -> full-width editorial highlight (Pattern C)
    if (remaining === 1) {
      const item = projects[cursor];
      rows.push({
        id: `row-${rowIndex}-${item.id}`,
        pattern: "pattern-c",
        showInterludeAfter: false,
        interludeVariant: rowIndex % 2 === 0 ? "constellation-right" : "constellation-left",
        items: [
          {
            project: item,
            index: cursor,
            colSpanClass: "lg:col-span-12",
            stageAspectClass: "aspect-[16/10] lg:aspect-[16/10.2]",
            captionPosition: "side",
            emphasizeTitle: true,
            showSignatureStar: true,
            staggerOffsetClass: "",
            celestialAccent: "orbit-bottom-left",
          },
        ],
      });
      cursor += 1;
      rowIndex += 1;
      continue;
    }

    // Dedicated full-width highlight mid-archive when 3+ items remain on cycle step 2 (e.g., item #3 of 5 or #4 of 6)
    const isHighlightSlot =
      rowIndex % 3 === 1 && remaining >= 3 && prefersWideFeature(projects[cursor]);
    if (isHighlightSlot) {
      const item = projects[cursor];
      rows.push({
        id: `row-${rowIndex}-${item.id}`,
        pattern: "pattern-c",
        showInterludeAfter: cursor + 1 < total,
        interludeVariant: rowIndex % 2 === 0 ? "constellation-right" : "constellation-left",
        items: [
          {
            project: item,
            index: cursor,
            colSpanClass: "lg:col-span-12",
            stageAspectClass: "aspect-[16/10] lg:aspect-[16/10.5]",
            captionPosition: "side",
            emphasizeTitle: true,
            showSignatureStar: true,
            staggerOffsetClass: "",
            celestialAccent: "orbit-top-right",
          },
        ],
      });
      cursor += 1;
      rowIndex += 1;
      continue;
    }

    // Pair composition: adaptively select Pattern A (7+5), Pattern B (5+7), or Pattern D (6+6)
    const first = projects[cursor];
    const second = projects[cursor + 1];
    const cycle = rowIndex % 3;

    let pattern: GalleryRowPattern;
    if (cycle === 0) {
      // If first is mobile showcase and second is landscape, prefer Pattern B (5+7) so proportions match artwork
      pattern =
        first.presentationVariant === "mobile-showcase" && prefersWideFeature(second)
          ? "pattern-b"
          : "pattern-a";
    } else if (cycle === 1) {
      pattern =
        second.presentationVariant === "mobile-showcase" && prefersWideFeature(first)
          ? "pattern-a"
          : "pattern-b";
    } else {
      pattern = "pattern-d";
    }

    const hasMoreAfter = cursor + 2 < total;

    if (pattern === "pattern-a") {
      rows.push({
        id: `row-${rowIndex}-${first.id}-${second.id}`,
        pattern,
        showInterludeAfter: hasMoreAfter && rowIndex % 2 === 0,
        interludeVariant: "constellation-right",
        items: [
          {
            project: first,
            index: cursor,
            colSpanClass: "md:col-span-7 lg:col-span-7",
            stageAspectClass: "aspect-[16/10.4]",
            captionPosition: "below",
            emphasizeTitle: true,
            showSignatureStar: cursor === 0 || first.featured,
            staggerOffsetClass: "",
            celestialAccent: "orbit-top-right",
          },
          {
            project: second,
            index: cursor + 1,
            colSpanClass: "md:col-span-5 lg:col-span-5",
            stageAspectClass:
              second.presentationVariant === "mobile-showcase"
                ? "aspect-[4/3.6] lg:aspect-[5/4.7]"
                : "aspect-[16/11] lg:aspect-[5/4.2]",
            captionPosition: "below",
            emphasizeTitle: false,
            showSignatureStar: false,
            staggerOffsetClass: "lg:mt-10",
            celestialAccent: "none",
          },
        ],
      });
    } else if (pattern === "pattern-b") {
      rows.push({
        id: `row-${rowIndex}-${first.id}-${second.id}`,
        pattern,
        showInterludeAfter: hasMoreAfter && rowIndex % 2 === 1,
        interludeVariant: "constellation-left",
        items: [
          {
            project: first,
            index: cursor,
            colSpanClass: "md:col-span-5 lg:col-span-5",
            stageAspectClass:
              first.presentationVariant === "mobile-showcase"
                ? "aspect-[4/3.6] lg:aspect-[5/4.6]"
                : "aspect-[16/11] lg:aspect-[5/4.1]",
            captionPosition: "below",
            emphasizeTitle: false,
            showSignatureStar: first.featured,
            staggerOffsetClass: "lg:mt-8",
            celestialAccent: "star-cluster",
          },
          {
            project: second,
            index: cursor + 1,
            colSpanClass: "md:col-span-7 lg:col-span-7",
            stageAspectClass: "aspect-[16/10]",
            captionPosition: "below",
            emphasizeTitle: true,
            showSignatureStar: false,
            staggerOffsetClass: "",
            celestialAccent: "orbit-bottom-left",
          },
        ],
      });
    } else {
      rows.push({
        id: `row-${rowIndex}-${first.id}-${second.id}`,
        pattern: "pattern-d",
        showInterludeAfter: hasMoreAfter,
        interludeVariant: rowIndex % 2 === 0 ? "constellation-right" : "constellation-left",
        items: [
          {
            project: first,
            index: cursor,
            colSpanClass: "md:col-span-6 lg:col-span-6",
            stageAspectClass: "aspect-[16/10.6]",
            captionPosition: "below",
            emphasizeTitle: false,
            showSignatureStar: false,
            staggerOffsetClass: "",
            celestialAccent: "orbit-top-right",
          },
          {
            project: second,
            index: cursor + 1,
            colSpanClass: "md:col-span-6 lg:col-span-6",
            stageAspectClass: "aspect-[16/9.6]",
            captionPosition: "below",
            emphasizeTitle: false,
            showSignatureStar: second.featured,
            staggerOffsetClass: "lg:mt-9",
            celestialAccent: "none",
          },
        ],
      });
    }

    cursor += 2;
    rowIndex += 1;
  }

  return rows;
}

export interface ParsedArchiveParams {
  readonly category: string;
  readonly search: string;
  readonly sort: ProjectSortOption;
  readonly view: ProjectViewMode;
}

export function parseArchiveSearchParams(
  params: URLSearchParams,
  validCategories: readonly string[]
): ParsedArchiveParams {
  const rawCategory = params.get("category")?.trim() ?? "";
  const matchedCategory = validCategories.find(
    (cat) => cat.toLowerCase() === rawCategory.toLowerCase()
  );

  const rawSearch = params.get("q") ?? "";
  const rawSort = params.get("sort");
  const rawView = params.get("view");

  return {
    category: matchedCategory ?? ALL_CATEGORIES_VALUE,
    search: rawSearch.slice(0, 80),
    sort: rawSort === "oldest" ? "oldest" : "newest",
    view: rawView === "index" ? "index" : "gallery",
  };
}

export function serializeArchiveSearchParams(state: ParsedArchiveParams): string {
  const next = new URLSearchParams();
  if (state.category && state.category !== ALL_CATEGORIES_VALUE) {
    next.set("category", state.category);
  }
  const trimmedSearch = state.search.trim();
  if (trimmedSearch) {
    next.set("q", trimmedSearch);
  }
  if (state.sort !== "newest") {
    next.set("sort", state.sort);
  }
  if (state.view !== "gallery") {
    next.set("view", state.view);
  }
  return next.toString();
}
