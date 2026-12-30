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

export function getFeaturedProjects(): readonly ProjectRecord[] {
  return getPublishedProjects().filter((project) => project.featured);
}

export function getProjectBySlug(slug: string): ProjectRecord | undefined {
  return getPublishedProjects().find((project) => project.slug === slug);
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
