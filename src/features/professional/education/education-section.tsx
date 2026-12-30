import type { EducationRecord } from "@/features/projects/model";
import { Container } from "@/components/shared/container";
import { ScrollReveal } from "@/components/shared/scroll-reveal";

interface EducationSectionProps {
  readonly items: readonly EducationRecord[];
}

export function EducationSection({ items }: EducationSectionProps) {
  if (items.length === 0) return null;

  return (
    <section id="education" className="border-t border-[var(--border)] py-14 md:py-20">
      <Container>
        <ScrollReveal>
          {items.map((edu) => (
            <div
              key={edu.id}
              className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-baseline md:gap-8"
            >
              <div className="md:col-span-3">
                <span className="type-label text-[var(--secondary)]">Education</span>
              </div>
              <div className="flex flex-col gap-2 md:col-span-6">
                <h2 className="type-h3 text-[var(--foreground)]">{edu.degree}</h2>
                <p className="type-lead text-[var(--muted-foreground)]">{edu.institution}</p>
                <p className="type-small text-[var(--muted-foreground)]">
                  {edu.focusAreas.join(" · ")}
                </p>
              </div>
              <div className="flex flex-col gap-1 md:col-span-3 md:items-end md:text-right">
                <span className="font-serif text-2xl italic text-[var(--primary)]">
                  {edu.period}
                </span>
                <span className="font-mono text-xs text-[var(--foreground)]">GPA {edu.gpa}</span>
              </div>
            </div>
          ))}
        </ScrollReveal>
      </Container>
    </section>
  );
}
