import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { AuroraBackground } from "@/components/celestial/aurora-background";
import { ConstellationFragment } from "@/components/celestial/constellation-fragment";
import { CrystalShard } from "@/components/celestial/crystal-shard";

const LAYER_NOTES = [
  {
    layer: "Layer 1",
    title: "Base Canvas",
    detail: "Celestial Pearl / Midnight Nebula background token.",
  },
  {
    layer: "Layer 2",
    title: "Aurora Light",
    detail: "Controlled multi-point atmospheric radial gradients.",
  },
  {
    layer: "Layer 3",
    title: "Constellation",
    detail: "Asymmetrical astronomical map fragment with diamond nodes.",
  },
  {
    layer: "Layer 4",
    title: "Editorial Copy",
    detail: "Sharp, AA+ contrast foreground typography.",
  },
  {
    layer: "Layer 5",
    title: "Crystal Accent",
    detail: "2.5D faceted shard with directional light and champagne rim.",
  },
] as const;

export function CelestialSection() {
  return (
    <section
      id="celestial"
      className="border-b border-[var(--border)] py-[var(--section-space-mobile)] md:py-[var(--section-space-tablet)] lg:py-[var(--section-space-desktop)]"
    >
      <Container className="flex flex-col gap-12">
        <SectionHeading
          eyebrow="Material Study"
          title="Layered 2.5D"
          italicAccent="composition"
          description="Decorative accents remain strictly pointer-events-none and aria-hidden so visual depth never interferes with reading or interaction."
        />

        <div className="relative overflow-hidden rounded-[var(--radius-xl)] border border-[var(--border)] bg-[var(--background)] px-6 py-14 sm:px-10 md:py-20">
          <AuroraBackground />
          <ConstellationFragment className="absolute -top-6 -right-8 w-[260px] opacity-85 sm:w-[340px] lg:w-[420px]" />
          <ConstellationFragment
            variant="compact"
            className="absolute -bottom-6 -left-6 w-[180px] opacity-70 sm:w-[220px]"
          />

          <div className="relative z-[var(--z-content)] grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="flex flex-col gap-5 lg:col-span-7">
              <p className="type-h2 text-[var(--foreground)]">
                Atmospheric depth, <span className="type-italic-accent">quietly restrained.</span>
              </p>
              <ul className="divide-y divide-[var(--border)] border-t border-[var(--border)]">
                {LAYER_NOTES.map((item) => (
                  <li
                    key={item.layer}
                    className="flex flex-col gap-1 py-3 sm:flex-row sm:items-baseline sm:gap-6"
                  >
                    <span className="font-mono text-xs text-[var(--secondary)] sm:w-20 shrink-0">
                      {item.layer}
                    </span>
                    <span className="type-small font-medium text-[var(--foreground)] sm:w-36 shrink-0">
                      {item.title}
                    </span>
                    <span className="type-small text-[var(--muted-foreground)]">{item.detail}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative z-[var(--z-foreground-accent)] flex items-center justify-center lg:col-span-5">
              <CrystalShard floating className="w-[150px] sm:w-[180px] lg:w-[210px]" />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
