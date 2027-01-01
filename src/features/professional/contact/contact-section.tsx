"use client";

import { useState, useSyncExternalStore } from "react";
import type { Profile } from "@/content/profile";
import type { SocialLinkRecord } from "@/features/projects/model";
import { Container } from "@/components/shared/container";
import { Button, buttonClasses } from "@/components/ui/button";
import { TextLink } from "@/components/ui/text-link";
import { FourPointStar } from "@/components/celestial/celestial-primitives";
import { CelestialHorizon } from "@/components/celestial/celestial-horizon";

const emptySubscribe = () => () => {};

function useCurrentYear(): number {
  return useSyncExternalStore(
    emptySubscribe,
    () => new Date().getFullYear(),
    () => 2026
  );
}

const FOOTER_NAV = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Research", href: "#research" },
  { label: "Contact", href: "#contact" },
] as const;

interface ContactSectionProps {
  readonly profile: Profile;
  readonly socialLinks: readonly SocialLinkRecord[];
}

export function ContactSection({ profile, socialLinks }: ContactSectionProps) {
  const [copied, setCopied] = useState(false);
  const [copyFailed, setCopyFailed] = useState(false);
  const currentYear = useCurrentYear();

  // Keep verified external profiles distinct from primary email CTA
  const externalSocials = socialLinks.filter((link) => link.kind !== "email");

  const handleCopyEmail = async () => {
    setCopyFailed(false);
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(profile.email);
      } else {
        const input = document.createElement("textarea");
        input.value = profile.email;
        input.setAttribute("readonly", "");
        input.style.position = "fixed";
        input.style.opacity = "0";
        document.body.appendChild(input);
        input.select();
        const ok = document.execCommand("copy");
        document.body.removeChild(input);
        if (!ok) throw new Error("Copy command failed");
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
      setCopyFailed(true);
    }
  };

  const handleBackToTop = () => {
    const reduced =
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      document.documentElement.dataset.motion === "paused";
    window.scrollTo({ top: 0, behavior: reduced ? "instant" : "smooth" });
  };

  return (
    <div id="contact" className="relative scroll-mt-24 overflow-x-clip pt-8 md:pt-12">
      {/* Centered Editorial Contact Invitation */}
      <section aria-labelledby="contact-heading" className="relative z-[var(--z-content)] pb-4">
        <Container>
          <div className="mx-auto flex max-w-3xl flex-col items-center gap-5 text-center">
            {/* Custom astronomical eyebrow ornament */}
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="h-px w-8 bg-gradient-to-r from-transparent to-[var(--decorative-gold)]"
              />
              <FourPointStar size={11} className="text-[var(--decorative-gold)]" />
              <span className="type-label text-[var(--secondary)]">Get in Touch</span>
              <span
                aria-hidden="true"
                className="h-1 w-1 rounded-full bg-[var(--decorative-rose)]"
              />
              <span
                aria-hidden="true"
                className="h-px w-8 bg-gradient-to-l from-transparent to-[var(--decorative-gold)]"
              />
            </div>

            <h2
              id="contact-heading"
              className="font-serif text-[clamp(2.65rem,6.4vw,6.25rem)] leading-[1.04] tracking-[-0.024em] text-[var(--foreground)]"
            >
              Let&apos;s build something
              <br />
              <span className="type-italic-accent">meaningful.</span>
            </h2>

            <p className="type-lead max-w-[540px] text-[var(--muted-foreground)]">
              Have a project in mind, a question, or simply want to say hello? I&apos;d love to hear
              from you.
            </p>

            {/* Primary & Secondary Contact CTAs */}
            <div className="flex flex-col items-center justify-center gap-3 pt-3 sm:flex-row sm:gap-4">
              <a
                href={`mailto:${profile.email}`}
                className={`${buttonClasses("primary", "group min-h-[52px] rounded-full px-7 transition-[transform,background-color,box-shadow] duration-250 hover:-translate-y-0.5")}`}
              >
                <span>Send Me an Email</span>
                <span
                  aria-hidden="true"
                  className="transition-transform duration-250 group-hover:translate-x-0.5"
                >
                  &#8594;
                </span>
              </a>

              <Button
                variant="secondary"
                onClick={handleCopyEmail}
                className="min-h-[52px] rounded-full px-6"
              >
                {copied ? (
                  <span className="inline-flex items-center gap-2">
                    <span aria-hidden="true">&#10003;</span>
                    <span>Copied!</span>
                  </span>
                ) : (
                  <span>Copy Email</span>
                )}
              </Button>
            </div>

            <span className="sr-only" aria-live="polite">
              {copied
                ? `Email address ${profile.email} copied to clipboard.`
                : copyFailed
                  ? `Unable to copy automatically. Email address is ${profile.email}.`
                  : ""}
            </span>

            {copyFailed ? (
              <p className="font-mono text-xs text-[var(--muted-foreground)]">
                Email: <span className="select-all text-[var(--foreground)]">{profile.email}</span>
              </p>
            ) : null}

            {/* Inline Verified Social Links */}
            {externalSocials.length > 0 ? (
              <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 pt-2">
                {externalSocials.map((link, idx) => (
                  <div key={link.id} className="inline-flex items-center gap-5">
                    {idx > 0 ? (
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rotate-45 bg-[var(--decorative-gold)]/70"
                      />
                    ) : null}
                    <TextLink href={link.href} external>
                      {link.label}
                    </TextLink>
                  </div>
                ))}
              </div>
            ) : null}
          </div>
        </Container>
      </section>

      {/* Signature Closing Artwork: Celestial Horizon */}
      <CelestialHorizon />

      {/* Integrated 3-Column Editorial Footer resting over the lower planetary atmosphere */}
      <footer
        className="relative z-[var(--z-content)] pb-10 pt-2"
        style={{
          background:
            "linear-gradient(180deg, var(--horizon-surface-deep) 0%, var(--horizon-surface-deep) 100%)",
        }}
      >
        <Container>
          <div className="grid grid-cols-1 gap-10 border-t border-[var(--border)]/70 pt-9 md:grid-cols-12 md:gap-8">
            {/* Left Column: Personal Identity */}
            <div className="flex flex-col gap-3 md:col-span-5">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-[var(--radius-sm)] border border-[var(--border-strong)] bg-[var(--surface-elevated)] font-serif text-sm text-[var(--primary)]">
                  SO
                </span>
                <div className="flex flex-col">
                  <span className="font-serif text-lg leading-tight text-[var(--foreground)]">
                    {profile.name}
                  </span>
                  <span className="type-caption text-[var(--secondary)]">{profile.role}</span>
                </div>
              </div>
              <p className="type-small max-w-[36ch] text-[var(--muted-foreground)]">
                Thoughtful web interfaces, structured platforms, and applied machine learning.
              </p>
            </div>

            {/* Center Column: Explore Navigation */}
            <nav aria-label="Footer navigation" className="flex flex-col gap-3 md:col-span-4">
              <span className="type-label text-[var(--secondary)]">Explore</span>
              <ul className="grid grid-cols-2 gap-x-6 gap-y-2">
                {FOOTER_NAV.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="type-small text-[var(--foreground)]/85 transition-colors hover:text-[var(--primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Right Column: Verified Location & Return to the Stars */}
            <div className="flex flex-col items-start justify-between gap-5 md:col-span-3 md:items-end md:text-right">
              <div className="flex flex-col gap-1">
                <span className="type-label text-[var(--secondary)]">Location</span>
                <p className="type-small text-[var(--foreground)]">Malang, East Java</p>
                <p className="type-caption text-[var(--muted-foreground)]">Indonesia</p>
              </div>

              <button
                type="button"
                onClick={handleBackToTop}
                className="group type-caption inline-flex min-h-11 items-center gap-3 text-[var(--foreground)] transition-colors hover:text-[var(--primary)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--focus-ring)]"
              >
                <span>Back to top</span>
                <span className="relative inline-flex h-9 w-9 items-center justify-center">
                  <svg
                    aria-hidden="true"
                    focusable="false"
                    viewBox="0 0 36 36"
                    fill="none"
                    className="absolute inset-0 h-full w-full transition-transform duration-500 ease-[var(--ease-standard)] group-hover:rotate-45"
                  >
                    <circle
                      cx="18"
                      cy="18"
                      r="16"
                      stroke="var(--decorative-gold)"
                      strokeWidth="1"
                      strokeDasharray="72 20"
                    />
                    <path
                      d="M 18 0.5 L 19 3 L 21.5 4 L 19 5 L 18 7.5 L 17 5 L 14.5 4 L 17 3 Z"
                      fill="var(--decorative-gold)"
                    />
                  </svg>
                  <span
                    aria-hidden="true"
                    className="text-xs leading-none transition-transform duration-250 group-hover:-translate-y-0.5"
                  >
                    &uarr;
                  </span>
                </span>
              </button>
            </div>
          </div>

          {/* Bottom Hairline Row */}
          <div className="mt-9 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)]/60 pt-5">
            <p className="type-caption text-[var(--muted-foreground)]">
              &copy; {currentYear} {profile.name}.
            </p>
            <p className="font-serif text-sm italic text-[var(--secondary)]">
              Crafted with quiet clarity.
            </p>
          </div>
        </Container>
      </footer>
    </div>
  );
}
