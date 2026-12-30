import type { Profile } from "@/content/profile";
import type { SocialLinkRecord } from "@/features/projects/model";
import { Container } from "@/components/shared/container";
import { buttonClasses } from "@/components/ui/button";
import { TextLink } from "@/components/ui/text-link";
import { AuroraBackground } from "@/components/celestial/aurora-background";
import { CelestialPortrait } from "@/components/celestial/celestial-portrait";

interface HeroSectionProps {
  readonly profile: Profile;
  readonly socialLinks: readonly SocialLinkRecord[];
}

export function HeroSection({ profile, socialLinks }: HeroSectionProps) {
  return (
    <section id="top" className="relative overflow-x-clip pt-24 pb-0 sm:pt-28 md:pt-32 lg:pt-36">
      <AuroraBackground fade="bottom" />

      <Container className="relative z-[var(--z-content)]">
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12 lg:gap-6">
          {/* Editorial typography column (~55% / 7 cols) */}
          <div className="motion-reveal flex flex-col gap-5 pb-4 lg:col-span-7 lg:gap-6 lg:pb-20">
            <p className="type-label text-[var(--secondary)]">
              {profile.greeting} · {profile.location}
            </p>

            <h1 className="type-display text-[var(--foreground)]">
              <span className="block">{profile.firstName}</span>
              <span className="type-italic-accent block sm:pl-[0.45em]">{profile.lastName}</span>
            </h1>

            <p className="type-h4 text-[var(--secondary)]">{profile.role}</p>

            <p className="type-lead text-[var(--muted-foreground)]">{profile.valueProposition}</p>

            <div className="flex flex-wrap items-center gap-3 pt-2 sm:gap-4">
              <a href="#projects" className={buttonClasses("primary")}>
                View Projects
              </a>
              <a
                href={profile.cvPath}
                download={profile.cvFileName}
                className={buttonClasses("secondary")}
              >
                Download CV
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-1 pt-2">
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

          {/* Editorial Celestial Portrait (~45% / 5 cols) */}
          <div className="-mb-px flex items-end justify-center lg:col-span-5 lg:justify-end">
            <CelestialPortrait image={profile.portrait} />
          </div>
        </div>
      </Container>
    </section>
  );
}
