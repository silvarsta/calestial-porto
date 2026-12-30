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
    <section
      id="top"
      className="relative overflow-x-clip pt-24 pb-8 sm:pt-28 md:pt-32 lg:pt-36 lg:pb-12"
    >
      <AuroraBackground fade="bottom" />

      <Container className="relative z-[var(--z-content)]">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:items-end lg:gap-4">
          {/* Editorial typography column (~58% / 7 cols) */}
          <div className="relative z-10 flex flex-col gap-5 lg:col-span-7 lg:gap-6 lg:pb-12">
            <p className="motion-reveal type-label text-[var(--secondary)]">
              {profile.greeting} · {profile.location}
            </p>

            <h1 className="motion-reveal-delay-1 type-hero text-[var(--foreground)]">
              <span className="block">{profile.firstName}</span>
              <span className="type-italic-accent block sm:pl-[0.38em]">{profile.lastName}</span>
            </h1>

            <div className="motion-reveal-delay-2 flex flex-col gap-3">
              <p className="type-h4 text-[var(--secondary)]">{profile.role}</p>
              <p className="type-lead text-[var(--muted-foreground)]">{profile.valueProposition}</p>
            </div>

            <div className="motion-reveal-delay-3 flex flex-wrap items-center gap-3 pt-2 sm:gap-4">
              <a href="#work" className={buttonClasses("primary", "rounded-full px-6")}>
                Explore My Work
              </a>
              <a
                href={profile.cvPath}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonClasses("secondary", "rounded-full px-6")}
              >
                View Resume
              </a>
            </div>

            <div className="motion-reveal-delay-3 flex flex-wrap items-center gap-x-6 gap-y-1 pt-2">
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

          {/* Editorial Celestial Portrait (~42% / 5 cols, subtle negative-space interplay) */}
          <div className="flex items-end justify-center lg:col-span-5 lg:-ml-6 lg:justify-end">
            <CelestialPortrait image={profile.portrait} />
          </div>
        </div>
      </Container>
    </section>
  );
}
