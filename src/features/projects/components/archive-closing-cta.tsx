import Link from "next/link";
import type { Profile } from "@/content/profile";
import { Container } from "@/components/shared/container";
import { buttonClasses } from "@/components/ui/button";
import { FourPointStar } from "@/components/celestial/celestial-primitives";

interface ArchiveClosingCtaProps {
  readonly profile: Profile;
}

export function ArchiveClosingCta({ profile }: ArchiveClosingCtaProps) {
  return (
    <section
      aria-labelledby="archive-closing-heading"
      className="relative overflow-x-clip pt-16 pb-14 md:pt-20 md:pb-16"
    >
      {/* Subtle celestial trajectory framing the closing invitation */}
      <svg
        aria-hidden="true"
        focusable="false"
        viewBox="0 0 1200 120"
        fill="none"
        className="pointer-events-none absolute top-2 right-0 left-0 mx-auto h-24 w-full max-w-[var(--container-max)] opacity-65 select-none"
      >
        <path
          d="M 40 94 Q 420 18 820 56 T 1160 28"
          stroke="var(--decorative-line)"
          strokeWidth="0.9"
        />
        <path
          d="M 220 72 Q 610 10 1040 62"
          stroke="var(--decorative-line-soft)"
          strokeWidth="0.8"
          strokeDasharray="4 7"
        />
        <circle cx="290" cy="48" r="1.8" fill="var(--decorative-lavender)" />
        <circle cx="628" cy="36" r="2.1" fill="var(--decorative-gold)" />
        <circle cx="944" cy="46" r="1.8" fill="var(--decorative-rose)" />
      </svg>

      <Container className="relative z-[var(--z-content)]">
        <div className="mx-auto flex max-w-2xl flex-col items-center gap-5 text-center">
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="h-px w-8 bg-gradient-to-r from-transparent to-[var(--decorative-gold)]"
            />
            <FourPointStar size={10} className="text-[var(--decorative-gold)]" />
            <span className="type-label text-[var(--secondary)]">Start a Conversation</span>
            <span
              aria-hidden="true"
              className="h-px w-8 bg-gradient-to-l from-transparent to-[var(--decorative-gold)]"
            />
          </div>

          <h2
            id="archive-closing-heading"
            className="font-serif text-[clamp(2.35rem,5vw,4.35rem)] leading-[1.04] tracking-[-0.022em] text-[var(--foreground)]"
          >
            Have something
            <br />
            <span className="type-italic-accent">in mind?</span>
          </h2>

          <p className="type-small max-w-[46ch] text-[var(--muted-foreground)]">
            Open to frontend engineering, full-stack web applications, and applied machine learning
            collaborations.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Link
              href="/#contact"
              className={buttonClasses(
                "primary",
                "group min-h-12 rounded-full px-7 transition-[transform,background-color,box-shadow] duration-250 hover:-translate-y-0.5"
              )}
            >
              <span>Let&apos;s Connect</span>
              <span
                aria-hidden="true"
                className="transition-transform duration-250 group-hover:translate-x-0.5"
              >
                &#8594;
              </span>
            </Link>

            <a
              href={`mailto:${profile.email}`}
              className="type-caption inline-flex min-h-11 items-center border-b border-[var(--border-strong)]/70 px-1 text-[var(--foreground)]/90 transition-colors hover:border-[var(--primary)] hover:text-[var(--primary)] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[var(--focus-ring)]"
            >
              {profile.email}
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
