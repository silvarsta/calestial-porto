"use client";

import { useState } from "react";
import type { Profile } from "@/content/profile";
import type { SocialLinkRecord } from "@/features/projects/model";
import { Container } from "@/components/shared/container";
import { Button, buttonClasses } from "@/components/ui/button";
import { TextLink } from "@/components/ui/text-link";
import { FourPointStar } from "@/components/celestial/celestial-primitives";
import { CelestialHorizon } from "@/components/celestial/celestial-horizon";
import { SiteFooter } from "@/components/layout/site-footer";

interface ContactSectionProps {
  readonly profile: Profile;
  readonly socialLinks: readonly SocialLinkRecord[];
}

export function ContactSection({ profile, socialLinks }: ContactSectionProps) {
  const [copied, setCopied] = useState(false);
  const [copyFailed, setCopyFailed] = useState(false);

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
      <SiteFooter profile={profile} surfaceVariant="horizon" />
    </div>
  );
}
