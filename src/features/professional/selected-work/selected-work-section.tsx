import Link from "next/link";
import type { ProjectRecord } from "@/features/projects/model";
import { Container } from "@/components/shared/container";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { SaturnPlanet } from "@/components/celestial/saturn-planet";
import { ProjectShowcaseCard } from "./project-showcase-card";

interface SelectedWorkSectionProps {
  readonly projects: readonly ProjectRecord[];
  readonly totalProjectCount: number;
}

export function SelectedWorkSection({ projects, totalProjectCount }: SelectedWorkSectionProps) {
  const [featured, second, third] = projects;
  if (!featured) return null;

  const secondaryProjects = [second, third].filter((item): item is ProjectRecord => Boolean(item));
  const showSeeMore = totalProjectCount > projects.length;

  return (
    <section
      id="work"
      className="relative scroll-mt-24 overflow-x-clip pt-10 pb-6 md:pt-12 md:pb-8 lg:pt-16 lg:pb-10"
    >
      <Container className="relative z-[var(--z-content)] flex flex-col gap-9 lg:gap-11">
        {/* Section Header: Editorial Heading + Saturn + Orbital Constellation Guide */}
        <ScrollReveal>
          <div className="flex flex-col gap-4">
            <div className="flex items-end justify-between gap-4">
              <div className="flex flex-col gap-2">
                <span className="type-label text-[var(--secondary)]">Portfolio</span>
                <h2 className="type-h2 text-[var(--foreground)]">
                  Selected <span className="type-italic-accent">Work</span>
                </h2>
              </div>

              <SaturnPlanet className="w-[88px] shrink-0 sm:w-[122px] lg:w-[154px]" />
            </div>

            {/* Thin curved orbital guide & constellation nodes leading into gallery */}
            <svg
              aria-hidden="true"
              focusable="false"
              viewBox="0 0 1200 28"
              fill="none"
              className="block h-6 w-full overflow-visible"
            >
              <path
                d="M 0 14 Q 440 24 880 12 T 1200 16"
                stroke="var(--decorative-line)"
                strokeWidth="0.9"
              />
              <circle cx="240" cy="18" r="1.8" fill="var(--decorative-gold)" opacity="0.75" />
              <circle cx="620" cy="16" r="1.4" fill="var(--decorative-rose)" opacity="0.65" />
              <circle cx="964" cy="12" r="2" fill="var(--decorative-gold)" opacity="0.82" />
            </svg>
          </div>
        </ScrollReveal>

        {/* Asymmetric 12-Column Editorial Gallery (7 cols featured / 5 cols stacked supporting) */}
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-9">
          <div className="flex flex-col lg:col-span-7">
            <ProjectShowcaseCard project={featured} index={0} variant="featured" />
          </div>

          {secondaryProjects.length > 0 ? (
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:col-span-5 lg:grid-cols-1 lg:gap-8">
              {secondaryProjects.map((project, idx) => (
                <ProjectShowcaseCard
                  key={project.id}
                  project={project}
                  index={idx + 1}
                  variant="secondary"
                />
              ))}
            </div>
          ) : null}
        </div>

        {/* Clear Editorial CTA -> /projects */}
        {showSeeMore ? (
          <div className="flex justify-center pt-3 lg:pt-5">
            <Link
              href="/projects"
              className="group type-button inline-flex min-h-12 items-center gap-3 rounded-full bg-[var(--primary)] px-7 py-3 text-[var(--primary-foreground)] shadow-[var(--shadow-subtle)] transition-[background-color,box-shadow,transform] duration-[280ms] ease-[var(--ease-standard)] hover:-translate-y-0.5 hover:bg-[var(--primary-hover)] hover:shadow-[var(--shadow-hover)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--focus-ring)]"
            >
              <span>Explore All Projects</span>
              <span
                aria-hidden="true"
                className="inline-block transition-transform duration-[280ms] ease-[var(--ease-standard)] group-hover:translate-x-1"
              >
                &rarr;
              </span>
            </Link>
          </div>
        ) : null}
      </Container>
    </section>
  );
}
