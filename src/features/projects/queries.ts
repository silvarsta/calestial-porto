import { projects } from "@/content/projects";
import { skillCategories } from "@/content/skills";
import { experiences } from "@/content/experiences";
import { education } from "@/content/education";
import { featuredResearch } from "@/content/research";
import { certifications } from "@/content/certifications";
import { socialLinks } from "@/content/social-links";
import type {
  ProjectArchiveMetadata,
  ProjectQueryFilters,
  ProjectRecord,
  ProjectSortOption,
} from "./model";

export const ALL_CATEGORIES_VALUE = "All Projects";

export function getPublishedProjects(): readonly ProjectRecord[] {
  return [...projects]
    .filter((project) => project.published)
    .sort((a, b) => a.displayOrder - b.displayOrder);
}

export function getHomepageFeaturedProjects(limit = 3): readonly ProjectRecord[] {
  return getPublishedProjects()
    .filter((project) => project.featured)
    .sort((a, b) => (a.featuredOrder ?? a.displayOrder) - (b.featuredOrder ?? b.displayOrder))
    .slice(0, limit);
}

export function getFeaturedProjects(): readonly ProjectRecord[] {
  return getHomepageFeaturedProjects(3);
}

export function getProjectBySlug(slug: string): ProjectRecord | undefined {
  return getPublishedProjects().find((project) => project.slug === slug);
}

export function getNextProject(currentSlug: string): ProjectRecord | undefined {
  const all = getPublishedProjects();
  if (all.length <= 1) return undefined;
  const idx = all.findIndex((p) => p.slug === currentSlug);
  if (idx === -1) return all[0];
  return all[(idx + 1) % all.length];
}

export function getProjectCategories(items: readonly ProjectRecord[]): readonly string[] {
  const seen = new Set<string>();
  const categories: string[] = [];
  for (const project of items) {
    const trimmed = project.category.trim();
    if (trimmed && !seen.has(trimmed)) {
      seen.add(trimmed);
      categories.push(trimmed);
    }
  }
  return categories;
}

export function getProjectArchiveMetadata(items: readonly ProjectRecord[]): ProjectArchiveMetadata {
  const categories = getProjectCategories(items);
  let minYear: number | null = null;
  let maxYear: number | null = null;

  for (const project of items) {
    if (typeof project.year === "number" && Number.isFinite(project.year)) {
      if (minYear === null || project.year < minYear) minYear = project.year;
      if (maxYear === null || project.year > maxYear) maxYear = project.year;
    }
  }

  let yearRangeLabel: string | null = null;
  if (minYear !== null && maxYear !== null) {
    yearRangeLabel = minYear === maxYear ? String(minYear) : `${minYear} – ${maxYear}`;
  }

  return {
    totalCount: items.length,
    categories,
    minYear,
    maxYear,
    yearRangeLabel,
  };
}

export function filterAndSortProjects(
  items: readonly ProjectRecord[],
  filters: ProjectQueryFilters
): readonly ProjectRecord[] {
  const normalizedCategory = filters.category?.trim();
  const normalizedSearch = filters.search?.trim().toLowerCase() ?? "";
  const sort: ProjectSortOption = filters.sort === "oldest" ? "oldest" : "newest";

  const filtered = items.filter((project) => {
    if (
      normalizedCategory &&
      normalizedCategory !== ALL_CATEGORIES_VALUE &&
      project.category.toLowerCase() !== normalizedCategory.toLowerCase()
    ) {
      return false;
    }

    if (normalizedSearch) {
      const searchable = [
        project.title,
        project.shortDescription,
        project.category,
        project.projectType,
        project.role,
        project.organization ?? "",
        ...project.technologies,
      ]
        .join(" ")
        .toLowerCase();

      if (!searchable.includes(normalizedSearch)) {
        return false;
      }
    }

    return true;
  });

  return [...filtered].sort((a, b) => {
    const yearA = a.year;
    const yearB = b.year;

    if (yearA !== undefined && yearB !== undefined && yearA !== yearB) {
      return sort === "newest" ? yearB - yearA : yearA - yearB;
    }

    if (yearA !== undefined && yearB === undefined) {
      return sort === "newest" ? -1 : 1;
    }
    if (yearA === undefined && yearB !== undefined) {
      return sort === "newest" ? 1 : -1;
    }

    return sort === "newest" ? a.displayOrder - b.displayOrder : b.displayOrder - a.displayOrder;
  });
}

export function getSkillCategories() {
  return [...skillCategories].sort((a, b) => a.displayOrder - b.displayOrder);
}

export function getExperiences() {
  return [...experiences].sort((a, b) => a.displayOrder - b.displayOrder);
}

export function getEducation() {
  return education;
}

export function getFeaturedResearch() {
  return featuredResearch;
}

export function getCertifications() {
  return [...certifications].sort((a, b) => a.displayOrder - b.displayOrder);
}

export function getSocialLinks() {
  return socialLinks;
}
