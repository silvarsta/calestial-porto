"use client";

import { useEffect, useRef, useState } from "react";
import type {
  CertificationRecord,
  EducationRecord,
  ExperienceRecord,
} from "@/features/projects/model";
import { Container } from "@/components/shared/container";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { FourPointStar } from "@/components/celestial/celestial-primitives";

interface JourneySectionProps {
  readonly experiences: readonly ExperienceRecord[];
  readonly education: readonly EducationRecord[];
  readonly certifications: readonly CertificationRecord[];
}

export function JourneySection({ experiences, education, certifications }: JourneySectionProps) {
  const [openId, setOpenId] = useState<string | null>(experiences[0]?.id ?? null);
  const listRef = useRef<HTMLDivElement>(null);
  const lightDotRef = useRef<HTMLSpanElement>(null);

  // Subtle scroll-linked light marker travelling along the left Celestial Journey spine
  useEffect(() => {
    const listEl = listRef.current;
    const dotEl = lightDotRef.current;
    if (!listEl || !dotEl) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const update = () => {
      const rect = listEl.getBoundingClientRect();
      const vh = window.innerHeight;
      const progress = Math.min(1, Math.max(0, (vh * 0.55 - rect.top) / Math.max(1, rect.height)));
      dotEl.style.top = `${(progress * 100).toFixed(1)}%`;
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <section
      id="experience"
      className="relative scroll-mt-24 overflow-x-clip py-[var(--section-space-mobile)] md:py-[var(--section-space-tablet)] lg:py-[var(--section-space-desktop)]"
    >
      {/* Subtle cropped orbital arc in right margin */}
      <svg
        aria-hidden="true"
        focusable="false"
        viewBox="0 0 280 420"
        fill="none"
        className="pointer-events-none absolute top-12 right-0 hidden h-[360px] w-[220px] opacity-40 lg:block"
      >
        <path
          d="M 280 20 A 220 200 0 0 0 110 400"
          stroke="var(--decorative-line-soft)"
          strokeWidth="1"
          strokeDasharray="4 7"
        />
      </svg>

      <Container className="relative z-[var(--z-content)] flex flex-col gap-12">
        <ScrollReveal>
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div className="flex flex-col gap-2.5">
              <span className="type-label text-[var(--secondary)]">Trajectory</span>
              <h2 className="type-h2 text-[var(--foreground)]">
                Experience &amp; <span className="type-italic-accent">Education</span>
              </h2>
            </div>
            <p className="type-small max-w-[44ch] text-[var(--muted-foreground)]">
              Internships, applied machine learning cohorts, teaching assistance, and academic
              foundations indexed chronologically.
            </p>
          </div>
        </ScrollReveal>

        {/* Compact Editorial Experience Index with left Celestial Journey line */}
        <div ref={listRef} className="relative pl-7 sm:pl-9">
          {/* Vertical thin champagne spine */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-3 bottom-3 left-[7px] w-px bg-gradient-to-b from-[var(--decorative-line-soft)] via-[var(--decorative-line-strong)] to-[var(--decorative-line-soft)]"
          />

          {/* Scroll-linked traveling glow dot */}
          <span
            ref={lightDotRef}
            aria-hidden="true"
            className="pointer-events-none absolute left-[4px] h-[7px] w-[7px] -translate-y-1/2 rounded-full bg-[var(--decorative-gold)] shadow-[0_0_10px_var(--decorative-node-glow)] transition-[top] duration-150"
            style={{ top: "0%" }}
          />

          <div className="divide-y divide-[var(--border)] border-t border-b border-[var(--border)]">
            {experiences.map((exp) => {
              const isOpen = openId === exp.id;
              const panelId = `exp-panel-${exp.id}`;

              return (
                <article key={exp.id} className="relative py-5 sm:py-6">
                  {/* Star marker on left journey line */}
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute top-7 -left-[28px] flex h-3.5 w-3.5 items-center justify-center transition-transform duration-200 sm:-left-[36px] ${
                      isOpen
                        ? "scale-125 text-[var(--decorative-gold)]"
                        : "scale-95 text-[var(--muted-foreground)] opacity-55"
                    }`}
                  >
                    <FourPointStar size={12} />
                  </span>

                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenId(isOpen ? null : exp.id)}
                    className="group grid w-full grid-cols-1 items-baseline gap-2 text-left lg:grid-cols-[20%_58%_22%] lg:gap-4"
                  >
                    <span className="font-mono text-xs tracking-wide text-[var(--secondary)]">
                      {exp.period}
                    </span>

                    <div className="flex flex-col gap-0.5">
                      <h3 className="font-serif text-2xl leading-snug text-[var(--foreground)] transition-colors group-hover:text-[var(--primary)] sm:text-[1.75rem]">
                        {exp.role}
                      </h3>
                      <p className="type-small text-[var(--muted-foreground)]">
                        {exp.organization}
                      </p>
                    </div>

                    <div className="flex items-center justify-start pt-1 lg:justify-end lg:pt-0">
                      <span className="type-caption inline-flex items-center gap-2 text-[var(--primary)]">
                        <span>{isOpen ? "Hide Details" : "View Details"}</span>
                        <span aria-hidden="true" className="font-mono text-base leading-none">
                          {isOpen ? "−" : "+"}
                        </span>
                      </span>
                    </div>
                  </button>

                  {isOpen ? (
                    <div
                      id={panelId}
                      className="motion-reveal mt-4 grid grid-cols-1 gap-4 pt-3 lg:grid-cols-[20%_58%_22%] lg:gap-4"
                    >
                      <div className="hidden lg:block" />
                      <div className="flex flex-col gap-3.5 lg:col-span-2">
                        <p className="type-body text-[var(--muted-foreground)]">{exp.summary}</p>
                        <ul className="list-disc space-y-1.5 pl-5">
                          {exp.contributions.map((item) => (
                            <li key={item} className="type-small text-[var(--foreground)]">
                              {item}
                            </li>
                          ))}
                        </ul>
                        {exp.skillIds.length > 0 ? (
                          <p className="font-mono text-xs text-[var(--secondary)]">
                            {exp.skillIds.join(" · ")}
                          </p>
                        ) : null}
                      </div>
                    </div>
                  ) : null}
                </article>
              );
            })}
          </div>
        </div>

        {/* Integrated Education & Certifications Editorial Footer Row */}
        <div
          id="education"
          className="grid grid-cols-1 gap-8 border-t border-[var(--border)] pt-8 lg:grid-cols-12 lg:gap-12"
        >
          {education.map((edu) => (
            <div key={edu.id} className="flex flex-col gap-2.5 lg:col-span-6">
              <div className="flex items-center gap-2">
                <FourPointStar size={11} className="text-[var(--decorative-gold)]" />
                <span className="type-label text-[var(--secondary)]">Education</span>
              </div>
              <h3 className="type-h3 text-[var(--foreground)]">{edu.degree}</h3>
              <p className="type-small text-[var(--muted-foreground)]">
                {edu.institution} · {edu.period}
              </p>
              <p className="font-serif text-xl italic text-[var(--primary)]">GPA {edu.gpa}</p>
              <p className="type-caption text-[var(--muted-foreground)]">
                {edu.focusAreas.join(" · ")}
              </p>
            </div>
          ))}

          {certifications.length > 0 ? (
            <div className="flex flex-col gap-3 lg:col-span-6">
              <div className="flex items-center gap-2">
                <FourPointStar size={11} className="text-[var(--decorative-gold)]" />
                <span className="type-label text-[var(--secondary)]">Certifications</span>
              </div>
              <ul className="divide-y divide-[var(--border)] border-t border-[var(--border)]">
                {certifications.map((cert) => (
                  <li
                    key={cert.id}
                    className="flex flex-col gap-0.5 py-2.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
                  >
                    <span className="type-small font-medium text-[var(--foreground)]">
                      {cert.title}
                    </span>
                    <span className="type-caption shrink-0 text-[var(--muted-foreground)]">
                      {cert.issuer}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
