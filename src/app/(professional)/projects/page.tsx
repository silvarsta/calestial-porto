import type { Metadata } from "next";
import Link from "next/link";
import { profile } from "@/content/profile";
import { getPublishedProjects } from "@/features/projects/queries";
import { Navbar } from "@/components/layout/navbar";
import { Container } from "@/components/shared/container";
import { ProjectsArchiveClient } from "@/features/projects/components/projects-archive-client";

export const metadata: Metadata = {
  title: `All Projects | ${profile.name}`,
  description: `Complete archive of web development, CMS, and machine learning projects by ${profile.name}.`,
};

export default function ProjectsPage() {
  const projects = getPublishedProjects();

  return (
    <>
      <Navbar />
      <main className="relative min-h-screen overflow-x-clip pt-28 pb-24 sm:pt-32 lg:pt-36">
        {/* Star Map Archive Header Ornament */}
        <svg
          aria-hidden="true"
          focusable="false"
          viewBox="0 0 1200 240"
          fill="none"
          className="pointer-events-none absolute top-16 right-0 left-0 mx-auto h-52 w-full max-w-[var(--container-max)] opacity-60"
        >
          <path
            d="M 760 20 A 380 220 0 0 1 1180 180"
            stroke="var(--decorative-line)"
            strokeWidth="1"
          />
          <path
            d="M 820 40 A 340 190 0 0 1 1160 190"
            stroke="var(--decorative-line-soft)"
            strokeWidth="0.85"
            strokeDasharray="4 7"
          />
          <path
            d="M 880 68 L 952 44 L 1030 84 L 1110 56"
            stroke="var(--decorative-line)"
            strokeWidth="0.9"
          />
          <circle cx="880" cy="68" r="2.2" fill="var(--decorative-gold)" />
          <circle cx="952" cy="44" r="2.6" fill="var(--decorative-rose)" />
          <circle cx="1030" cy="84" r="2" fill="var(--decorative-lavender)" />
          <circle cx="1110" cy="56" r="2.4" fill="var(--decorative-gold)" />
          <text
            x="1040"
            y="128"
            fill="var(--muted-foreground)"
            fontSize="10"
            fontFamily="monospace"
            opacity="0.6"
          >
            RA 07h 57m · ARCHIVE
          </text>
        </svg>

        <Container className="relative z-10 flex flex-col gap-12">
          <header className="flex flex-col gap-4 border-b border-[var(--border)] pb-8">
            <Link
              href="/"
              className="type-caption inline-flex w-fit items-center gap-2 text-[var(--muted-foreground)] transition-colors hover:text-[var(--primary)]"
            >
              <span aria-hidden="true">&larr;</span>
              <span>Back to Home</span>
            </Link>

            <span className="type-label text-[var(--secondary)]">Star Map Archive</span>

            <h1 className="type-h1 text-[var(--foreground)]">
              All <span className="type-italic-accent">Projects</span>
            </h1>

            <p className="type-lead text-[var(--muted-foreground)]">
              Public service platforms, full-stack Laravel systems, and applied machine learning
              applications built across internships, capstones, and collaborations.
            </p>
          </header>

          <ProjectsArchiveClient projects={projects} />
        </Container>
      </main>
    </>
  );
}
