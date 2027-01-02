import Link from "next/link";
import type { ProjectArchiveMetadata } from "@/features/projects/model";
import { Container } from "@/components/shared/container";
import { FourPointStar } from "@/components/celestial/celestial-primitives";
import { CelestialTelescope } from "@/components/celestial/celestial-telescope";

interface ProjectArchiveHeroProps {
  readonly metadata: ProjectArchiveMetadata;
}

export function ProjectArchiveHero({ metadata }: ProjectArchiveHeroProps) {
  return (
    <section
      aria-labelledby="archive-hero-heading"
      className="relative overflow-x-clip pt-20 pb-2 sm:pt-24 lg:pt-24 lg:pb-3"
    >
      {/* Localized soft aurora framing the observatory hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[-8%] h-[460px] w-[62vw] min-w-[360px] rounded-full opacity-90 select-none"
        style={{
          background:
            "radial-gradient(ellipse 62% 58% at 58% 42%, var(--atmo-rose) 0%, var(--atmo-lavender) 48%, transparent 76%)",
        }}
      />

      <Container className="relative z-[var(--z-content)]">
        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Left 55–60%: Compact Editorial Typography */}
          <div className="flex flex-col gap-4 lg:col-span-7">
            <Link
              href="/"
              className="type-caption inline-flex w-fit items-center gap-2 text-[var(--muted-foreground)] transition-colors hover:text-[var(--primary)] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[var(--focus-ring)]"
            >
              <span aria-hidden="true">&larr;</span>
              <span>Back to Home</span>
            </Link>

            {/* Eyebrow */}
            <div className="flex items-center gap-2.5 pt-1">
              <FourPointStar size={10} className="shrink-0 text-[var(--decorative-gold)]" />
              <span className="type-label text-[var(--secondary)]">PROJECT ARCHIVE</span>
              <span
                aria-hidden="true"
                className="h-px w-10 bg-gradient-to-r from-[var(--decorative-gold)]/70 to-transparent"
              />
            </div>

            {/* Expressive Instrument Serif Heading */}
            <h1
              id="archive-hero-heading"
              className="font-serif text-[clamp(2.55rem,4.6vw,4.35rem)] leading-[1.03] tracking-[-0.022em] text-[var(--foreground)]"
            >
              A collection of
              <br />
              <span className="type-italic-accent">things I&apos;ve built.</span>
            </h1>

            <p className="type-lead max-w-[52ch] text-[var(--muted-foreground)]">
              A selection of digital experiences, information systems, and intelligent applications
              I&apos;ve worked on across different domains.
            </p>

            {/* Dynamic Verified Archive Metadata */}
            {metadata.totalCount > 0 ? (
              <dl className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 font-mono text-xs text-[var(--muted-foreground)]">
                <div className="inline-flex items-center gap-2">
                  <dt className="sr-only">Total archived projects</dt>
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-[var(--decorative-gold)]"
                  />
                  <dd>
                    <span className="text-[var(--foreground)]">{metadata.totalCount}</span>{" "}
                    {metadata.totalCount === 1 ? "Project" : "Projects"}
                  </dd>
                </div>

                {metadata.yearRangeLabel ? (
                  <div className="inline-flex items-center gap-2">
                    <dt className="sr-only">Project timeline range</dt>
                    <span aria-hidden="true" className="opacity-45">
                      /
                    </span>
                    <dd className="text-[var(--foreground)]">{metadata.yearRangeLabel}</dd>
                  </div>
                ) : null}

                {metadata.categories.length > 0 ? (
                  <div className="inline-flex items-center gap-2">
                    <dt className="sr-only">Project domains</dt>
                    <span aria-hidden="true" className="opacity-45">
                      /
                    </span>
                    <dd>
                      <span className="text-[var(--foreground)]">{metadata.categories.length}</span>{" "}
                      {metadata.categories.length === 1 ? "Domain" : "Domains"}
                    </dd>
                  </div>
                ) : null}
              </dl>
            ) : null}
          </div>

          {/* Right 40–45%: Signature 2.5D Celestial Telescope */}
          <div className="relative mx-auto w-full max-w-[330px] sm:max-w-[400px] lg:col-span-5 lg:mx-0 lg:max-w-none">
            <CelestialTelescope className="w-full" />
          </div>
        </div>

        {/* Thin celestial trajectory bridging the Observatory Hero directly into the archive toolbar */}
        <svg
          aria-hidden="true"
          focusable="false"
          viewBox="0 0 1200 32"
          fill="none"
          className="mt-4 block h-7 w-full overflow-visible lg:mt-5"
        >
          <path
            d="M 0 18 Q 380 28 780 12 T 1200 18"
            stroke="var(--decorative-line)"
            strokeWidth="0.9"
          />
          <path
            d="M 180 24 Q 520 8 920 22"
            stroke="var(--decorative-line-soft)"
            strokeWidth="0.75"
            strokeDasharray="4 7"
          />
          <circle cx="192" cy="21" r="1.8" fill="var(--decorative-gold)" opacity="0.75" />
          <circle cx="584" cy="16" r="1.5" fill="var(--decorative-rose)" opacity="0.7" />
          <path
            d="M 964 6.5 L 965.2 11.5 L 970.2 12.7 L 965.2 13.9 L 964 18.9 L 962.8 13.9 L 957.8 12.7 L 962.8 11.5 Z"
            fill="var(--decorative-gold)"
            opacity="0.85"
          />
        </svg>
      </Container>
    </section>
  );
}
