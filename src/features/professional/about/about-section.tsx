import type { Profile } from "@/content/profile";
import type { EducationRecord } from "@/features/projects/model";
import { Container } from "@/components/shared/container";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { TextLink } from "@/components/ui/text-link";
import { FourPointStar } from "@/components/celestial/celestial-primitives";
import { StellarHourglass } from "@/components/celestial/stellar-hourglass";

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
      className="relative scroll-mt-24 overflow-x-clip pt-6 pb-6 md:pt-8 md:pb-8 lg:pt-10 lg:pb-10"
    >
      <Container className="relative z-[var(--z-content)]">
        <ScrollReveal>
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Left (~52%): Personal Editorial Narrative */}
            <div className="flex max-w-[58ch] flex-col gap-6 lg:col-span-6">
              <div className="flex flex-col gap-2.5">
                <span className="type-label text-[var(--secondary)]">About Me</span>
                <h2 className="type-h2 text-[var(--foreground)]">
                  Code with <span className="type-italic-accent">quiet clarity.</span>
                </h2>
              </div>

              <p className="type-lead leading-[1.68] text-[var(--foreground)]">
                {profile.aboutLead}
              </p>

              <div className="flex flex-col gap-4 leading-[1.72]">
                <p className="type-body text-[var(--muted-foreground)]">
                  My work centers on{" "}
                  <span className="font-serif text-[1.14em] italic text-[var(--primary)]">
                    frontend architecture
                  </span>{" "}
                  and full-stack web engineering—shaping structured platforms, responsive
                  interfaces, and maintainable component boundaries that hold up over time.
                </p>
                <p className="type-body text-[var(--muted-foreground)]">
                  Beyond web systems, I explore{" "}
                  <span className="font-serif text-[1.14em] italic text-[var(--primary)]">
                    Machine Learning &amp; NLP
                  </span>{" "}
                  through Bangkit Academy and undergraduate legal text research, bridging analytical
                  models with interfaces people can use effortlessly.
                </p>
              </div>

              <blockquote className="relative my-1 border-l border-[var(--decorative-gold)] pl-5">
                <FourPointStar
                  size={10}
                  className="mb-2 text-[var(--decorative-gold)] opacity-85"
                />
                <p className="font-serif text-xl leading-[1.45] italic text-[var(--foreground)] sm:text-[1.45rem]">
                  &ldquo;{profile.editorialStatement}&rdquo;
                </p>
              </blockquote>

              <div className="flex flex-wrap items-center gap-7 pt-1">
                <TextLink href={profile.cvPath} external>
                  View Resume
                </TextLink>
                <TextLink href="#contact">Get in Touch</TextLink>
              </div>
            </div>

            {/* Right (~48%): Stellar Hourglass Illustration + Editorial Profile Index */}
            <div className="relative flex flex-col gap-7 lg:col-span-6">
              <div className="relative flex justify-center">
                <StellarHourglass className="w-full max-w-[300px] sm:max-w-[344px]" />
              </div>

              <div className="relative z-10 border-t border-b border-[var(--border)] py-1">
                <dl className="grid grid-cols-1 divide-y divide-[var(--border)] sm:grid-cols-2 sm:gap-x-7 sm:divide-y-0">
                  {profileRows.map((row, idx) => (
                    <div
                      key={row.label}
                      className={`flex flex-col gap-1.5 py-4 ${
                        idx >= 2 ? "sm:border-t sm:border-[var(--border)]" : ""
                      }`}
                    >
                      <dt className="flex items-center gap-2">
                        <FourPointStar
                          size={9}
                          className="shrink-0 text-[var(--decorative-gold)]"
                        />
                        <span className="type-label text-[var(--secondary)]">{row.label}</span>
                      </dt>
                      <dd className="pl-[17px] text-[var(--foreground)]">
                        <p className="text-[0.94rem] leading-[1.52] font-medium">{row.value}</p>
                        {row.meta ? (
                          <p className="mt-1 font-mono text-[0.78rem] text-[var(--muted-foreground)]">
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
