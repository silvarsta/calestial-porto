import Link from "next/link";
import type { ProjectRecord } from "@/features/projects/model";
import { Container } from "@/components/shared/container";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { SelectedWorkConstellation } from "@/components/celestial/selected-work-constellation";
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
      className="relative scroll-mt-24 overflow-x-clip py-[var(--section-space-mobile)] md:py-[var(--section-space-tablet)] lg:py-[var(--section-space-desktop)]"
    >
      <Container className="relative z-[var(--z-content)] flex flex-col gap-10 lg:gap-12">
        {/* Section Header: Eyebrow + Selected Work (left) + Asymmetric Constellation (right) + Thin Divider */}
        <ScrollReveal>
          <div className="flex flex-col gap-6">
            <div className="flex items-end justify-between gap-6">
              <div className="flex flex-col gap-2.5">
                <span className="type-label text-[var(--secondary)]">Portfolio</span>
                <h2 className="type-h2 text-[var(--foreground)]">
                  Selected <span className="type-italic-accent">Work</span>
                </h2>
              </div>

              <SelectedWorkConstellation className="hidden w-[220px] shrink-0 sm:block md:w-[270px]" />
            </div>

            <div aria-hidden="true" className="h-px w-full bg-[var(--border)]" />
          </div>
        </ScrollReveal>

        {/* Exact Asymmetric 60/40 Editorial Grid on Desktop; Featured Full + 2 Cols on Tablet; Stacked on Mobile */}
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-[minmax(0,1.52fr)_minmax(0,1fr)] lg:gap-[clamp(24px,2.5vw,40px)]">
          <div className="flex flex-col">
            <ProjectShowcaseCard project={featured} index={0} variant="featured" />
          </div>

          {secondaryProjects.length > 0 ? (
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-1 lg:grid-rows-2 lg:gap-[clamp(20px,2vw,32px)]">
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

        {/* Centered Pill CTA -> /projects */}
        {showSeeMore ? (
          <div className="flex justify-center pt-4 lg:pt-6">
            <Link
              href="/projects"
              className="group type-button inline-flex min-h-12 items-center gap-3 rounded-full bg-[var(--primary)] px-7 py-3 text-[var(--primary-foreground)] shadow-[var(--shadow-subtle)] transition-[background-color,box-shadow,transform] duration-[280ms] ease-[var(--ease-standard)] hover:-translate-y-0.5 hover:bg-[var(--primary-hover)] hover:shadow-[var(--shadow-hover)]"
            >
              <span>See More Projects</span>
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
