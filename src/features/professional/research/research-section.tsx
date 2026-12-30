"use client";

import { useState } from "react";
import type { ResearchRecord } from "@/features/projects/model";
import { Container } from "@/components/shared/container";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { FourPointStar } from "@/components/celestial/celestial-primitives";

interface ResearchSectionProps {
  readonly research: ResearchRecord;
}

export function ResearchSection({ research }: ResearchSectionProps) {
  const [activeStepId, setActiveStepId] = useState<string>(research.pipeline[2]?.id ?? "");
  const activeStep =
    research.pipeline.find((step) => step.id === activeStepId) ?? research.pipeline[0];

  return (
    <section
      id="research"
      className="relative scroll-mt-24 overflow-x-clip py-[var(--section-space-mobile)] md:py-[var(--section-space-tablet)] lg:py-[var(--section-space-desktop)]"
    >
      {/* Layered Cosmic Ambience Background (no giant stock galaxy photo) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 18% 22%, var(--aurora-primary) 0%, transparent 62%), radial-gradient(ellipse 68% 54% at 84% 76%, var(--aurora-secondary) 0%, transparent 64%), linear-gradient(to bottom, transparent 0%, color-mix(in srgb, var(--surface) 64%, transparent) 14%, color-mix(in srgb, var(--surface) 64%, transparent) 86%, transparent 100%)",
        }}
      />

      {/* Faint astronomical coordinate grid & partial orbital arc */}
      <svg
        aria-hidden="true"
        focusable="false"
        viewBox="0 0 1200 540"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-45"
      >
        <path
          d="M -40 420 A 680 340 0 0 1 1240 160"
          stroke="var(--decorative-line-soft)"
          strokeWidth="1"
          fill="none"
        />
        <path
          d="M -40 460 A 720 360 0 0 1 1240 210"
          stroke="var(--decorative-line-soft)"
          strokeWidth="0.75"
          strokeDasharray="4 8"
          fill="none"
        />
        {/* Concentrated margin star clusters */}
        <circle
          cx="72"
          cy="94"
          r="1.8"
          fill="var(--decorative-gold)"
          className="motion-twinkle-a"
        />
        <circle cx="114" cy="136" r="1.3" fill="var(--decorative-lavender)" />
        <circle
          cx="1090"
          cy="82"
          r="2.1"
          fill="var(--decorative-gold)"
          className="motion-twinkle-b"
        />
        <circle
          cx="1138"
          cy="128"
          r="1.5"
          fill="var(--decorative-rose)"
          className="motion-twinkle-c"
        />
        <circle cx="1056" cy="148" r="1.2" fill="var(--decorative-lavender)" />
      </svg>

      <Container className="relative z-[var(--z-content)] flex flex-col gap-12 lg:gap-14">
        <ScrollReveal>
          <div className="flex flex-col gap-4">
            <span className="type-label text-[var(--secondary)]">{research.eyebrow}</span>
            <h2 className="type-h2 text-[var(--foreground)]">
              Exploring <span className="type-italic-accent">Intelligence</span>
            </h2>
            <p className="font-serif text-2xl leading-snug text-[var(--foreground)] sm:text-3xl">
              {research.title}
            </p>
            <p className="type-lead text-[var(--muted-foreground)]">{research.summary}</p>
          </div>
        </ScrollReveal>

        {/* Interactive Methodology Pipeline Visualization */}
        <div className="relative rounded-[20px] border border-[var(--border)] bg-[var(--background)]/78 p-5 sm:p-8">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
            <span className="type-label text-[var(--secondary)]">
              Methodology Pipeline · Interactive
            </span>
            <span className="font-mono text-xs text-[var(--muted-foreground)]">
              {research.stack.join(" · ")}
            </span>
          </div>

          <div className="relative">
            {/* Flowing light connection line across desktop pipeline */}
            <svg
              aria-hidden="true"
              focusable="false"
              viewBox="0 0 1000 24"
              preserveAspectRatio="none"
              className="pointer-events-none absolute top-[18px] right-8 left-8 hidden h-6 w-[calc(100%-4rem)] lg:block"
            >
              <line
                x1="0"
                y1="12"
                x2="1000"
                y2="12"
                stroke="var(--decorative-line)"
                strokeWidth="1.2"
              />
              <line
                x1="0"
                y1="12"
                x2="1000"
                y2="12"
                stroke="var(--decorative-gold)"
                strokeWidth="2"
                className="motion-data-flow"
              />
            </svg>

            <ol className="relative z-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-6 lg:gap-3">
              {research.pipeline.map((step, index) => {
                const isSelected = activeStep?.id === step.id;
                return (
                  <li key={step.id}>
                    <button
                      type="button"
                      onMouseEnter={() => setActiveStepId(step.id)}
                      onFocus={() => setActiveStepId(step.id)}
                      onClick={() => setActiveStepId(step.id)}
                      aria-pressed={isSelected}
                      className={`flex h-full w-full flex-col items-start gap-2 rounded-[14px] border p-3.5 text-left transition-[border-color,background-color,transform] duration-[220ms] ${
                        isSelected
                          ? "border-[var(--decorative-gold)] bg-[var(--surface-elevated)] shadow-[var(--shadow-subtle)]"
                          : "border-[var(--border)] bg-[var(--background)]/70 hover:border-[var(--primary)]"
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <span
                          aria-hidden="true"
                          className={`flex h-5 w-5 items-center justify-center rounded-full border ${
                            isSelected
                              ? "border-[var(--decorative-gold)] bg-[var(--decorative-gold)]/20 text-[var(--decorative-gold)]"
                              : "border-[var(--border-strong)] text-[var(--muted-foreground)]"
                          }`}
                        >
                          <FourPointStar size={9} />
                        </span>
                        <span className="font-mono text-[11px] text-[var(--secondary)]">
                          0{index + 1}
                        </span>
                      </div>
                      <span className="type-small font-semibold text-[var(--foreground)]">
                        {step.label}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>

          {/* Selected stage detail & dual output branches */}
          {activeStep ? (
            <div className="mt-6 flex flex-col gap-4 border-t border-[var(--border)] pt-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-col gap-1">
                <span className="type-label text-[var(--decorative-gold)]">
                  Stage Focus · {activeStep.label}
                </span>
                <p className="type-small text-[var(--foreground)]">{activeStep.detail}</p>
              </div>
              <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[var(--muted-foreground)]">
                <span className="rounded-full border border-[var(--border)] px-3 py-1">
                  Classification: Severity
                </span>
                <span className="rounded-full border border-[var(--border)] px-3 py-1">
                  Regression: Duration
                </span>
              </div>
            </div>
          ) : null}
        </div>

        {/* Editorial Problem/Method + Large-Typography Verified Metrics */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          <div className="flex flex-col gap-4 lg:col-span-5">
            <h3 className="type-label text-[var(--secondary)]">Problem &amp; Approach</h3>
            <p className="type-body text-[var(--muted-foreground)]">{research.problem}</p>
            <p className="type-body text-[var(--muted-foreground)]">{research.method}</p>
          </div>

          <dl className="grid grid-cols-2 gap-x-8 gap-y-8 border-t border-[var(--border)] pt-8 sm:grid-cols-3 lg:col-span-7 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
            {research.metrics.map((metric) => (
              <div
                key={metric.label}
                className="flex flex-col gap-1.5 border-b border-[var(--border)]/65 pb-4"
              >
                <dt className="type-caption text-[var(--muted-foreground)]">{metric.label}</dt>
                <dd className="font-serif text-3xl leading-none text-[var(--primary)] sm:text-4xl">
                  {metric.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </Container>
    </section>
  );
}
