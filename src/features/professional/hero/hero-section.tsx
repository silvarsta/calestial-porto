import type { Profile } from "@/content/profile";
import type { SocialLinkRecord } from "@/features/projects/model";
import { Container } from "@/components/shared/container";
import { buttonClasses } from "@/components/ui/button";
import { FourPointStar } from "@/components/celestial/celestial-primitives";
import { AstronomicalStarMap } from "@/components/celestial/astronomical-star-map";
import { HeroCelestialStage } from "./hero-celestial-stage";
import { HeroLocalTime } from "./hero-local-time";

interface HeroSectionProps {
  readonly profile: Profile;
  readonly socialLinks: readonly SocialLinkRecord[];
}

function SocialGlyph({ kind }: { readonly kind: SocialLinkRecord["kind"] }) {
  switch (kind) {
    case "github":
      return (
        <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4 shrink-0" aria-hidden="true">
          <path
            d="M10 2.5a7.5 7.5 0 0 0-2.37 14.62c.38.07.52-.16.52-.36v-1.28c-2.1.46-2.55-.9-2.55-.9-.35-.88-.84-1.12-.84-1.12-.69-.47.05-.46.05-.46.76.05 1.16.78 1.16.78.68 1.16 1.78.83 2.21.63.07-.49.26-.83.48-1.02-1.68-.19-3.45-.84-3.45-3.74 0-.83.3-1.5.78-2.03-.08-.19-.34-.96.07-2 0 0 .64-.2 2.08.78a7.2 7.2 0 0 1 3.78 0c1.44-.98 2.08-.78 2.08-.78.41 1.04.15 1.81.07 2 .49.53.78 1.2.78 2.03 0 2.91-1.77 3.55-3.46 3.73.27.24.52.7.52 1.41v2.09c0 .2.14.43.52.36A7.5 7.5 0 0 0 10 2.5Z"
            fill="currentColor"
          />
        </svg>
      );
    case "linkedin":
      return (
        <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4 shrink-0" aria-hidden="true">
          <rect
            x="2.75"
            y="2.75"
            width="14.5"
            height="14.5"
            rx="2.5"
            stroke="currentColor"
            strokeWidth="1.35"
          />
          <path
            d="M6.5 8.5v5M6.5 6.3v.2M9.5 13.5v-5M9.5 10.2c0-1.2.9-1.9 2-1.9 1.2 0 2 .8 2 2.1v3.1"
            stroke="currentColor"
            strokeWidth="1.35"
            strokeLinecap="round"
          />
        </svg>
      );
    case "email":
      return (
        <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4 shrink-0" aria-hidden="true">
          <rect
            x="2.75"
            y="4.5"
            width="14.5"
            height="11"
            rx="2"
            stroke="currentColor"
            strokeWidth="1.35"
          />
          <path
            d="m3.6 6 6.4 4.7L16.4 6"
            stroke="currentColor"
            strokeWidth="1.35"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}

export function HeroSection({ profile, socialLinks }: HeroSectionProps) {
  // Ordered cleanly as GitHub · LinkedIn · Email
  const orderedSocials = [
    ...socialLinks.filter((s) => s.kind === "github"),
    ...socialLinks.filter((s) => s.kind === "linkedin"),
    ...socialLinks.filter((s) => s.kind === "email"),
  ];

  return (
    <section id="top" className="relative overflow-x-clip pt-20 pb-0 sm:pt-24 md:pt-28 lg:pt-28">
      <Container className="relative z-[var(--z-content)]">
        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Left ~52% (6 cols): Editorial Typography Hierarchy */}
          <div className="relative z-30 flex flex-col lg:col-span-6 lg:pb-4">
            {/* 1. Web Developer Eyebrow with thin horizontal line & diamond accent */}
            <div className="motion-reveal flex items-center gap-3">
              <span
                aria-hidden="true"
                className="h-px w-8 bg-gradient-to-r from-[var(--decorative-gold)] to-[var(--decorative-line)]"
              />
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rotate-45 bg-[var(--decorative-gold)]"
              />
              <p className="type-label text-[var(--secondary)]">{profile.role}</p>
            </div>

            {/* 2. Two-Line Editorial Full Name (Silvana Regular + indented Ovarista Italic + Star) */}
            <h1 className="motion-reveal-delay-1 mt-4 flex flex-col font-serif text-[clamp(3.6rem,8.4vw,7.5rem)] leading-[0.94] tracking-[-0.028em] sm:mt-5">
              <span className="text-[var(--foreground)]">{profile.firstName}</span>
              <span className="inline-flex items-start gap-2 pl-7 text-[var(--primary)] italic sm:pl-12 lg:pl-16">
                <span>{profile.lastName}</span>
                <FourPointStar
                  size={15}
                  className="motion-twinkle-a mt-2 shrink-0 text-[var(--decorative-gold)] opacity-90 sm:mt-3"
                />
              </span>
            </h1>

            {/* Mobile-only portrait placement right below name so artwork & CTA stay balanced */}
            <div className="my-4 lg:hidden">
              <HeroCelestialStage portrait={profile.portrait} />
            </div>

            {/* 3. Personal Introduction */}
            <p className="motion-reveal-delay-2 type-lead mt-4 max-w-[44ch] text-[var(--muted-foreground)] lg:mt-6">
              {profile.valueProposition}
            </p>

            {/* 4. Primary Solid Button + Secondary Editorial Text Link with animated underline */}
            <div className="motion-reveal-delay-3 mt-7 flex flex-wrap items-center gap-6 sm:gap-7">
              <a
                href="#work"
                className={buttonClasses(
                  "primary",
                  "group min-h-12 rounded-[12px] px-6 transition-[transform,background-color,box-shadow] duration-250 hover:-translate-y-0.5"
                )}
              >
                <span>Explore My Work</span>
                <span
                  aria-hidden="true"
                  className="text-sm leading-none transition-transform duration-250 group-hover:translate-y-0.5"
                >
                  &darr;
                </span>
              </a>

              <a
                href={profile.cvPath}
                target="_blank"
                rel="noopener noreferrer"
                className="group type-button relative inline-flex min-h-11 items-center gap-1.5 text-[var(--foreground)] transition-colors hover:text-[var(--primary)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--focus-ring)]"
              >
                <span>View Resume</span>
                <span
                  aria-hidden="true"
                  className="text-xs leading-none transition-transform duration-250 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                >
                  &#8599;
                </span>
                <span
                  aria-hidden="true"
                  className="absolute right-0 bottom-1.5 left-0 h-px origin-left scale-x-100 bg-[var(--border-strong)] transition-[transform,background-color] duration-300 group-hover:bg-[var(--primary)]"
                />
              </a>
            </div>

            {/* 5. Social Links (Icon + Label, Thin Vertical Dividers, No Permanent Underline) */}
            <div className="motion-reveal-delay-3 mt-7 flex flex-wrap items-center gap-y-2">
              {orderedSocials.map((link, idx) => {
                const isExternal = link.kind !== "email";
                return (
                  <div key={link.id} className="inline-flex items-center">
                    {idx > 0 ? (
                      <span
                        aria-hidden="true"
                        className="mx-3.5 h-3.5 w-px bg-[var(--border-strong)]/60 sm:mx-4"
                      />
                    ) : null}
                    <a
                      href={link.href}
                      target={isExternal ? "_blank" : undefined}
                      rel={isExternal ? "noopener noreferrer" : undefined}
                      className="group type-caption inline-flex min-h-10 items-center gap-2 text-[var(--muted-foreground)] transition-colors hover:text-[var(--primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
                    >
                      <SocialGlyph kind={link.kind} />
                      <span>{link.label}</span>
                    </a>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right ~48% (6 cols): Desktop Celestial Portrait + Flowing Organza Silk Stage */}
          <div className="relative hidden lg:col-span-6 lg:block">
            <HeroCelestialStage portrait={profile.portrait} />
          </div>
        </div>

        {/* Hero Bottom Minimal Editorial Strip */}
        <div className="relative z-30 mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border)]/65 pt-4 lg:mt-4">
          <span className="font-mono text-[11px] tracking-[0.14em] uppercase text-[var(--muted-foreground)]">
            Malang, Indonesia
          </span>

          <a
            href="#work"
            className="group inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.14em] uppercase text-[var(--muted-foreground)] transition-colors hover:text-[var(--primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
          >
            <span>Scroll to explore</span>
            <span
              aria-hidden="true"
              className="relative inline-flex h-4 w-2 items-center justify-center overflow-hidden"
            >
              <span className="h-3.5 w-px bg-gradient-to-b from-transparent via-[var(--decorative-gold)] to-[var(--primary)] transition-transform duration-300 group-hover:translate-y-0.5" />
            </span>
          </a>

          <HeroLocalTime />
        </div>
      </Container>

      {/* Astronomical Horizon + Golden Celestial Navigation Trail into Selected Work */}
      <AstronomicalStarMap />
    </section>
  );
}
