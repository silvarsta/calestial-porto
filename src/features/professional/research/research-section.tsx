import type { ResearchRecord } from "@/features/projects/model";
import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { AuroraBackground } from "@/components/celestial/aurora-background";

interface ResearchSectionProps {
  readonly research: ResearchRecord;
}

export function ResearchSection({ research }: ResearchSectionProps) {
  return (
    <section
      id="research"
      className="relative scroll-mt-24 overflow-x-clip py-[var(--section-space-mobile)] md:py-[var(--section-space-tablet)] lg:py-[var(--section-space-desktop)]"
      style={{
        backgroundImage:
          "linear-gradient(to bottom, transparent 0%, color-mix(in srgb, var(--surface) 58%, transparent) 16%, color-mix(in srgb, var(--surface) 58%, transparent) 84%, transparent 100%)",
      }}
    >
      <AuroraBackground fade="both" />
      {/* Subtle cosmic contour arcs */}
      <svg
        aria-hidden="true"
        focusable="false"
        viewBox="0 0 1200 400"
        preserveAspectRatio="none"
        className="pointer-events-none absolute top-0 right-0 left-0 h-64 w-full opacity-50"
      >
        <path
          d="M -40 240 Q 320 60 660 180 T 1240 90"
          stroke="var(--decorative-line-soft)"
          strokeWidth="1"
          fill="none"
        />
        <path
          d="M -40 290 Q 360 120 720 220 T 1240 150"
          stroke="var(--decorative-line-soft)"
          strokeWidth="0.8"
          strokeDasharray="4 7"
          fill="none"
        />
      </svg>

      <Container className="relative z-[var(--z-content)] flex flex-col gap-12">
        <ScrollReveal>
          <SectionHeading
            eyebrow={research.eyebrow}
            title="IndoLegal AI:"
            italicAccent="entity-enriched NLP"
            description={research.summary}
          />
        </ScrollReveal>

        {/* Responsive Neural Constellation Pipeline (replaces tiny dark flowchart text) */}
        <div className="relative rounded-[var(--radius-xl)] border border-[var(--border)] bg-[var(--background)]/75 p-6 sm:p-8">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
            <span className="type-label text-[var(--secondary)]">
              Research Pipeline Architecture
            </span>
            <span className="font-mono text-xs text-[var(--muted-foreground)]">
              {research.stack.join(" · ")}
            </span>
          </div>

          <ol className="relative grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-6 lg:gap-4">
            {research.pipeline.map((step, index) => (
              <li key={step.id} className="relative flex flex-col gap-1.5">
                {/* Connecting horizontal constellation line on desktop */}
                {index < research.pipeline.length - 1 ? (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-[9px] left-5 hidden h-px w-[calc(100%+1rem)] bg-gradient-to-r from-[var(--decorative-line-strong)] to-[var(--decorative-line-soft)] lg:block"
                  />
                ) : null}

                <div className="relative z-10 flex items-center gap-2">
                  <span
                    aria-hidden="true"
                    className="inline-block h-3 w-3 shrink-0 rotate-45 border border-[var(--decorative-node)] bg-[var(--decorative-node)] shadow-[0_0_10px_var(--decorative-node-glow)]"
                  />
                  <span className="font-mono text-xs text-[var(--secondary)]">0{index + 1}</span>
                </div>
                <h3 className="type-h4 pt-1 text-[var(--foreground)]">{step.label}</h3>
                <p className="type-small text-[var(--muted-foreground)]">{step.detail}</p>
              </li>
            ))}
          </ol>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          <div className="flex flex-col gap-4 lg:col-span-6">
            <h3 className="type-label text-[var(--secondary)]">Problem &amp; Methodology</h3>
            <p className="type-body text-[var(--muted-foreground)]">{research.problem}</p>
            <p className="type-body text-[var(--muted-foreground)]">{research.method}</p>
          </div>

          <dl className="grid grid-cols-2 gap-x-8 gap-y-6 border-t border-[var(--border)] pt-6 sm:grid-cols-3 lg:col-span-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
            {research.metrics.map((metric) => (
              <div key={metric.label} className="flex flex-col gap-1">
                <dt className="type-caption text-[var(--muted-foreground)]">{metric.label}</dt>
                <dd className="font-serif text-3xl leading-none text-[var(--primary)]">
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
