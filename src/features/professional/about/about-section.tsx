import type { Profile } from "@/content/profile";
import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { ScrollReveal } from "@/components/shared/scroll-reveal";

interface AboutSectionProps {
  readonly profile: Profile;
}

const FOCUS_PILLARS = [
  {
    id: "web",
    label: "Frontend & Web",
    detail: "React, Angular, TypeScript, Tailwind CSS",
    x: 18,
    y: 24,
  },
  {
    id: "cms",
    label: "CMS & Portals",
    detail: "Laravel MVC, MySQL, structured workflows",
    x: 74,
    y: 18,
  },
  {
    id: "ml",
    label: "Applied ML",
    detail: "TensorFlow, Keras, edge TF.js inference",
    x: 28,
    y: 74,
  },
  { id: "nlp", label: "Legal NLP", detail: "IndoLER & IndoLegalBERT research", x: 80, y: 70 },
] as const;

export function AboutSection({ profile }: AboutSectionProps) {
  return (
    <section
      id="about"
      className="relative scroll-mt-24 overflow-x-clip py-[var(--section-space-mobile)] md:py-[var(--section-space-tablet)] lg:py-[var(--section-space-desktop)]"
    >
      <Container className="relative z-[var(--z-content)]">
        <ScrollReveal>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-14">
            <div className="flex flex-col gap-6 lg:col-span-6">
              <SectionHeading eyebrow="About Me" title="Code with" italicAccent="quiet clarity" />
              <p className="type-lead text-[var(--foreground)]">{profile.aboutLead}</p>
              <blockquote className="border-l border-[var(--decorative-gold)] pl-5 font-serif text-2xl leading-snug italic text-[var(--foreground)] sm:text-[1.7rem]">
                &ldquo;{profile.editorialStatement}&rdquo;
              </blockquote>
              <div className="flex flex-col gap-4 pt-1">
                {profile.aboutParagraphs.map((paragraph, index) => (
                  <p key={index} className="type-body text-[var(--muted-foreground)]">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>

            {/* Personal Constellation mapping actual focus disciplines */}
            <div className="relative lg:col-span-6">
              <div className="relative min-h-[300px] rounded-[var(--radius-xl)] border border-[var(--border)] bg-[var(--surface)]/70 p-6 sm:min-h-[340px] sm:p-8">
                <svg
                  aria-hidden="true"
                  focusable="false"
                  viewBox="0 0 100 100"
                  preserveAspectRatio="none"
                  className="pointer-events-none absolute inset-0 h-full w-full"
                >
                  <path
                    d="M 18 24 L 74 18 L 80 70 L 28 74 Z"
                    stroke="var(--decorative-line)"
                    strokeWidth="0.45"
                    fill="none"
                  />
                  <path
                    d="M 18 24 L 80 70"
                    stroke="var(--decorative-line-soft)"
                    strokeWidth="0.35"
                    strokeDasharray="1.8 2"
                    fill="none"
                  />
                </svg>

                <div className="relative z-10 grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-y-16">
                  {FOCUS_PILLARS.map((pillar, idx) => (
                    <div
                      key={pillar.id}
                      className={`flex flex-col gap-1.5 ${idx === 1 ? "sm:pt-2" : ""} ${idx === 2 ? "sm:pl-4" : ""} ${idx === 3 ? "sm:pt-4" : ""}`}
                    >
                      <div className="flex items-center gap-2.5">
                        <span
                          aria-hidden="true"
                          className={`inline-block rotate-45 ${
                            idx === 0 || idx === 3
                              ? "h-2.5 w-2.5 bg-[var(--decorative-node)]"
                              : "h-2 w-2 bg-[var(--secondary)]"
                          }`}
                        />
                        <h3 className="type-h4 text-[var(--foreground)]">{pillar.label}</h3>
                      </div>
                      <p className="type-small pl-5 text-[var(--muted-foreground)]">
                        {pillar.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </Container>
    </section>
  );
}
