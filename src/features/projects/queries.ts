import { projects } from "@/content/projects";
import { skillCategories } from "@/content/skills";
import { experiences } from "@/content/experiences";
import { education } from "@/content/education";
import { featuredResearch } from "@/content/research";
import { certifications } from "@/content/certifications";
import { socialLinks } from "@/content/social-links";
import type { ProjectRecord } from "./model";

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
