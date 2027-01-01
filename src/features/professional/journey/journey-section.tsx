"use client";

import { useState } from "react";
import type {
  CertificationRecord,
  EducationRecord,
  ExperienceRecord,
} from "@/features/projects/model";
import { Container } from "@/components/shared/container";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { FourPointStar } from "@/components/celestial/celestial-primitives";
import { CelestialCompass } from "@/components/celestial/celestial-compass";

interface JourneySectionProps {
  readonly experiences: readonly ExperienceRecord[];
  readonly education: readonly EducationRecord[];
  readonly certifications: readonly CertificationRecord[];
}

export function JourneySection({ experiences, education, certifications }: JourneySectionProps) {
  const [openId, setOpenId] = useState<string | null>(experiences[0]?.id ?? null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const handleToggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="experience" className="relative scroll-mt-24 py-6 md:py-8 lg:py-10">
      <Container className="relative z-[var(--z-content)]">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-14">
          {/* Left Column (~38%): Editorial Introduction + Interactive Celestial Compass (sticky on desktop) */}
          <div className="flex flex-col gap-6 lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
            <ScrollReveal>
              <div className="flex flex-col gap-3">
                <span className="type-label text-[var(--secondary)]">
                  A Journey Written in Stars
                </span>
                <h2 className="type-h2 text-[var(--foreground)]">
                  Experience &amp; <span className="type-italic-accent">Education</span>
                </h2>
                <p className="type-small max-w-[38ch] text-[var(--muted-foreground)]">
                  Internships, machine learning cohorts, teaching assistance, and academic
                  foundations charting a steady engineering trajectory.
                </p>
              </div>
            </ScrollReveal>

            <div className="flex justify-center pt-1 lg:justify-start">
              <CelestialCompass
                experiences={experiences}
                activeId={openId}
                hoveredId={hoveredId}
                onSelectExperience={(id) => setOpenId(id)}
                className="w-full max-w-[260px] sm:max-w-[300px] lg:max-w-[340px]"
              />
            </div>
          </div>

          {/* Right Column (~62%): Chronological Experience List + Education + Certifications */}
          <div className="flex flex-col gap-12 lg:col-span-7">
            {/* Professional Experience */}
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-2">
                <FourPointStar size={11} className="text-[var(--decorative-gold)]" />
                <span className="type-label text-[var(--secondary)]">Professional Experience</span>
              </div>

              <div className="relative pl-7 sm:pl-9">
                {/* Continuous thin vertical golden journey spine */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-5 bottom-5 left-[9px] w-px bg-gradient-to-b from-[var(--decorative-line-soft)] via-[var(--decorative-line-strong)] to-[var(--decorative-line-soft)]"
                />

                <div className="divide-y divide-[var(--border)] border-t border-b border-[var(--border)]">
                  {experiences.map((exp) => {
                    const isOpen = openId === exp.id;
                    const panelId = `exp-panel-${exp.id}`;

                    return (
                      <article
                        key={exp.id}
                        onMouseEnter={() => setHoveredId(exp.id)}
                        onMouseLeave={() => setHoveredId((prev) => (prev === exp.id ? null : prev))}
                        className="relative py-5 sm:py-6"
                      >
                        {/* Minimalist celestial spine marker (active 4-point star vs inactive circle) */}
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute top-7 -left-[28px] flex h-5 w-5 items-center justify-center rounded-full bg-[var(--background)] sm:-left-[36px]"
                        >
                          {isOpen ? (
                            <FourPointStar
                              size={13}
                              className="text-[var(--primary)] drop-shadow-[0_0_6px_var(--decorative-node-glow)]"
                            />
                          ) : (
                            <span className="h-2 w-2 rounded-full border border-[var(--decorative-gold)] bg-[var(--surface-elevated)]" />
                          )}
                        </span>

                        <button
                          type="button"
                          aria-expanded={isOpen}
                          aria-controls={panelId}
                          onFocus={() => setHoveredId(exp.id)}
                          onBlur={() => setHoveredId((prev) => (prev === exp.id ? null : prev))}
                          onClick={() => handleToggle(exp.id)}
                          className="group flex w-full flex-col gap-1.5 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--focus-ring)]"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="font-mono text-xs tracking-wide text-[var(--secondary)]">
                              {exp.period}
                            </span>
                            <span className="type-caption inline-flex items-center gap-1.5 text-[var(--primary)]">
                              <span>{isOpen ? "Hide Details" : "View Details"}</span>
                              <span
                                aria-hidden="true"
                                className="font-mono text-sm leading-none transition-transform duration-250"
                              >
                                {isOpen ? "−" : "+"}
                              </span>
                            </span>
                          </div>

                          <h3
                            className={`font-serif text-[1.45rem] leading-snug transition-colors sm:text-[1.72rem] ${
                              isOpen
                                ? "text-[var(--primary)]"
                                : "text-[var(--foreground)] group-hover:text-[var(--primary)]"
                            }`}
                          >
                            {exp.role}
                          </h3>
                          <p className="type-small text-[var(--muted-foreground)]">
                            {exp.organization}
                          </p>
                        </button>

                        {isOpen ? (
                          <div id={panelId} className="motion-reveal mt-4 flex flex-col gap-3.5">
                            <p className="type-body text-[var(--muted-foreground)]">
                              {exp.summary}
                            </p>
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
                        ) : null}
                      </article>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Integrated Education Band */}
            {education.length > 0 ? (
              <div
                id="education"
                className="flex flex-col gap-4 border-t border-[var(--border)] pt-8"
              >
                <div className="flex items-center gap-2">
                  <FourPointStar size={11} className="text-[var(--decorative-gold)]" />
                  <span className="type-label text-[var(--secondary)]">Education</span>
                </div>

                {education.map((edu) => (
                  <div key={edu.id} className="flex flex-col gap-2">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-serif text-2xl text-[var(--foreground)] sm:text-[1.65rem]">
                        {edu.degree}
                      </h3>
                      <span className="font-mono text-xs text-[var(--secondary)]">
                        {edu.period}
                      </span>
                    </div>
                    <p className="type-small text-[var(--muted-foreground)]">
                      {edu.institution} ·{" "}
                      <span className="font-serif text-base italic text-[var(--primary)]">
                        GPA {edu.gpa}
                      </span>
                    </p>
                    <p className="type-caption text-[var(--muted-foreground)]">
                      {edu.focusAreas.join(" · ")}
                    </p>
                  </div>
                ))}
              </div>
            ) : null}

            {/* Integrated Certifications List */}
            {certifications.length > 0 ? (
              <div className="flex flex-col gap-3 border-t border-[var(--border)] pt-8">
                <div className="flex items-center gap-2">
                  <FourPointStar size={11} className="text-[var(--decorative-gold)]" />
                  <span className="type-label text-[var(--secondary)]">Certifications</span>
                </div>
                <ul className="divide-y divide-[var(--border)] border-t border-b border-[var(--border)]">
                  {certifications.map((cert) => (
                    <li
                      key={cert.id}
                      className="flex flex-col gap-0.5 py-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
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
        </div>
      </Container>
    </section>
  );
}
