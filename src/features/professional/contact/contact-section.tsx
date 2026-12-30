"use client";

import { useState, useSyncExternalStore } from "react";
import type { Profile } from "@/content/profile";
import type { SocialLinkRecord } from "@/features/projects/model";
import { Container } from "@/components/shared/container";
import { Button, buttonClasses } from "@/components/ui/button";
import { TextLink } from "@/components/ui/text-link";
import { AuroraBackground } from "@/components/celestial/aurora-background";
import { MonogramConstellation } from "@/components/celestial/monogram-constellation";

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
      style={{
        backgroundImage:
          "linear-gradient(to bottom, transparent 0%, color-mix(in srgb, var(--surface) 44%, transparent) 24%, color-mix(in srgb, var(--surface) 54%, transparent) 100%)",
      }}
    >
      <AuroraBackground fade="top" />

      <Container className="relative z-[var(--z-content)] flex flex-col gap-16">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="flex flex-col gap-6 lg:col-span-7">
            <span className="type-label text-[var(--secondary)]">Contact</span>
            <h2 className="type-display text-[var(--foreground)]">
              Let&apos;s build something <span className="type-italic-accent">thoughtful.</span>
            </h2>
            <p className="type-lead text-[var(--muted-foreground)]">
              Open to web development roles, collaborative projects, and conversations around
              frontend architecture or applied NLP.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2 sm:gap-4">
              <a href={`mailto:${profile.email}`} className={buttonClasses("primary")}>
                Email {profile.email}
              </a>
              <Button variant="secondary" onClick={handleCopyEmail}>
                {copied ? "Email Copied" : "Copy Email"}
              </Button>
              <a
                href={profile.cvPath}
                download={profile.cvFileName}
                className={buttonClasses("ghost")}
              >
                Download CV
              </a>
            </div>
            <span className="sr-only" aria-live="polite">
              {copied ? "Email address copied to clipboard." : ""}
            </span>

            <div className="flex flex-wrap items-center gap-x-8 gap-y-2 pt-3">
              {socialLinks.map((link) => (
                <TextLink key={link.id} href={link.href} external={link.kind !== "email"}>
                  {link.handle}
                </TextLink>
              ))}
            </div>
          </div>

          <div className="flex justify-center lg:col-span-5 lg:justify-end">
            <MonogramConstellation className="w-[260px] opacity-95 sm:w-[320px] lg:w-[360px]" />
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border)] pt-6">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-[var(--radius-sm)] border border-[var(--border-strong)] font-serif text-sm text-[var(--primary)]">
              SO
            </span>
            <p className="type-small text-[var(--muted-foreground)]">
              &copy; {currentYear} {profile.name} · {profile.location}
            </p>
          </div>
          <TextLink href="#top">Back to Top</TextLink>
        </div>
      </Container>
    </footer>
  );
}
