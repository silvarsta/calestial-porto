import type { CertificationRecord } from "@/features/projects/model";
import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { ScrollReveal } from "@/components/shared/scroll-reveal";

interface CertificationsSectionProps {
  readonly items: readonly CertificationRecord[];
}

export function CertificationsSection({ items }: CertificationsSectionProps) {
  if (items.length === 0) return null;

  return (
    <section id="certifications" className="py-[var(--section-space-mobile)] md:py-24">
      <Container className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <ScrollReveal>
            <SectionHeading
              eyebrow="Certifications"
              title="Verified"
              italicAccent="foundations"
              description="Selected technical specializations supporting web, machine learning, and browser-based AI work."
            />
          </ScrollReveal>
        </div>

        <ul className="divide-y divide-[var(--border)] border-t border-b border-[var(--border)] lg:col-span-7">
          {items.map((cert) => (
            <li
              key={cert.id}
              className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
            >
              <div className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="inline-block h-2 w-2 shrink-0 rotate-45 bg-[var(--decorative-node)]"
                />
                <span className="type-h4 text-[var(--foreground)]">{cert.title}</span>
              </div>
              <span className="type-small shrink-0 pl-5 text-[var(--muted-foreground)] sm:pl-0">
                {cert.issuer}
                {cert.year ? ` · ${cert.year}` : ""}
              </span>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
