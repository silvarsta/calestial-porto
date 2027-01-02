"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import type { Profile } from "@/content/profile";
import { Container } from "@/components/shared/container";

const emptySubscribe = () => () => {};

function useCurrentYear(): number {
  return useSyncExternalStore(
    emptySubscribe,
    () => new Date().getFullYear(),
    () => 2026
  );
}

const FOOTER_NAV = [
  { label: "Work", href: "/#work" },
  { label: "All Projects", href: "/projects" },
  { label: "About", href: "/#about" },
  { label: "Skills", href: "/#skills" },
  { label: "Experience", href: "/#experience" },
  { label: "Research", href: "/#research" },
  { label: "Contact", href: "/#contact" },
] as const;

interface SiteFooterProps {
  readonly profile: Profile;
  readonly surfaceVariant?: "horizon" | "subtle";
}

export function SiteFooter({ profile, surfaceVariant = "horizon" }: SiteFooterProps) {
  const currentYear = useCurrentYear();

  const handleBackToTop = () => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduced ? "instant" : "smooth" });
  };

  return (
    <footer
      className="relative z-[var(--z-content)] pt-2 pb-10"
      style={
        surfaceVariant === "horizon"
          ? {
              background:
                "linear-gradient(180deg, var(--horizon-surface-deep) 0%, var(--horizon-surface-deep) 100%)",
            }
          : undefined
      }
    >
      <Container>
        <div className="grid grid-cols-1 gap-10 border-t border-[var(--border)]/70 pt-9 md:grid-cols-12 md:gap-8">
          {/* Left Column: Personal Identity */}
          <div className="flex flex-col gap-3 md:col-span-5">
            <Link
              href="/#top"
              className="group inline-flex w-fit items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
            >
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-[var(--radius-sm)] border border-[var(--border-strong)] bg-[var(--surface-elevated)] font-serif text-sm text-[var(--primary)]">
                SO
              </span>
              <div className="flex flex-col">
                <span className="font-serif text-lg leading-tight text-[var(--foreground)] transition-colors group-hover:text-[var(--primary)]">
                  {profile.name}
                </span>
                <span className="type-caption text-[var(--secondary)]">{profile.role}</span>
              </div>
            </Link>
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
                  <Link
                    href={item.href}
                    className="type-small text-[var(--foreground)]/85 transition-colors hover:text-[var(--primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
                  >
                    {item.label}
                  </Link>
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
  );
}
