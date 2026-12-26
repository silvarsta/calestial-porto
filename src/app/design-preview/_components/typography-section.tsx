import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { TextLink } from "@/components/ui/text-link";

const TYPE_SPECIMENS: readonly {
  readonly role: string;
  readonly className: string;
  readonly sample: string;
  readonly meta: string;
}[] = [
  {
    role: "Display",
    className: "type-display",
    sample: "Digital Craft",
    meta: "Instrument Serif · clamp(46px, 104px)",
  },
  {
    role: "Heading 1",
    className: "type-h1",
    sample: "Selected Engineering Work",
    meta: "Instrument Serif · clamp(40px, 84px)",
  },
  {
    role: "Heading 2",
    className: "type-h2",
    sample: "Interfaces built with quiet precision",
    meta: "Instrument Serif · clamp(32px, 68px)",
  },
  {
    role: "Heading 3",
    className: "type-h3",
    sample: "Frontend architecture, CMS, and NLP systems",
    meta: "Instrument Serif · clamp(24px, 44px)",
  },
  {
    role: "Heading 4",
    className: "type-h4",
    sample: "Editorial hierarchy without visual noise",
    meta: "Plus Jakarta Sans 600 · clamp(19px, 26px)",
  },
  {
    role: "Lead",
    className: "type-lead text-[var(--muted-foreground)]",
    sample:
      "Combining expressive editorial serif headings with calm, legible sans-serif body text keeps case studies approachable across mobile and desktop viewports.",
    meta: "Plus Jakarta Sans 400 · 17px–20px",
  },
  {
    role: "Body",
    className: "type-body text-[var(--muted-foreground)]",
    sample:
      "Readable paragraphs stay constrained between 62ch and 68ch with generous line height so visitors can explore technical decisions comfortably at normal zoom or 200% zoom.",
    meta: "Plus Jakarta Sans 400 · 16px–18px · lh 1.65",
  },
  {
    role: "Technical Label",
    className: "type-label text-[var(--secondary)]",
    sample: "NEXT.JS APP ROUTER · TYPESCRIPT STRICT · TAILWIND V4",
    meta: "System Monospace · 12px · tracking 0.08em",
  },
];

export function TypographySection() {
  return (
    <section
      id="typography"
      className="border-b border-[var(--border)] py-[var(--section-space-mobile)] md:py-[var(--section-space-tablet)] lg:py-[var(--section-space-desktop)]"
    >
      <Container className="flex flex-col gap-12">
        <SectionHeading
          eyebrow="Typography"
          title="Editorial Serif &"
          italicAccent="Modern Sans"
          description="Instrument Serif supplies signature display warmth with italic accents, paired with Plus Jakarta Sans for clarity and System Monospace for technical metadata."
        />

        <div className="divide-y divide-[var(--border)] border-t border-b border-[var(--border)]">
          {TYPE_SPECIMENS.map((item) => (
            <div
              key={item.role}
              className="grid grid-cols-1 gap-4 py-8 lg:grid-cols-12 lg:items-baseline lg:gap-8"
            >
              <div className="flex flex-col gap-1 lg:col-span-3">
                <span className="type-caption text-[var(--foreground)]">{item.role}</span>
                <span className="font-mono text-xs text-[var(--muted-foreground)]">
                  {item.meta}
                </span>
              </div>
              <div className="lg:col-span-9">
                <p className={`${item.className} text-[var(--foreground)]`}>{item.sample}</p>
              </div>
            </div>
          ))}

          <div className="grid grid-cols-1 gap-4 py-8 lg:grid-cols-12 lg:items-baseline lg:gap-8">
            <div className="flex flex-col gap-1 lg:col-span-3">
              <span className="type-caption text-[var(--foreground)]">Signature Pairing</span>
              <span className="font-mono text-xs text-[var(--muted-foreground)]">
                Regular + Italic Accent
              </span>
            </div>
            <div className="flex flex-col gap-4 lg:col-span-9">
              <p className="type-h1 text-[var(--foreground)]">
                Silvana <span className="type-italic-accent">Ovarista</span>
              </p>
              <TextLink href="#celestial">Inspect Material Composition</TextLink>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
