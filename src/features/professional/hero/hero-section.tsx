import type { Profile } from "@/content/profile";
import type { SocialLinkRecord } from "@/features/projects/model";
import { Container } from "@/components/shared/container";
import { buttonClasses } from "@/components/ui/button";
import { TextLink } from "@/components/ui/text-link";
import { FourPointStar } from "@/components/celestial/celestial-primitives";
import { AstronomicalStarMap } from "@/components/celestial/astronomical-star-map";
import { HeroCelestialStage } from "./hero-celestial-stage";

interface HeroSectionProps {
  readonly profile: Profile;
  readonly socialLinks: readonly SocialLinkRecord[];
}

export function HeroSection({ profile, socialLinks }: HeroSectionProps) {
  return (
    <section id="top" className="relative overflow-x-clip pt-24 pb-0 sm:pt-28 md:pt-32 lg:pt-34">
      <Container className="relative z-[var(--z-content)]">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left ~48% (6 cols): Rebalanced Single-Line Silvana Wordmark & Editorial Intro */}
          <div className="relative z-30 flex flex-col lg:col-span-6 lg:pb-6">
            <p className="motion-reveal type-label inline-flex items-center gap-2 text-[var(--secondary)]">
              <FourPointStar size={9} className="shrink-0 text-[var(--decorative-gold)]" />
              <span>Based in Malang, Indonesia</span>
            </p>

            <h1 className="motion-reveal-delay-1 mt-4 inline-flex items-start gap-2 sm:mt-5">
              <span className="type-hero-wordmark">{profile.firstName}</span>
              <FourPointStar
                size={16}
                className="motion-twinkle-a mt-2 shrink-0 text-[var(--decorative-gold)] opacity-85 sm:mt-3"
              />
            </h1>

            <p className="motion-reveal-delay-2 type-h4 mt-5 text-[var(--secondary)] sm:mt-6">
              {profile.role}
            </p>

            <p className="motion-reveal-delay-2 type-lead mt-3.5 max-w-[46ch] text-[var(--muted-foreground)]">
              I build thoughtful web experiences, from responsive interfaces and structured CMS
              platforms to applications powered by machine learning and NLP.
            </p>

            <div className="motion-reveal-delay-3 mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
              <a href="#work" className={buttonClasses("primary", "rounded-full px-6")}>
                <span>Explore My Work</span>
                <span aria-hidden="true" className="text-sm leading-none">
                  &darr;
                </span>
              </a>
              <a
                href={profile.cvPath}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonClasses("secondary", "rounded-full px-6")}
              >
                <span>View Resume</span>
                <span aria-hidden="true" className="text-sm leading-none">
                  &#8599;
                </span>
              </a>
            </div>

            <div className="motion-reveal-delay-3 mt-8 flex flex-wrap items-center gap-x-6 gap-y-1">
              {socialLinks.map((link) => (
                <TextLink
                  key={link.id}
                  href={link.href}
                  external={link.kind !== "email"}
                  className="text-sm"
                >
                  {link.label}
                </TextLink>
              ))}
            </div>
          </div>

          {/* Right ~52% (6 cols): Refined Celestial Portrait, Soft Halo & Minimalist Orbit */}
          <div className="relative lg:col-span-6">
            <HeroCelestialStage portrait={profile.portrait} />
          </div>
        </div>
      </Container>

      {/* Astronomical Horizon + Golden Celestial Navigation Trail into Selected Work */}
      <AstronomicalStarMap />
    </section>
  );
}
