import type { Profile } from "@/content/profile";
import type { EducationRecord } from "@/features/projects/model";
import { Container } from "@/components/shared/container";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { TextLink } from "@/components/ui/text-link";
import { CelestialAstrolabe } from "@/components/celestial/celestial-astrolabe";
import { FourPointStar } from "@/components/celestial/celestial-primitives";

interface AboutSectionProps {
  readonly profile: Profile;
  readonly education: readonly EducationRecord[];
}

export function AboutSection({ profile, education }: AboutSectionProps) {
  const primaryEdu = education[0];

  const profileRows = [
    {
      label: "Education",
      value: primaryEdu
        ? `${primaryEdu.degree}, ${primaryEdu.institution}`
        : "Informatics Engineering",
      meta: primaryEdu ? `${primaryEdu.period} · GPA ${primaryEdu.gpa}` : undefined,
    },
    {
      label: "Location",
      value: profile.location,
    },
    {
      label: "Current Focus",
      value: "Frontend Architecture, Full-Stack Web & Applied Legal NLP",
    },
    {
      label: "Interests",
      value: primaryEdu
        ? primaryEdu.focusAreas.join(" · ")
        : "Web Development · Software Engineering · Machine Learning · NLP",
    },
  ];

  return (
    <section
      id="about"
      className="relative scroll-mt-24 overflow-x-clip py-[var(--section-space-mobile)] md:py-[var(--section-space-tablet)] lg:py-[var(--section-space-desktop)]"
    >
      <Container className="relative z-[var(--z-content)]">
        <ScrollReveal>
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Left 55% (7 cols): Personal Editorial Narrative */}
            <div className="flex flex-col gap-6 lg:col-span-7">
              <div className="flex flex-col gap-2.5">
                <span className="type-label text-[var(--secondary)]">About Me</span>
                <h2 className="type-h2 text-[var(--foreground)]">
                  Code with <span className="type-italic-accent">quiet clarity</span>
                </h2>
              </div>

              <p className="type-lead text-[var(--foreground)]">{profile.aboutLead}</p>

              <div className="flex flex-col gap-4">
                <p className="type-body text-[var(--muted-foreground)]">
                  My core work centers on{" "}
                  <span className="font-serif text-[1.15em] italic text-[var(--primary)]">
                    frontend architecture
                  </span>{" "}
                  and full-stack web development using React, Angular, Laravel, TypeScript, and SQL.
                  I care about clear hierarchy, responsive behavior across devices, and maintainable
                  component boundaries.
                </p>
                <p className="type-body text-[var(--muted-foreground)]">
                  Alongside web engineering, I bring practical background in{" "}
                  <span className="font-serif text-[1.15em] italic text-[var(--primary)]">
                    Machine Learning &amp; NLP
                  </span>{" "}
                  through Bangkit Academy and undergraduate legal NLP research, bridging data-driven
                  models with interfaces people can actually use.
                </p>
              </div>

              <blockquote className="border-l border-[var(--decorative-gold)] pl-5 font-serif text-xl leading-snug italic text-[var(--foreground)] sm:text-2xl">
                &ldquo;{profile.editorialStatement}&rdquo;
              </blockquote>

              <div className="flex flex-wrap items-center gap-6 pt-1">
                <TextLink href={profile.cvPath} external>
                  View Full Resume
                </TextLink>
                <TextLink href="#contact">Get in Touch</TextLink>
              </div>
            </div>

            {/* Right 45% (5 cols): Editorial Profile Composition framed by Celestial Astrolabe */}
            <div className="relative lg:col-span-5">
              {/* Detailed SVG Celestial Astrolabe behind profile index */}
              <CelestialAstrolabe className="absolute -top-16 -right-16 h-[340px] w-[340px] opacity-40 sm:h-[400px] sm:w-[400px] lg:-top-20 lg:-right-20 lg:opacity-45" />

              <div className="relative z-10 border-t border-b border-[var(--border)] py-2">
                <dl className="divide-y divide-[var(--border)]">
                  {profileRows.map((row) => (
                    <div key={row.label} className="flex flex-col gap-1.5 py-5">
                      <dt className="flex items-center gap-2">
                        <FourPointStar
                          size={10}
                          className="shrink-0 text-[var(--decorative-gold)]"
                        />
                        <span className="type-label text-[var(--secondary)]">{row.label}</span>
                      </dt>
                      <dd className="pl-[18px] text-[var(--foreground)]">
                        <p className="type-small font-medium">{row.value}</p>
                        {row.meta ? (
                          <p className="mt-0.5 font-mono text-xs text-[var(--muted-foreground)]">
                            {row.meta}
                          </p>
                        ) : null}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </Container>
    </section>
  );
}
