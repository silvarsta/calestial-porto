"use client";

import { useMemo, useState } from "react";
import type { ResearchRecord } from "@/features/projects/model";
import { Container } from "@/components/shared/container";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { FourPointStar } from "@/components/celestial/celestial-primitives";
import { CelestialCodex } from "@/components/celestial/celestial-codex";

interface ResearchSectionProps {
  readonly research: ResearchRecord;
}

interface JourneyStage {
  readonly id: "documents" | "extraction" | "context" | "prediction";
  readonly number: string;
  readonly title: string;
  readonly subtitle: string;
  readonly detail: string;
  readonly supporting?: string;
}

// Four original miniature editorial illustrations matching Celestial Codex material language
function StageMiniature({ id }: { readonly id: JourneyStage["id"] }) {
  switch (id) {
    case "documents":
      return (
        <svg
          viewBox="0 0 56 56"
          fill="none"
          className="h-12 w-12 sm:h-14 sm:w-14"
          aria-hidden="true"
        >
          <rect
            x="16"
            y="9"
            width="26"
            height="34"
            rx="3"
            fill="var(--surface-elevated)"
            stroke="var(--decorative-gold)"
            strokeWidth="1"
            strokeOpacity="0.55"
          />
          <rect
            x="11"
            y="13"
            width="26"
            height="34"
            rx="3"
            fill="var(--surface)"
            stroke="var(--decorative-gold)"
            strokeWidth="1.2"
          />
          <path
            d="M 16 21 H 31 M 16 27 H 31 M 16 33 H 27 M 16 39 H 23"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
            opacity="0.72"
          />
        </svg>
      );
    case "extraction":
      return (
        <svg
          viewBox="0 0 56 56"
          fill="none"
          className="h-12 w-12 sm:h-14 sm:w-14"
          aria-hidden="true"
        >
          <rect
            x="12"
            y="17"
            width="28"
            height="30"
            rx="3"
            fill="var(--surface)"
            stroke="var(--decorative-gold)"
            strokeWidth="1.2"
          />
          <rect x="16" y="23" width="14" height="4" rx="2" fill="var(--codex-highlight-rose)" />
          <rect x="20" y="31" width="15" height="4" rx="2" fill="var(--codex-highlight-gold)" />
          <path
            d="M 16 39 H 33"
            stroke="currentColor"
            strokeWidth="1.15"
            strokeLinecap="round"
            opacity="0.6"
          />
          <path
            d="M 24 22 C 26 14 33 11 40 9"
            stroke="var(--decorative-gold)"
            strokeWidth="1"
            strokeDasharray="2 3"
          />
          <circle cx="42" cy="9" r="3" fill="var(--primary)" />
          <circle cx="33" cy="12" r="1.8" fill="var(--decorative-gold)" />
        </svg>
      );
    case "context":
      return (
        <svg
          viewBox="0 0 56 56"
          fill="none"
          className="h-12 w-12 sm:h-14 sm:w-14"
          aria-hidden="true"
        >
          <circle
            cx="28"
            cy="28"
            r="17"
            stroke="var(--decorative-line)"
            strokeWidth="0.9"
            strokeDasharray="3 4"
          />
          <path
            d="M 15 24 L 28 14 L 41 24 L 35 40 L 21 40 Z M 28 14 L 28 28 M 15 24 L 28 28 L 41 24"
            stroke="var(--decorative-gold)"
            strokeWidth="1"
            strokeOpacity="0.72"
          />
          <circle
            cx="28"
            cy="28"
            r="4.2"
            fill="var(--surface-elevated)"
            stroke="var(--primary)"
            strokeWidth="1.3"
          />
          <circle cx="28" cy="14" r="2.4" fill="var(--decorative-gold)" />
          <circle cx="15" cy="24" r="2.2" fill="var(--primary)" />
          <circle cx="41" cy="24" r="2.2" fill="var(--primary)" />
          <circle cx="21" cy="40" r="2" fill="var(--decorative-lavender)" />
          <circle cx="35" cy="40" r="2" fill="var(--decorative-lavender)" />
        </svg>
      );
    case "prediction":
      return (
        <svg
          viewBox="0 0 56 56"
          fill="none"
          className="h-12 w-12 sm:h-14 sm:w-14"
          aria-hidden="true"
        >
          <path
            d="M 12 28 C 22 28 25 18 39 16 M 12 28 C 22 28 25 38 39 40"
            stroke="var(--decorative-gold)"
            strokeWidth="1.25"
            strokeLinecap="round"
          />
          <circle
            cx="12"
            cy="28"
            r="3.4"
            fill="var(--surface-elevated)"
            stroke="var(--decorative-gold)"
            strokeWidth="1.2"
          />
          <circle
            cx="42"
            cy="16"
            r="4.6"
            fill="var(--surface-elevated)"
            stroke="var(--primary)"
            strokeWidth="1.3"
          />
          <circle
            cx="42"
            cy="40"
            r="4.6"
            fill="var(--surface-elevated)"
            stroke="var(--decorative-lavender)"
            strokeWidth="1.3"
          />
          <circle cx="42" cy="16" r="1.8" fill="var(--primary)" />
          <circle cx="42" cy="40" r="1.8" fill="var(--decorative-lavender)" />
        </svg>
      );
  }
}

export function ResearchSection({ research }: ResearchSectionProps) {
  // Synthesize the 4 editorial Knowledge Journey stages strictly from verified research.pipeline data
  const stages: readonly JourneyStage[] = useMemo(() => {
    const byId = new Map(research.pipeline.map((s) => [s.id, s]));
    const docs = byId.get("docs");
    const prep = byId.get("prep");
    const indoler = byId.get("indoler");
    const entities = byId.get("entities");
    const bert = byId.get("bert");
    const output = byId.get("output");

    return [
      {
        id: "documents",
        number: "01",
        title: "Legal Documents",
        subtitle: "Corpus & Parsing",
        detail: docs?.detail ?? "22,630 Indonesian criminal court XML records.",
        supporting: prep?.detail,
      },
      {
        id: "extraction",
        number: "02",
        title: "Entity Extraction",
        subtitle: "IndoLER",
        detail: indoler?.detail ?? "XLM-RoBERTa legal named entity recognition.",
        supporting: entities?.detail,
      },
      {
        id: "context",
        number: "03",
        title: "Contextual Understanding",
        subtitle: "IndoLegalBERT",
        detail: bert?.detail ?? "Domain-specific language model fine-tuning.",
        supporting: research.method,
      },
      {
        id: "prediction",
        number: "04",
        title: "Prediction",
        subtitle: "Classification & Regression",
        detail: output?.detail ?? "Sentence severity class & duration estimate.",
        supporting:
          "Evaluated separately across multi-class verdict severity classification and continuous sentence duration regression.",
      },
    ];
  }, [research.method, research.pipeline]);

  const [activeStageId, setActiveStageId] = useState<JourneyStage["id"]>("extraction");
  const activeStage = stages.find((s) => s.id === activeStageId) ?? stages[0];

  // Partition verified metrics by scientific role without modifying values or units
  const datasetMetric = research.metrics.find((m) => m.label.toLowerCase().includes("dataset"));
  const datasetNumber = datasetMetric?.value.split(" ")[0] ?? "22,630";
  const regressionMetrics = research.metrics.filter(
    (m) => m.label.toLowerCase().includes("regression") || m.label.includes("R²")
  );
  const classificationMetrics = research.metrics.filter(
    (m) => m !== datasetMetric && !regressionMetrics.includes(m)
  );

  return (
    <section id="research" className="relative scroll-mt-24 overflow-x-clip py-8 md:py-10 lg:py-12">
      <Container className="relative z-[var(--z-content)] flex flex-col gap-14 lg:gap-16">
        {/* PART A: Research Introduction (~54% left) + Custom Celestial Codex (~46% right) */}
        <ScrollReveal>
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="flex max-w-[60ch] flex-col gap-5 lg:col-span-7">
              <div className="flex flex-col gap-2.5">
                <span className="type-label text-[var(--secondary)]">{research.eyebrow}</span>
                <h2 className="type-h2 text-[var(--foreground)]">
                  Exploring <span className="type-italic-accent">Intelligence.</span>
                </h2>
              </div>

              <h3 className="font-serif text-[1.55rem] leading-[1.3] text-[var(--foreground)] sm:text-[1.95rem]">
                {research.title}
              </h3>

              <p className="font-serif text-lg leading-relaxed italic text-[var(--primary)] sm:text-xl">
                How can machine learning understand lengthy legal documents and support the
                prediction of criminal court decisions?
              </p>

              <div className="flex flex-col gap-3.5">
                <p className="type-lead leading-[1.66] text-[var(--foreground)]/92">
                  {research.summary}
                </p>
                <p className="type-body text-[var(--muted-foreground)]">{research.problem}</p>
              </div>

              <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 border-t border-[var(--border)]/80 pt-4 font-mono text-xs text-[var(--secondary)]">
                <FourPointStar size={9} className="text-[var(--decorative-gold)]" />
                <span>{research.stack.join(" · ")}</span>
              </div>
            </div>

            <div className="flex justify-center lg:col-span-5 lg:justify-end">
              <CelestialCodex className="w-full max-w-[336px] sm:max-w-[424px] lg:max-w-[492px]" />
            </div>
          </div>
        </ScrollReveal>

        {/* PART B: 4-Stage Editorial Knowledge Journey */}
        <div className="relative border-t border-b border-[var(--border)] py-8">
          <div className="mb-7 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <FourPointStar size={10} className="text-[var(--decorative-gold)]" />
              <span className="type-label text-[var(--secondary)]">Knowledge Journey</span>
            </div>
            <span className="font-mono text-xs text-[var(--muted-foreground)]">
              Select a stage to inspect
            </span>
          </div>

          <div className="relative">
            {/* Desktop horizontal astronomical connecting trajectory */}
            <svg
              aria-hidden="true"
              focusable="false"
              viewBox="0 0 1000 24"
              preserveAspectRatio="none"
              className="pointer-events-none absolute top-[26px] right-12 left-12 hidden h-6 w-[calc(100%-6rem)] lg:block"
            >
              <line
                x1="0"
                y1="12"
                x2="1000"
                y2="12"
                stroke="var(--decorative-line)"
                strokeWidth="1.1"
              />
              <line
                x1="0"
                y1="12"
                x2="1000"
                y2="12"
                stroke="var(--decorative-gold)"
                strokeWidth="1.8"
                className="motion-data-flow"
              />
            </svg>

            {/* Mobile vertical spine */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-6 bottom-6 left-[27px] w-px bg-gradient-to-b from-[var(--decorative-line-soft)] via-[var(--decorative-line-strong)] to-[var(--decorative-line-soft)] lg:hidden"
            />

            <ol className="relative z-10 grid grid-cols-1 gap-5 lg:grid-cols-4 lg:gap-6">
              {stages.map((stage) => {
                const isSelected = activeStage?.id === stage.id;
                return (
                  <li key={stage.id}>
                    <button
                      type="button"
                      onClick={() => setActiveStageId(stage.id)}
                      aria-pressed={isSelected}
                      className="group flex w-full items-center gap-4 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--focus-ring)] lg:flex-col lg:items-start lg:gap-3.5"
                    >
                      <span
                        className={`relative flex shrink-0 items-center justify-center rounded-full border p-1 transition-[border-color,box-shadow,transform,background-color] duration-250 ${
                          isSelected
                            ? "border-[var(--primary)] bg-[var(--surface-elevated)] text-[var(--primary)] shadow-[0_0_20px_var(--decorative-node-glow)]"
                            : "border-[var(--border)] bg-[var(--background)] text-[var(--muted-foreground)] group-hover:border-[var(--decorative-gold)] group-hover:text-[var(--foreground)]"
                        }`}
                      >
                        <StageMiniature id={stage.id} />
                      </span>

                      <div className="flex flex-col gap-0.5">
                        <span className="font-mono text-[11px] tracking-widest uppercase text-[var(--secondary)]">
                          Stage {stage.number} · {stage.subtitle}
                        </span>
                        <span
                          className={`font-serif text-xl leading-snug transition-colors sm:text-[1.35rem] ${
                            isSelected
                              ? "text-[var(--primary)]"
                              : "text-[var(--foreground)] group-hover:text-[var(--primary)]"
                          }`}
                        >
                          {stage.title}
                        </span>
                      </div>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>

          {activeStage ? (
            <div className="mt-7 flex flex-col gap-2 border-t border-[var(--border)]/70 pt-5">
              <span className="type-label text-[var(--decorative-gold)]">
                Stage {activeStage.number} · {activeStage.title}
              </span>
              <p className="type-body max-w-[78ch] text-[var(--foreground)]">
                {activeStage.detail}
              </p>
              {activeStage.supporting ? (
                <p className="type-small max-w-[78ch] text-[var(--muted-foreground)]">
                  {activeStage.supporting}
                </p>
              ) : null}
            </div>
          ) : null}
        </div>

        {/* PART C: Editorial Research Findings Spread (~38% Dataset left / ~62% Grouped Metrics right) */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Left (~40%): Prominent Dataset Figure & Context */}
          <div className="flex flex-col gap-4 lg:col-span-5">
            <div className="flex items-center gap-2">
              <FourPointStar size={10} className="text-[var(--decorative-gold)]" />
              <h3 className="type-label text-[var(--secondary)]">Research Findings</h3>
            </div>

            <div className="flex flex-col gap-1.5 pt-1">
              <span className="font-serif text-[clamp(3.2rem,5.6vw,5.2rem)] leading-none tracking-[-0.025em] text-[var(--primary)]">
                {datasetNumber}
              </span>
              <span className="font-serif text-xl italic text-[var(--foreground)]">
                Criminal court decisions analyzed
              </span>
            </div>

            <p className="type-body text-[var(--muted-foreground)]">{research.method}</p>
          </div>

          {/* Right (~60%): Grouped Classification & Regression Results */}
          <div className="flex flex-col gap-8 border-t border-[var(--border)] pt-7 lg:col-span-7 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
            {/* Classification Performance */}
            {classificationMetrics.length > 0 ? (
              <div className="flex flex-col gap-3.5">
                <span className="type-label text-[var(--secondary)]">
                  Classification Results · Verdict Severity
                </span>
                <dl className="grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-4">
                  {classificationMetrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="flex flex-col gap-1 border-b border-[var(--border)]/65 pb-3.5"
                    >
                      <dt className="type-caption text-[var(--muted-foreground)]">
                        {metric.label}
                      </dt>
                      <dd className="font-serif text-3xl leading-none text-[var(--primary)] sm:text-[2.15rem]">
                        {metric.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            ) : null}

            {/* Regression Performance */}
            {regressionMetrics.length > 0 ? (
              <div className="flex flex-col gap-3">
                <span className="type-label text-[var(--secondary)]">
                  Regression Results · Sentence Length Prediction
                </span>
                <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:items-end">
                  {regressionMetrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="flex flex-col gap-1 border-b border-[var(--border)]/65 pb-3.5"
                    >
                      <dt className="type-caption text-[var(--muted-foreground)]">
                        {metric.label}
                      </dt>
                      <dd className="font-serif text-3xl leading-none text-[var(--foreground)] sm:text-[2.15rem]">
                        {metric.value}
                      </dd>
                    </div>
                  ))}
                  <p className="type-caption pb-3.5 text-[var(--muted-foreground)]">
                    Evaluated independently from severity classification to measure explained
                    variance in predicted sentence duration.
                  </p>
                </dl>
              </div>
            ) : null}
          </div>
        </div>
      </Container>
    </section>
  );
}
