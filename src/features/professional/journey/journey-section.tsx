import type { EducationRecord, ExperienceRecord } from "@/features/projects/model";
import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { ScrollReveal } from "@/components/shared/scroll-reveal";

interface JourneySectionProps {
  readonly experiences: readonly ExperienceRecord[];
  readonly education: readonly EducationRecord[];
}

export function JourneySection({ experiences, education }: JourneySectionProps) {
  return (
    <section
      id="journey"
      className="relative scroll-mt-24 overflow-x-clip py-[var(--section-space-mobile)] md:py-[var(--section-space-tablet)] lg:py-[var(--section-space-desktop)]"
      style={{
        backgroundImage:
          "linear-gradient(to bottom, transparent 0%, color-mix(in srgb, var(--surface) 36%, transparent) 14%, color-mix(in srgb, var(--surface) 36%, transparent) 86%, transparent 100%)",
      }}
    >
      <Container className="relative z-[var(--z-content)] flex flex-col gap-12 lg:gap-16">
        <ScrollReveal>
          <SectionHeading
            eyebrow="Experience & Education"
            title="Paths across"
            italicAccent="engineering & research"
            description="A continuous constellation of internships, machine learning cohorts, teaching roles, robotics leadership, and academic grounding."
          />
        </ScrollReveal>

        {/* Constellation milestone spine */}
        <div className="relative pl-7 md:pl-0">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-2 bottom-2 left-2 w-px bg-gradient-to-b from-[var(--decorative-line-soft)] via-[var(--decorative-line-strong)] to-[var(--decorative-line)] md:left-1/2 md:-translate-x-1/2"
          />

          <div className="flex flex-col gap-10 lg:gap-14">
            {experiences.map((exp, index) => {
              const isRight = index % 2 === 1;
              return (
                <article
                  key={exp.id}
                  className={`relative md:w-[46%] ${isRight ? "md:ml-auto md:pl-8" : "md:pr-8"}`}
                >
                  {/* Diamond milestone node */}
                  <span
                    aria-hidden="true"
                    className={`absolute top-2 -left-[25px] h-3 w-3 rotate-45 border border-[var(--decorative-node)] bg-[var(--decorative-node)] shadow-[0_0_12px_var(--decorative-node-glow)] md:top-3 ${
                      isRight
                        ? "md:-left-[calc(8.7%+6px)]"
                        : "md:left-auto md:-right-[calc(8.7%+6px)]"
                    }`}
                  />

                  <div className="flex flex-col gap-2.5 border-t border-[var(--border)] pt-5">
                    <span className="font-serif text-2xl italic text-[var(--primary)]">
                      {exp.period}
                    </span>
                    <h3 className="type-h3 text-[var(--foreground)]">{exp.role}</h3>
                    <p className="type-caption text-[var(--secondary)]">{exp.organization}</p>
                    <p className="type-body text-[var(--muted-foreground)]">{exp.summary}</p>
                    <details className="group pt-1">
                      <summary className="type-button inline-flex min-h-11 items-center gap-2 text-[var(--primary)] underline decoration-[var(--decorative-gold)] underline-offset-[6px] hover:text-[var(--foreground)]">
                        <span>View key contributions</span>
                      </summary>
                      <ul className="mt-2.5 list-disc space-y-1.5 pl-5">
                        {exp.contributions.map((item) => (
                          <li key={item} className="type-small text-[var(--foreground)]">
                            {item}
                          </li>
                        ))}
                      </ul>
                    </details>
                    <p className="font-mono text-xs text-[var(--muted-foreground)]">
                      {exp.skillIds.join(" · ")}
                    </p>
                  </div>
                </article>
              );
            })}

            {/* Integrated Education Milestone */}
            {education.map((edu) => (
              <article
                id="education"
                key={edu.id}
                className="relative scroll-mt-24 pt-4 md:mx-auto md:w-[68%] md:text-center"
              >
                <span
                  aria-hidden="true"
                  className="absolute top-6 -left-[26px] h-3.5 w-3.5 rotate-45 border-2 border-[var(--decorative-node)] bg-[var(--background)] md:-top-1 md:left-1/2 md:-translate-x-1/2"
                />
                <div className="flex flex-col gap-2 rounded-[var(--radius-xl)] border border-[var(--border)] bg-[var(--surface-elevated)]/85 p-6 sm:p-8 md:items-center">
                  <span className="type-label text-[var(--secondary)]">Education Milestone</span>
                  <h3 className="type-h3 text-[var(--foreground)]">{edu.degree}</h3>
                  <p className="type-lead text-[var(--muted-foreground)]">{edu.institution}</p>
                  <p className="font-serif text-xl italic text-[var(--primary)]">
                    {edu.period} · GPA {edu.gpa}
                  </p>
                  <p className="type-small text-[var(--muted-foreground)]">
                    {edu.focusAreas.join(" · ")}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
