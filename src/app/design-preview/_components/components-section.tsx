"use client";

import { useState } from "react";
import { useTheme } from "next-themes";
import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";
import { TextLink } from "@/components/ui/text-link";
import { ThemeSelector } from "@/features/theme/theme-selector";

const TOKEN_SUMMARY = [
  { key: "--container-max", value: "78rem (1248px)" },
  { key: "--radius-md", value: "0.625rem (10px)" },
  { key: "--duration-fast", value: "150ms" },
  { key: "--duration-theme", value: "400ms" },
  { key: "--focus-ring", value: "2px solid, 3px offset" },
] as const;

export function ComponentsSection() {
  const [showTokens, setShowTokens] = useState(false);
  const { setTheme } = useTheme();

  return (
    <section
      id="components"
      className="border-b border-[var(--border)] bg-[var(--surface)] py-[var(--section-space-mobile)] md:py-[var(--section-space-tablet)] lg:py-[var(--section-space-desktop)]"
    >
      <Container className="flex flex-col gap-12">
        <SectionHeading
          eyebrow="Interactive Primitives"
          title="Controls built for"
          italicAccent="real input"
          description="Every enabled control uses native semantics, a 44px minimum touch target, and a high-contrast keyboard focus ring."
        />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="flex flex-col gap-6 lg:col-span-7">
            <div className="flex flex-wrap items-center gap-4">
              <Button
                variant="primary"
                aria-expanded={showTokens}
                aria-controls="token-details-panel"
                onClick={() => setShowTokens((prev) => !prev)}
              >
                {showTokens ? "Hide Token Details" : "Show Token Details"}
              </Button>
              <Button variant="secondary" onClick={() => setTheme("system")}>
                Reset Theme to System
              </Button>
              <Button variant="ghost" disabled>
                Disabled Action
              </Button>
            </div>

            <div className="flex flex-wrap items-center gap-6">
              <TextLink href="#typography">Jump to Typography Scale</TextLink>
              <TextLink href="#layout">Jump to Grid &amp; Spacing</TextLink>
            </div>

            {showTokens ? (
              <dl
                id="token-details-panel"
                className="grid grid-cols-1 gap-3 rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface-elevated)] p-6 sm:grid-cols-2"
              >
                {TOKEN_SUMMARY.map((item) => (
                  <div key={item.key} className="flex flex-col gap-0.5">
                    <dt className="font-mono text-xs text-[var(--secondary)]">{item.key}</dt>
                    <dd className="type-small text-[var(--foreground)]">{item.value}</dd>
                  </div>
                ))}
              </dl>
            ) : null}
          </div>

          <div className="flex flex-col justify-between gap-4 border-t border-[var(--border)] pt-6 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
            <p className="type-label text-[var(--secondary)]">Independent Color Theme</p>
            <ThemeSelector />
            <p className="type-small text-[var(--muted-foreground)]">
              Keyboard hint: press Tab to move focus across buttons, links, and the theme
              radiogroup.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
