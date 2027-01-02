import { Suspense } from "react";
import type { Metadata } from "next";
import { profile } from "@/content/profile";
import { getProjectArchiveMetadata, getPublishedProjects } from "@/features/projects/queries";
import { Navbar } from "@/components/layout/navbar";
import { SiteFooter } from "@/components/layout/site-footer";
import { Container } from "@/components/shared/container";
import { ProjectArchiveHero } from "@/features/projects/components/project-archive-hero";
import { ProjectArchiveWorkspace } from "@/features/projects/components/project-archive-workspace";
import { ProjectGallery } from "@/features/projects/components/project-gallery";
import { ArchiveClosingCta } from "@/features/projects/components/archive-closing-cta";

export const metadata: Metadata = {
  title: `All Projects | ${profile.name}`,
  description: `Explore the complete archive of web applications, information systems, mobile apps, and AI/NLP research built by ${profile.name}.`,
};

export default function ProjectsPage() {
  const projects = getPublishedProjects();
  const archiveMetadata = getProjectArchiveMetadata(projects);

  return (
    <>
      <Navbar />
      <div className="relative min-h-screen overflow-x-clip">
        {/* Soft atmospheric diffusion matching Professional Landing Page */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 overflow-hidden select-none"
        >
          <div
            className="absolute top-[34%] left-[-12%] h-[780px] w-[62vw] min-w-[440px] rounded-full"
            style={{
              background:
                "radial-gradient(ellipse 60% 54% at 46% 50%, var(--atmo-lavender) 0%, var(--atmo-rose) 44%, transparent 76%)",
            }}
          />
          <div
            className="absolute right-[-10%] bottom-[12%] h-[720px] w-[58vw] min-w-[420px] rounded-full"
            style={{
              background:
                "radial-gradient(ellipse 58% 54% at 54% 50%, var(--atmo-rose) 0%, var(--atmo-lavender) 46%, transparent 76%)",
            }}
          />
        </div>

        <main className="relative z-[var(--z-content)]">
          <ProjectArchiveHero metadata={archiveMetadata} />

          <Container className="pt-2 pb-12 sm:pt-4 lg:pt-5 lg:pb-16">
            <Suspense fallback={<ProjectGallery projects={projects} />}>
              <ProjectArchiveWorkspace projects={projects} />
            </Suspense>
          </Container>

          <ArchiveClosingCta profile={profile} />
        </main>

        <SiteFooter profile={profile} surfaceVariant="subtle" />
      </div>
    </>
  );
}
