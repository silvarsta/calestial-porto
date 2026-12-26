import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";

interface Swatch {
  readonly name: string;
  readonly token: string;
  readonly lightHex: string;
  readonly darkHex: string;
  readonly swatchVar: string;
  readonly sampleVar: string;
  readonly spanClass: string;
  readonly note: string;
}

const SWATCHES: readonly Swatch[] = [
  {
    name: "Primary Action",
    token: "--primary",
    lightHex: "#843B64",
    darkHex: "#E9AEC9",
    swatchVar: "var(--primary)",
    sampleVar: "var(--primary-foreground)",
    spanClass: "md:col-span-4 lg:col-span-6 min-h-[188px]",
    note: "Plum Rose (light) / Blush Starlight (dark)",
  },
  {
    name: "Background Canvas",
    token: "--background",
    lightHex: "#FCFAFC",
    darkHex: "#0E0E19",
    swatchVar: "var(--background)",
    sampleVar: "var(--foreground)",
    spanClass: "md:col-span-4 lg:col-span-6 min-h-[188px]",
    note: "Warm ivory pearl / Deep midnight sky",
  },
  {
    name: "Secondary Accent",
    token: "--secondary",
    lightHex: "#73577C",
    darkHex: "#C1AFE8",
    swatchVar: "var(--secondary)",
    sampleVar: "var(--primary-foreground)",
    spanClass: "md:col-span-4 lg:col-span-4 min-h-[156px]",
    note: "Muted amethyst / Soft nebula lavender",
  },
  {
    name: "Surface",
    token: "--surface",
    lightHex: "#F5F0F6",
    darkHex: "#191825",
    swatchVar: "var(--surface)",
    sampleVar: "var(--foreground)",
    spanClass: "md:col-span-2 lg:col-span-4 min-h-[156px]",
    note: "Editorial section & panel surface",
  },
  {
    name: "Elevated Surface",
    token: "--surface-elevated",
    lightHex: "#FFFFFF",
    darkHex: "#242133",
    swatchVar: "var(--surface-elevated)",
    sampleVar: "var(--foreground)",
    spanClass: "md:col-span-2 lg:col-span-4 min-h-[156px]",
    note: "Interactive controls & raised layers",
  },
  {
    name: "Foreground Text",
    token: "--foreground",
    lightHex: "#302438",
    darkHex: "#F8F5FC",
    swatchVar: "var(--foreground)",
    sampleVar: "var(--background)",
    spanClass: "md:col-span-3 lg:col-span-5 min-h-[136px]",
    note: "AA+ primary reading ink",
  },
  {
    name: "Muted Foreground",
    token: "--muted-foreground",
    lightHex: "#67596F",
    darkHex: "#BDB4CB",
    swatchVar: "var(--muted-foreground)",
    sampleVar: "var(--background)",
    spanClass: "md:col-span-3 lg:col-span-4 min-h-[136px]",
    note: "Supporting copy & metadata",
  },
  {
    name: "Celestial Gold",
    token: "--decorative-gold",
    lightHex: "#BE9865",
    darkHex: "#ECD4A8",
    swatchVar: "var(--decorative-gold)",
    sampleVar: "#241625",
    spanClass: "md:col-span-2 lg:col-span-3 min-h-[136px]",
    note: "Decorative accent only in light mode",
  },
];

export function ColorSection() {
  return (
    <section
      id="colors"
      className="border-b border-[var(--border)] py-[var(--section-space-mobile)] md:py-[var(--section-space-tablet)] lg:py-[var(--section-space-desktop)]"
    >
      <Container className="flex flex-col gap-10">
        <SectionHeading
          eyebrow="Color System"
          title="Celestial Pearl &"
          italicAccent="Midnight Nebula"
          description="Two independent atmospheres built from semantic CSS variables. Switch themes above to inspect live token polarity."
        />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-8 lg:grid-cols-12">
          {SWATCHES.map((swatch) => (
            <article
              key={swatch.token}
              className={`flex flex-col justify-between rounded-[var(--radius-lg)] border border-[var(--border)] p-5 ${swatch.spanClass}`}
              style={{
                backgroundColor: swatch.swatchVar,
                color: swatch.sampleVar,
              }}
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="type-h4">{swatch.name}</h3>
                <span className="font-mono text-xs opacity-90">{swatch.token}</span>
              </div>
              <div className="flex flex-col gap-1 pt-8">
                <p className="type-small opacity-90">{swatch.note}</p>
                <p className="font-mono text-xs opacity-85">
                  Light {swatch.lightHex} / Dark {swatch.darkHex}
                </p>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
