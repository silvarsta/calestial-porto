import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { IdentitySection } from "./_components/identity-section";
import { ColorSection } from "./_components/color-section";
import { TypographySection } from "./_components/typography-section";
import { ComponentsSection } from "./_components/components-section";
import { CelestialSection } from "./_components/celestial-section";
import { LayoutSection } from "./_components/layout-section";

export const metadata: Metadata = {
  title: "Design Preview | Silvana Ovarista",
  robots: { index: false, follow: false },
};

export default function DesignPreviewPage() {
  if (process.env.NODE_ENV !== "development") {
    notFound();
  }

  return (
    <main>
      <IdentitySection />
      <ColorSection />
      <TypographySection />
      <ComponentsSection />
      <CelestialSection />
      <LayoutSection />
    </main>
  );
}
