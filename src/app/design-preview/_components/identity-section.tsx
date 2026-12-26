import { profile } from "@/content/profile";
import { Container } from "@/components/shared/container";
import { buttonClasses } from "@/components/ui/button";
import { TextLink } from "@/components/ui/text-link";
import { AuroraBackground } from "@/components/celestial/aurora-background";
import { ConstellationFragment } from "@/components/celestial/constellation-fragment";
import { CrystalShard } from "@/components/celestial/crystal-shard";
import { ThemeSelector } from "@/features/theme/theme-selector";

export function IdentitySection() {
  const [firstName, ...restName] = profile.name.split(" ");
  const lastName = restName.join(" ");

  return (
    <section
      id="identity"
      className="relative overflow-x-clip border-b border-[var(--border)] pt-12 pb-[var(--section-space-mobile)] md:pt-16 md:pb-[var(--section-space-tablet)] lg:pt-20 lg:pb-[var(--section-space-desktop)]"
    >
      <AuroraBackground />
      <Container className="relative z-[var(--z-content)]">
        <div className="mb-10 flex flex-wrap items-center justify-between gap-6 border-b border-[var(--border)] pb-6">
          <div className="flex flex-col gap-1">
            <span className="type-label text-[var(--secondary)]">Design System Specimen</span>
            <p className="type-small text-[var(--muted-foreground)]">
              Development preview only. Returns 404 in production.
            </p>
          </div>
          <ThemeSelector />
        </div>

        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="motion-reveal flex flex-col gap-6 lg:col-span-7">
            <p className="type-label text-[var(--secondary)]">
              Ethereal Constellation · Celestial Pearl &amp; Midnight Nebula
            </p>
            <h1 className="type-display text-[var(--foreground)]">
              {firstName}
              {lastName ? (
                <>
                  {" "}
                  <span className="type-italic-accent">{lastName}</span>
                </>
              ) : null}
            </h1>
            <p className="type-lead text-[var(--foreground)]">
              {profile.role} crafting expressive web interfaces, CMS experiences, and intelligent
              applications rooted in machine learning and NLP.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a href="#colors" className={buttonClasses("primary")}>
                Explore Color System
              </a>
              <a href="#components" className={buttonClasses("secondary")}>
                Interactive Components
              </a>
              <TextLink href="#typography">View Type Scale</TextLink>
            </div>
          </div>

          <div className="relative flex min-h-[260px] items-center justify-center sm:min-h-[320px] lg:col-span-5 lg:min-h-[380px]">
            <ConstellationFragment className="absolute inset-0 h-full w-full opacity-95" />
            <CrystalShard
              floating
              className="relative z-[var(--z-foreground-accent)] w-[140px] sm:w-[168px] lg:w-[196px]"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
