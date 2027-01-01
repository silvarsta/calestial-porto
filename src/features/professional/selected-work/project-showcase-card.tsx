import Image from "next/image";
import Link from "next/link";
import type { ProjectRecord } from "@/features/projects/model";
import { FourPointStar } from "@/components/celestial/celestial-primitives";

interface ProjectEditorialCardProps {
  readonly project: ProjectRecord;
  readonly index: number;
  readonly variant: "featured" | "secondary";
}

function getPresentationFrame(project: ProjectRecord): {
  bg: string;
  glow: string;
  domain?: string;
} {
  switch (project.layoutVariant) {
    case "landscape-feature":
      return {
        bg: "var(--frame-lavender)",
        glow: "rgba(188, 168, 214, 0.3)",
        domain: project.liveUrl?.replace(/^https?:\/\/|\/$/g, ""),
      };
    case "layered-dashboard":
      return {
        bg: "var(--frame-teal)",
        glow: "rgba(128, 200, 184, 0.28)",
        domain: project.liveUrl?.replace(/^https?:\/\/|\/$/g, ""),
      };
    case "portrait-mobile":
      return {
        bg: "var(--frame-cream)",
        glow: "rgba(220, 195, 155, 0.3)",
      };
    default:
      return {
        bg: "var(--frame-blush)",
        glow: "rgba(234, 178, 195, 0.26)",
      };
  }
}

function DiagonalArrow({ className = "" }: { readonly className?: string }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      className={className}
    >
      <path
        d="M7 17L17 7M17 7H8.5M17 7V15.5"
        stroke="currentColor"
        strokeWidth="1.45"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ProjectShowcaseCard({ project, index, variant }: ProjectEditorialCardProps) {
  const numberLabel = String(index + 1).padStart(2, "0");
  const isFeatured = variant === "featured";
  const isLayered =
    project.layoutVariant === "layered-dashboard" && Boolean(project.secondaryImage);
  const isMobileShowcase = project.layoutVariant === "portrait-mobile";
  const frame = getPresentationFrame(project);

  return (
    <article className={`group relative flex h-full flex-col ${isFeatured ? "gap-5" : "gap-3.5"}`}>
      <Link
        href={`/projects/${project.slug}`}
        className="flex h-full flex-col gap-4 rounded-[20px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--focus-ring)]"
      >
        {/* Product-Tinted Editorial Presentation Stage */}
        <div
          className={`relative w-full overflow-hidden rounded-[20px] border border-[var(--border)]/75 transition-[border-color,box-shadow] duration-[360ms] ease-[var(--ease-standard)] group-hover:border-[var(--decorative-gold)]/55 ${
            isFeatured
              ? "aspect-[16/11] flex-1 p-5 sm:p-8 lg:min-h-[430px] lg:aspect-auto"
              : isMobileShowcase
                ? "aspect-[16/10.5] p-4 sm:p-5"
                : "aspect-[16/10] p-4 sm:p-5"
          }`}
          style={{ backgroundColor: frame.bg }}
        >
          {/* Localized subtle orbital arc peeking behind mockup (never crosses content) */}
          <svg
            aria-hidden="true"
            focusable="false"
            viewBox="0 0 320 200"
            fill="none"
            className="pointer-events-none absolute -top-6 -right-8 h-40 w-60 opacity-45"
          >
            <path
              d="M 40 160 A 150 96 -16 0 1 300 44"
              stroke="var(--decorative-gold)"
              strokeWidth="0.9"
              strokeDasharray="4 6"
            />
            <circle cx="238" cy="48" r="2" fill="var(--decorative-gold)" />
          </svg>

          {/* Soft product-tinted hover glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-[380ms] group-focus-within:opacity-100 group-hover:opacity-100"
            style={{
              background: `radial-gradient(circle at 52% 46%, ${frame.glow} 0%, transparent 72%)`,
            }}
          />

          {project.primaryImage ? (
            isFeatured ? (
              /* Featured Layered Browser Mockup with Subtle 2.5D Offset Sheet */
              <div className="relative flex h-full w-full items-center justify-center pt-1">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-4 top-0 bottom-3 rounded-[14px] border border-[var(--border-strong)]/35 bg-[var(--surface-elevated)]/55 transition-transform duration-[420ms] ease-[var(--ease-standard)] group-hover:-translate-y-0.5 group-hover:translate-x-1"
                />
                <div className="relative flex h-full w-full flex-col overflow-hidden rounded-[13px] border border-black/10 bg-[var(--surface-elevated)] shadow-[var(--shadow-floating)] transition-transform duration-[380ms] ease-[var(--ease-standard)] group-focus-within:-translate-y-1.5 group-hover:-translate-y-1.5">
                  <div
                    aria-hidden="true"
                    className="flex h-7 shrink-0 items-center gap-1.5 border-b border-[var(--border)]/75 bg-[var(--surface)]/92 px-3.5"
                  >
                    <span className="h-2 w-2 rounded-full bg-[var(--border-strong)]/60" />
                    <span className="h-2 w-2 rounded-full bg-[var(--border-strong)]/45" />
                    <span className="h-2 w-2 rounded-full bg-[var(--border-strong)]/35" />
                    {frame.domain ? (
                      <span className="ml-2 font-mono text-[10px] tracking-tight text-[var(--muted-foreground)]/85">
                        {frame.domain}
                      </span>
                    ) : null}
                  </div>
                  <div className="relative flex-1 overflow-hidden">
                    <Image
                      src={project.primaryImage.src}
                      alt={project.primaryImage.alt}
                      width={project.primaryImage.width}
                      height={project.primaryImage.height}
                      loading="eager"
                      sizes="(max-width: 1024px) 96vw, 760px"
                      className="h-full w-full object-cover object-top transition-transform duration-[420ms] ease-[var(--ease-standard)] group-focus-within:scale-[1.02] group-hover:scale-[1.02]"
                    />
                  </div>
                </div>
              </div>
            ) : isLayered && project.secondaryImage ? (
              /* My-Safe: Layered Floating Browser Composition */
              <div className="relative h-full w-full">
                <div className="relative flex h-[84%] w-[86%] flex-col overflow-hidden rounded-[11px] border border-black/10 bg-[var(--surface-elevated)] shadow-[var(--shadow-floating)] transition-transform duration-[380ms] ease-[var(--ease-standard)] group-focus-within:-translate-y-1 group-hover:-translate-y-1">
                  <div
                    aria-hidden="true"
                    className="flex h-5 shrink-0 items-center gap-1 border-b border-[var(--border)]/70 bg-[var(--surface)]/90 px-2.5"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--border-strong)]/60" />
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--border-strong)]/40" />
                  </div>
                  <div className="relative flex-1 overflow-hidden">
                    <Image
                      src={project.primaryImage.src}
                      alt={project.primaryImage.alt}
                      width={project.primaryImage.width}
                      height={project.primaryImage.height}
                      loading="eager"
                      sizes="(max-width: 1024px) 90vw, 460px"
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                </div>
                <div className="absolute right-0 bottom-0 h-[62%] w-[57%] overflow-hidden rounded-[10px] border border-black/12 bg-[var(--surface-elevated)] shadow-[var(--shadow-floating)] transition-transform duration-[420ms] ease-[var(--ease-standard)] group-focus-within:translate-x-1 group-focus-within:-translate-y-1.5 group-hover:translate-x-1 group-hover:-translate-y-1.5">
                  <Image
                    src={project.secondaryImage.src}
                    alt={project.secondaryImage.alt}
                    width={project.secondaryImage.width}
                    height={project.secondaryImage.height}
                    loading="eager"
                    sizes="(max-width: 1024px) 52vw, 280px"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              </div>
            ) : (
              /* NutriMate: Layered Staggered Mobile Showcase Stage */
              <div className="relative flex h-full w-full items-center justify-center px-2 py-1">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-7 top-3 bottom-0 rounded-[14px] border border-[var(--border-strong)]/30 bg-[#fffdf8]/60 transition-transform duration-[400ms] ease-[var(--ease-standard)] group-hover:translate-y-0.5"
                />
                <div
                  className={`relative h-full w-full overflow-hidden rounded-[13px] border border-black/10 shadow-[var(--shadow-floating)] transition-transform duration-[380ms] ease-[var(--ease-standard)] group-focus-within:-translate-y-1.5 group-hover:-translate-y-1.5 ${
                    isMobileShowcase ? "bg-[#fffdf8] p-2" : "bg-[var(--surface-elevated)]"
                  }`}
                >
                  <Image
                    src={project.primaryImage.src}
                    alt={project.primaryImage.alt}
                    width={project.primaryImage.width}
                    height={project.primaryImage.height}
                    loading="eager"
                    sizes="(max-width: 1024px) 96vw, 460px"
                    className={`h-full w-full transition-transform duration-[400ms] ease-[var(--ease-standard)] group-focus-within:scale-[1.02] group-hover:scale-[1.02] ${
                      isMobileShowcase ? "object-contain" : "object-cover object-top"
                    }`}
                  />
                </div>
              </div>
            )
          ) : null}
        </div>

        {/* Clean Editorial Metadata with Illuminating Signature Star */}
        <div className="flex flex-col gap-1.5 px-0.5 pt-0.5">
          <div className="flex items-center gap-2 text-[var(--muted-foreground)]">
            <FourPointStar
              size={10}
              className="shrink-0 text-[var(--decorative-gold)] opacity-60 transition-[opacity,transform] duration-[280ms] group-focus-within:scale-125 group-focus-within:opacity-100 group-hover:scale-125 group-hover:opacity-100"
            />
            <span className="font-mono text-xs tracking-wider text-[var(--decorative-gold)]">
              {numberLabel}
            </span>
            <span aria-hidden="true" className="text-xs opacity-45">
              /
            </span>
            <span className="type-label text-[var(--secondary)]">{project.category}</span>
          </div>

          <div className="flex items-center justify-between gap-4">
            <h3
              className={`${
                isFeatured ? "type-featured-title" : "type-secondary-title"
              } text-[var(--foreground)] transition-colors duration-[260ms] group-focus-within:text-[var(--primary)] group-hover:text-[var(--primary)]`}
            >
              {project.title}
            </h3>
            <DiagonalArrow className="shrink-0 text-[var(--muted-foreground)] transition-[transform,color] duration-[280ms] ease-[var(--ease-standard)] group-focus-within:translate-x-1 group-focus-within:-translate-y-1 group-focus-within:text-[var(--primary)] group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-[var(--primary)]" />
          </div>

          {isFeatured ? (
            <p className="type-small line-clamp-2 max-w-[58ch] pt-0.5 text-[var(--muted-foreground)]">
              {project.summary}
            </p>
          ) : null}
        </div>
      </Link>
    </article>
  );
}
