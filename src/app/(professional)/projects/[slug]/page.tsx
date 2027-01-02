import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { profile } from "@/content/profile";
import {
  getNextProject,
  getProjectBySlug,
  getPublishedProjects,
} from "@/features/projects/queries";
import { Navbar } from "@/components/layout/navbar";
import { Container } from "@/components/shared/container";
import { buttonClasses } from "@/components/ui/button";

export function generateStaticParams() {
  return getPublishedProjects().map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return { title: `Project Not Found | ${profile.name}` };
  }
  return {
    title: `${project.title} | ${profile.name}`,
    description: project.summary,
  };
}

function getHeroFrameBg(projectId: string): string {
  switch (projectId) {
    case "majadigi":
      return "var(--frame-lavender)";
    case "my-safe":
      return "var(--frame-teal)";
    case "nutrimate":
      return "var(--frame-cream)";
    case "authentic-polowijen":
      return "var(--frame-blush)";
    default:
      return "var(--frame-slate)";
  }
}

export default async function ProjectDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const nextProject = getNextProject(project.slug);

  return (
    <>
      <Navbar />
      <main className="min-h-screen overflow-x-clip pt-28 pb-24 sm:pt-32 lg:pt-36">
        <Container className="flex flex-col gap-12 lg:gap-16">
          {/* Top navigation & editorial header */}
          <header className="flex flex-col gap-6 border-b border-[var(--border)] pb-8">
            <Link
              href="/projects"
              className="type-caption inline-flex w-fit items-center gap-2 text-[var(--muted-foreground)] transition-colors hover:text-[var(--primary)]"
            >
              <span aria-hidden="true">&larr;</span>
              <span>Back to Projects</span>
            </Link>

            <div className="flex flex-col gap-3">
              <span className="type-label text-[var(--secondary)]">{project.category}</span>
              <h1 className="type-h1 text-[var(--foreground)]">{project.title}</h1>
              <p className="type-lead text-[var(--muted-foreground)]">{project.summary}</p>
            </div>

            <dl className="grid grid-cols-1 gap-6 pt-2 sm:grid-cols-3">
              <div className="flex flex-col gap-1">
                <dt className="type-label text-[var(--secondary)]">Role</dt>
                <dd className="type-small text-[var(--foreground)]">{project.role}</dd>
              </div>
              <div className="flex flex-col gap-1">
                <dt className="type-label text-[var(--secondary)]">Timeline</dt>
                <dd className="type-small text-[var(--foreground)]">{project.period}</dd>
              </div>
              <div className="flex flex-col gap-1">
                <dt className="type-label text-[var(--secondary)]">Technologies</dt>
                <dd className="font-mono text-xs leading-relaxed text-[var(--foreground)]">
                  {project.skillIds.join(" · ")}
                </dd>
              </div>
            </dl>

            {project.liveUrl || project.repositoryUrl ? (
              <div className="flex flex-wrap items-center gap-3 pt-1">
                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={buttonClasses("primary", "rounded-full px-6")}
                  >
                    Visit Live Site &#8599;
                  </a>
                ) : null}
                {project.repositoryUrl ? (
                  <a
                    href={project.repositoryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={buttonClasses("secondary", "rounded-full px-6")}
                  >
                    View Repository &#8599;
                  </a>
                ) : null}
              </div>
            ) : null}
          </header>

          {/* Main Project Visual */}
          {project.primaryImage ? (
            <div
              className="overflow-hidden rounded-[20px] p-5 sm:p-8 lg:p-10"
              style={{ backgroundColor: getHeroFrameBg(project.id) }}
            >
              <div className="overflow-hidden rounded-[12px] border border-black/10 bg-[var(--surface-elevated)] shadow-[var(--shadow-floating)]">
                <Image
                  src={project.primaryImage.src}
                  alt={project.primaryImage.alt}
                  width={project.primaryImage.width}
                  height={project.primaryImage.height}
                  priority
                  sizes="(max-width: 1280px) 94vw, 1180px"
                  className="h-auto w-full object-cover"
                />
              </div>
            </div>
          ) : null}

          {/* Problem & Solution */}
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <section className="flex flex-col gap-3 lg:col-span-6">
              <h2 className="type-label text-[var(--secondary)]">Problem</h2>
              <p className="type-body text-[var(--foreground)]">{project.problem}</p>
            </section>

            <section className="flex flex-col gap-3 lg:col-span-6">
              <h2 className="type-label text-[var(--secondary)]">Solution</h2>
              <p className="type-body text-[var(--foreground)]">{project.solution}</p>
            </section>
          </div>

          {/* Key Highlights */}
          {project.highlights.length > 0 ? (
            <section className="flex flex-col gap-5 border-t border-[var(--border)] pt-10">
              <h2 className="type-h3 text-[var(--foreground)]">Key Highlights</h2>
              <ul className="grid grid-cols-1 gap-4 md:grid-cols-3">
                {project.highlights.map((item, idx) => (
                  <li
                    key={item}
                    className="flex flex-col gap-2 border-t border-[var(--border)] pt-4"
                  >
                    <span className="font-mono text-xs text-[var(--decorative-gold)]">
                      0{idx + 1}
                    </span>
                    <p className="type-small text-[var(--foreground)]">{item}</p>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          {/* Optional Secondary Gallery */}
          {project.secondaryImage ? (
            <section className="flex flex-col gap-5 border-t border-[var(--border)] pt-10">
              <h2 className="type-label text-[var(--secondary)]">Additional Interface</h2>
              <div
                className="overflow-hidden rounded-[20px] p-5 sm:p-8"
                style={{ backgroundColor: getHeroFrameBg(project.id) }}
              >
                <div className="overflow-hidden rounded-[12px] border border-black/10 bg-[var(--surface-elevated)] shadow-[var(--shadow-floating)]">
                  <Image
                    src={project.secondaryImage.src}
                    alt={project.secondaryImage.alt}
                    width={project.secondaryImage.width}
                    height={project.secondaryImage.height}
                    sizes="(max-width: 1280px) 94vw, 1180px"
                    className="h-auto w-full object-cover"
                  />
                </div>
              </div>
            </section>
          ) : null}

          {/* Next Project Navigation */}
          {nextProject && nextProject.slug !== project.slug ? (
            <nav
              aria-label="Next project"
              className="flex flex-col gap-3 border-t border-[var(--border)] pt-10 sm:flex-row sm:items-end sm:justify-between"
            >
              <div className="flex flex-col gap-1">
                <span className="type-label text-[var(--secondary)]">Next Project</span>
                <Link
                  href={`/projects/${nextProject.slug}`}
                  className="type-featured-title text-[var(--foreground)] transition-colors hover:text-[var(--primary)]"
                >
                  {nextProject.title} &rarr;
                </Link>
              </div>
              <Link
                href="/projects"
                className="type-caption text-[var(--muted-foreground)] transition-colors hover:text-[var(--primary)]"
              >
                View all projects
              </Link>
            </nav>
          ) : null}
        </Container>
      </main>
    </>
  );
}
