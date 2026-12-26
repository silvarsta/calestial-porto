import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";

const SPACING_STEPS = [
  { label: "4px", token: "--space-1", width: "0.25rem" },
  { label: "8px", token: "--space-2", width: "0.5rem" },
  { label: "16px", token: "--space-4", width: "1rem" },
  { label: "24px", token: "--space-6", width: "1.5rem" },
  { label: "32px", token: "--space-8", width: "2rem" },
  { label: "48px", token: "--space-12", width: "3rem" },
  { label: "64px", token: "--space-16", width: "4rem" },
  { label: "96px", token: "--space-24", width: "6rem" },
  { label: "120px", token: "--space-30", width: "7.5rem" },
  { label: "160px", token: "--space-40", width: "10rem" },
] as const;

export function LayoutSection() {
  return (
    <section
      id="layout"
      className="py-[var(--section-space-mobile)] md:py-[var(--section-space-tablet)] lg:py-[var(--section-space-desktop)]"
    >
      <Container className="flex flex-col gap-12">
        <SectionHeading
          eyebrow="Layout & Spacing"
          title="4px rhythm &"
          italicAccent="responsive columns"
          description="Container max-width 1248px with fluid gutters: 20px mobile, 40px tablet, and 64px desktop. Grid adapts from 4 to 8 to 12 columns."
        />

        <div
          className="grid grid-cols-4 gap-3 md:grid-cols-8 lg:grid-cols-12"
          aria-label="Responsive column grid preview"
        >
          {Array.from({ length: 12 }, (_, index) => {
            const visibility =
              index >= 8 ? "hidden lg:flex" : index >= 4 ? "hidden md:flex" : "flex";
            return (
              <div
                key={index}
                className={`${visibility} h-14 items-center justify-center rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--surface)] font-mono text-xs text-[var(--muted-foreground)]`}
              >
                {index + 1}
              </div>
            );
          })}
        </div>

        <div className="flex flex-col gap-3 border-t border-[var(--border)] pt-8">
          <p className="type-label text-[var(--secondary)]">Core Spacing Scale</p>
          <div className="flex flex-col gap-2.5">
            {SPACING_STEPS.map((step) => (
              <div key={step.token} className="flex items-center gap-4">
                <span className="w-12 shrink-0 font-mono text-xs text-[var(--foreground)]">
                  {step.label}
                </span>
                <div
                  className="h-3 rounded-[var(--radius-sm)] bg-[var(--secondary)] opacity-75"
                  style={{ width: step.width, maxWidth: "100%" }}
                />
                <span className="font-mono text-xs text-[var(--muted-foreground)]">
                  {step.token}
                </span>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
