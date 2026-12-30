import type { ProjectRecord } from "@/features/projects/model";
import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { ProjectShowcaseCard } from "./project-showcase-card";

interface SelectedWorkSectionProps {
  readonly projects: readonly ProjectRecord[];
}

function spanForVariant(variant: ProjectRecord["layoutVariant"]): string {
  switch (variant) {
    case "landscape-feature":
      return "lg:col-span-12";
    case "layered-dashboard":
      return "lg:col-span-7";
    case "portrait-mobile":
      return "lg:col-span-5 lg:pt-14";
    case "editorial-photo":
      return "lg:col-span-7";
    case "compact-desktop":
      return "lg:col-span-5 lg:pt-10";
  }
}

export function SelectedWorkSection({ projects }: SelectedWorkSectionProps) {
  return (
    <section
      id="projects"
      className="relative scroll-mt-24 overflow-x-clip py-[var(--section-space-mobile)] md:py-[var(--section-space-tablet)] lg:py-[var(--section-space-desktop)]"
      style={{
        backgroundImage:
          "linear-gradient(to bottom, transparent 0%, color-mix(in srgb, var(--surface) 38%, transparent) 12%, color-mix(in srgb, var(--surface) 38%, transparent) 88%, transparent 100%)",
      }}
    >
      <Container className="relative z-[var(--z-content)] flex flex-col gap-12 lg:gap-16">
        <ScrollReveal>
          <SectionHeading
            eyebrow="Selected Work"
            title="Projects built for"
            italicAccent="real people"
            description="Public platforms, cultural portals, digital safety tools, and applied ML products arranged along an asymmetrical constellation gallery."
          />
        </ScrollReveal>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-x-10 lg:gap-y-16">
          {projects.map((project, index) => (
            <ProjectShowcaseCard
              key={project.id}
              project={project}
              spanClass={spanForVariant(project.layoutVariant)}
              index={index}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
