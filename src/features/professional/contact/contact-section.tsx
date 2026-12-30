"use client";

import { useState, useSyncExternalStore } from "react";
import type { Profile } from "@/content/profile";
import type { SocialLinkRecord } from "@/features/projects/model";
import { Container } from "@/components/shared/container";
import { Button, buttonClasses } from "@/components/ui/button";
import { TextLink } from "@/components/ui/text-link";
import { CelestialHorizon } from "@/components/celestial/celestial-horizon";

const emptySubscribe = () => () => {};

function useCurrentYear(): number {
  return useSyncExternalStore(
    emptySubscribe,
    () => new Date().getFullYear(),
    () => 2026
  );
}

interface ContactSectionProps {
  readonly profile: Profile;
  readonly socialLinks: readonly SocialLinkRecord[];
}

export function ContactSection({ profile, socialLinks }: ContactSectionProps) {
  const [copied, setCopied] = useState(false);
  const currentYear = useCurrentYear();

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <footer
      id="contact"
      className="relative scroll-mt-24 overflow-x-clip pt-[var(--section-space-mobile)] pb-10 md:pt-[var(--section-space-tablet)] lg:pt-[var(--section-space-desktop)]"
    >
      <CelestialHorizon />

      <Container className="relative z-[var(--z-content)] flex flex-col gap-20">
        {/* Centered Celestial Closing Scene */}
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 text-center">
          <span className="type-label text-[var(--secondary)]">Contact</span>

          <h2 className="type-display text-[var(--foreground)]">
            Let&apos;s build something <span className="type-italic-accent">meaningful.</span>
          </h2>

          <p className="type-lead text-[var(--muted-foreground)]">
            Available for web development roles, thoughtful product collaborations, and
            conversations around frontend systems or applied NLP.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2 sm:gap-4">
            <a
              href={`mailto:${profile.email}`}
              className={buttonClasses("primary", "rounded-full px-7")}
            >
              Email {profile.email}
            </a>
            <Button variant="secondary" onClick={handleCopyEmail} className="rounded-full px-6">
              {copied ? "Copied to Clipboard" : "Copy Email"}
            </Button>
          </div>
          <span className="sr-only" aria-live="polite">
            {copied ? "Email address copied to clipboard." : ""}
          </span>

          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2 pt-3">
            {socialLinks.map((link) => (
              <TextLink key={link.id} href={link.href} external={link.kind !== "email"}>
                {link.label}
              </TextLink>
            ))}
          </div>
        </div>

        {/* Concise Editorial Footer */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border)] pt-6">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-[var(--radius-sm)] border border-[var(--border-strong)] bg-[var(--surface-elevated)] font-serif text-sm text-[var(--primary)]">
              SO
            </span>
            <p className="type-caption text-[var(--muted-foreground)]">
              &copy; {currentYear} {profile.name} · {profile.location}
            </p>
          </div>

          <a
            href="#top"
            className="group type-caption inline-flex min-h-11 items-center gap-2.5 text-[var(--foreground)] transition-colors hover:text-[var(--primary)]"
          >
            <span>Back to Top</span>
            <span className="relative inline-flex h-8 w-8 items-center justify-center">
              <svg
                aria-hidden="true"
                focusable="false"
                viewBox="0 0 32 32"
                fill="none"
                className="absolute inset-0 h-full w-full transition-transform duration-500 ease-[var(--ease-standard)] group-hover:rotate-45"
              >
                <circle
                  cx="16"
                  cy="16"
                  r="14"
                  stroke="var(--decorative-line-strong)"
                  strokeWidth="1"
                  strokeDasharray="62 18"
                />
                <circle cx="16" cy="2" r="1.6" fill="var(--decorative-gold)" />
              </svg>
              <span
                aria-hidden="true"
                className="text-xs leading-none transition-transform duration-200 group-hover:-translate-y-0.5"
              >
                &uarr;
              </span>
            </span>
          </a>
        </div>
      </Container>
    </footer>
  );
}
