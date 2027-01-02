import Image from "next/image";
import type { ImageAsset, ProjectRecord } from "@/features/projects/model";
import { formatDisplayDomain, getVisualThemeTokens } from "@/features/projects/presentation";

interface ProjectPresentationProps {
  readonly project: ProjectRecord;
  readonly aspectClass: string;
  readonly sizes: string;
  readonly celestialAccent?: "orbit-top-right" | "orbit-bottom-left" | "star-cluster" | "none";
  readonly prioritizeImage?: boolean;
}

function StageCelestialAccent({
  accent,
}: {
  readonly accent: "orbit-top-right" | "orbit-bottom-left" | "star-cluster" | "none";
}) {
  if (accent === "none") return null;

  if (accent === "orbit-top-right") {
    return (
      <svg
        aria-hidden="true"
        focusable="false"
        viewBox="0 0 320 200"
        fill="none"
        className="pointer-events-none absolute -top-5 -right-6 h-40 w-60 opacity-45"
      >
        <path
          d="M 40 162 A 156 96 -14 0 1 304 42"
          stroke="var(--decorative-gold)"
          strokeWidth="0.9"
          strokeDasharray="4 6"
        />
        <circle cx="242" cy="48" r="2.1" fill="var(--decorative-gold)" />
        <circle cx="152" cy="96" r="1.4" fill="var(--decorative-rose)" />
      </svg>
    );
  }

  if (accent === "orbit-bottom-left") {
    return (
      <svg
        aria-hidden="true"
        focusable="false"
        viewBox="0 0 320 180"
        fill="none"
        className="pointer-events-none absolute -bottom-6 -left-6 h-36 w-56 opacity-40"
      >
        <path
          d="M 12 36 A 146 92 18 0 0 264 156"
          stroke="var(--decorative-lavender)"
          strokeWidth="0.9"
        />
        <circle cx="94" cy="116" r="2" fill="var(--decorative-gold)" />
      </svg>
    );
  }

  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 180 120"
      fill="none"
      className="pointer-events-none absolute top-3 right-3 h-24 w-36 opacity-45"
    >
      <path
        d="M 30 34 L 78 22 L 128 46 L 154 20"
        stroke="var(--decorative-line)"
        strokeWidth="0.85"
      />
      <circle cx="30" cy="34" r="1.8" fill="var(--decorative-gold)" />
      <circle cx="78" cy="22" r="2.2" fill="var(--decorative-rose)" />
      <circle cx="128" cy="46" r="1.6" fill="var(--decorative-lavender)" />
      <circle cx="154" cy="20" r="2" fill="var(--decorative-gold)" />
    </svg>
  );
}

function AestheticFallbackPlate({ project }: { readonly project: ProjectRecord }) {
  const monogram = project.title
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase() ?? "")
    .join("");

  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden rounded-[12px] border border-[var(--border-strong)]/40 bg-[var(--surface-elevated)]/75 p-6 text-center">
      <svg
        aria-hidden="true"
        focusable="false"
        viewBox="0 0 240 160"
        fill="none"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-45"
      >
        <ellipse
          cx="120"
          cy="80"
          rx="92"
          ry="44"
          transform="rotate(-14 120 80)"
          stroke="var(--decorative-gold)"
          strokeWidth="0.8"
          strokeDasharray="4 6"
        />
        <circle cx="52" cy="54" r="2" fill="var(--decorative-gold)" />
        <circle cx="188" cy="104" r="2.2" fill="var(--decorative-rose)" />
      </svg>
      <span className="font-serif text-4xl italic text-[var(--primary)]/85">{monogram}</span>
      <span className="type-label mt-2 text-[var(--secondary)]">{project.projectType}</span>
    </div>
  );
}

function getSecondaryAssets(project: ProjectRecord): readonly ImageAsset[] {
  const gallery = project.gallery ?? [];
  if (gallery.length > 1) return gallery.slice(1);
  if (project.secondaryImage) return [project.secondaryImage];
  return [];
}

export function ProjectPresentation({
  project,
  aspectClass,
  sizes,
  celestialAccent = "orbit-top-right",
  prioritizeImage = false,
}: ProjectPresentationProps) {
  const theme = getVisualThemeTokens(project.visualTheme);
  const cover = project.coverImage ?? project.primaryImage;
  const secondaryAssets = getSecondaryAssets(project);
  const domain = formatDisplayDomain(project.liveUrl);

  return (
    <div
      className={`relative w-full overflow-hidden rounded-[18px] border border-[var(--border)]/75 transition-[border-color,box-shadow] duration-[360ms] ease-[var(--ease-standard)] group-focus-within:border-[var(--decorative-gold)]/60 group-hover:border-[var(--decorative-gold)]/55 ${aspectClass}`}
      style={{ backgroundColor: theme.frameBg }}
    >
      <StageCelestialAccent accent={celestialAccent} />

      {/* Subtle product-tinted ambient lighting response on hover/focus */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-[380ms] group-focus-within:opacity-100 group-hover:opacity-100"
        style={{
          background: `radial-gradient(circle at 52% 46%, ${theme.glowColor} 0%, transparent 72%)`,
        }}
      />

      {!cover ? (
        <div className="relative h-full w-full p-5 sm:p-7">
          <AestheticFallbackPlate project={project} />
        </div>
      ) : project.presentationVariant === "editorial-landscape" ? (
        /* D. Editorial Landscape: immersive cultural/heritage visual composition with controlled framing */
        <div className="relative h-full w-full p-3 sm:p-4">
          <div className="relative h-full w-full overflow-hidden rounded-[13px] border border-black/10 bg-[var(--surface-elevated)] shadow-[var(--shadow-floating)] transition-transform duration-[420ms] ease-[var(--ease-standard)] group-focus-within:-translate-y-1 group-hover:-translate-y-1">
            <Image
              src={cover.src}
              alt={project.imageAlt ?? cover.alt}
              width={cover.width}
              height={cover.height}
              priority={prioritizeImage}
              sizes={sizes}
              className="h-full w-full object-cover object-center transition-transform duration-[540ms] ease-[var(--ease-standard)] group-focus-within:scale-[1.03] group-hover:scale-[1.03]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"
            />
          </div>

          {secondaryAssets[0] ? (
            <div className="absolute right-5 bottom-5 hidden h-[40%] w-[36%] overflow-hidden rounded-[9px] border border-white/35 bg-[var(--surface-elevated)] shadow-[var(--shadow-floating)] transition-transform duration-[440ms] ease-[var(--ease-standard)] group-focus-within:translate-x-0.5 group-focus-within:-translate-y-1 group-hover:translate-x-0.5 group-hover:-translate-y-1 sm:block">
              <Image
                src={secondaryAssets[0].src}
                alt={secondaryAssets[0].alt}
                width={secondaryAssets[0].width}
                height={secondaryAssets[0].height}
                sizes="(max-width: 1024px) 32vw, 240px"
                className="h-full w-full object-cover object-top"
              />
            </div>
          ) : null}
        </div>
      ) : project.presentationVariant === "mobile-showcase" ? (
        /* B. Mobile Showcase: respects existing device frames inside asset without adding double bezels */
        <div className="relative flex h-full w-full items-center justify-center p-4 sm:p-6">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-7 top-4 bottom-3 rounded-[14px] border border-[var(--border-strong)]/30 bg-[#fffdf8]/60 transition-transform duration-[420ms] ease-[var(--ease-standard)] group-hover:translate-y-0.5"
          />
          <div className="relative h-full w-full overflow-hidden rounded-[13px] border border-black/8 bg-[#fffdf8] p-2.5 shadow-[var(--shadow-floating)] transition-transform duration-[380ms] ease-[var(--ease-standard)] group-focus-within:-translate-y-1.5 group-hover:-translate-y-1.5 sm:p-3">
            <Image
              src={cover.src}
              alt={project.imageAlt ?? cover.alt}
              width={cover.width}
              height={cover.height}
              priority={prioritizeImage}
              sizes={sizes}
              className="h-full w-full object-contain transition-transform duration-[420ms] ease-[var(--ease-standard)] group-focus-within:scale-[1.02] group-hover:scale-[1.02]"
            />
          </div>
        </div>
      ) : project.presentationVariant === "research-visualization" ? (
        /* E. Research Visualization: high-contrast optical frame preserving pipeline readability in both themes */
        <div className="relative flex h-full w-full flex-col justify-between p-4 sm:p-6">
          <div className="relative flex flex-1 flex-col overflow-hidden rounded-[13px] border border-[var(--decorative-gold)]/28 bg-[#12111d] shadow-[var(--shadow-floating)] transition-transform duration-[380ms] ease-[var(--ease-standard)] group-focus-within:-translate-y-1 group-hover:-translate-y-1">
            <div
              aria-hidden="true"
              className="flex items-center justify-between border-b border-white/10 px-3.5 py-2 text-[10px] font-mono tracking-wider text-[#dcd4eb]/85"
            >
              <span>PIPELINE · INDOLER + INDOLEGALBERT</span>
              <span className="text-[#dcc39b]">22,630 CASES</span>
            </div>
            <div className="relative flex-1 overflow-hidden p-1.5 sm:p-2">
              <Image
                src={cover.src}
                alt={project.imageAlt ?? cover.alt}
                width={cover.width}
                height={cover.height}
                priority={prioritizeImage}
                sizes={sizes}
                className="h-full w-full scale-[1.12] object-contain transition-transform duration-[420ms] ease-[var(--ease-standard)] group-focus-within:scale-[1.15] group-hover:scale-[1.15]"
              />
            </div>
          </div>
        </div>
      ) : project.presentationVariant === "multi-screen" && secondaryAssets[0] ? (
        /* F. Multi-Screen Composition: overlapping role/module interfaces with depth shift */
        <div className="relative h-full w-full p-4 sm:p-6">
          {/* Optional third subtle interface sheet behind primary */}
          {secondaryAssets[1] ? (
            <div className="absolute top-3 right-4 hidden h-[54%] w-[46%] overflow-hidden rounded-[10px] border border-black/10 bg-[var(--surface-elevated)] opacity-88 shadow-[var(--shadow-subtle)] transition-transform duration-[460ms] ease-[var(--ease-standard)] group-focus-within:translate-x-1 group-focus-within:-translate-y-1 group-hover:translate-x-1 group-hover:-translate-y-1 sm:block">
              <Image
                src={secondaryAssets[1].src}
                alt={secondaryAssets[1].alt}
                width={secondaryAssets[1].width}
                height={secondaryAssets[1].height}
                sizes="(max-width: 1024px) 40vw, 260px"
                className="h-full w-full object-cover object-top"
              />
            </div>
          ) : null}

          {/* Primary browser interface */}
          <div className="relative flex h-[82%] w-[84%] flex-col overflow-hidden rounded-[11px] border border-black/10 bg-[var(--surface-elevated)] shadow-[var(--shadow-floating)] transition-transform duration-[380ms] ease-[var(--ease-standard)] group-focus-within:-translate-y-1 group-hover:-translate-y-1">
            <div
              aria-hidden="true"
              className="flex h-6 shrink-0 items-center gap-1.5 border-b border-[var(--border)]/75 bg-[var(--surface)]/92 px-3"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--border-strong)]/65" />
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--border-strong)]/45" />
              {domain ? (
                <span className="ml-1.5 truncate font-mono text-[10px] text-[var(--muted-foreground)]/85">
                  {domain}
                </span>
              ) : null}
            </div>
            <div className="relative flex-1 overflow-hidden">
              <Image
                src={cover.src}
                alt={project.imageAlt ?? cover.alt}
                width={cover.width}
                height={cover.height}
                priority={prioritizeImage}
                sizes={sizes}
                className="h-full w-full object-cover object-left-top"
              />
            </div>
          </div>

          {/* Overlapping secondary interface */}
          <div className="absolute right-4 bottom-4 h-[58%] w-[56%] overflow-hidden rounded-[10px] border border-black/12 bg-[var(--surface-elevated)] shadow-[var(--shadow-floating)] transition-transform duration-[420ms] ease-[var(--ease-standard)] group-focus-within:translate-x-1 group-focus-within:-translate-y-1.5 group-hover:translate-x-1 group-hover:-translate-y-1.5 sm:right-6 sm:bottom-5">
            <Image
              src={secondaryAssets[0].src}
              alt={secondaryAssets[0].alt}
              width={secondaryAssets[0].width}
              height={secondaryAssets[0].height}
              sizes="(max-width: 1024px) 48vw, 320px"
              className="h-full w-full object-cover object-top"
            />
          </div>
        </div>
      ) : project.presentationVariant === "dashboard-perspective" && secondaryAssets[0] ? (
        /* C. Dashboard Perspective: readable information system frame + layered detail workflow */
        <div className="relative h-full w-full p-4 sm:p-6">
          <div className="relative flex h-[84%] w-[88%] flex-col overflow-hidden rounded-[12px] border border-black/10 bg-[var(--surface-elevated)] shadow-[var(--shadow-floating)] transition-transform duration-[380ms] ease-[var(--ease-standard)] group-focus-within:-translate-y-1 group-hover:-translate-y-1">
            <div
              aria-hidden="true"
              className="flex h-6 shrink-0 items-center justify-between border-b border-[var(--border)]/75 bg-[var(--surface)]/92 px-3"
            >
              <div className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--border-strong)]/65" />
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--border-strong)]/45" />
              </div>
              <span className="font-mono text-[9.5px] text-[var(--muted-foreground)]/80">
                {project.projectType}
              </span>
            </div>
            <div className="relative flex-1 overflow-hidden">
              <Image
                src={cover.src}
                alt={project.imageAlt ?? cover.alt}
                width={cover.width}
                height={cover.height}
                priority={prioritizeImage}
                sizes={sizes}
                className="h-full w-full object-cover object-left-top"
              />
            </div>
          </div>

          <div className="absolute right-4 bottom-4 h-[54%] w-[54%] overflow-hidden rounded-[10px] border border-black/12 bg-[var(--surface-elevated)] shadow-[var(--shadow-floating)] transition-transform duration-[430ms] ease-[var(--ease-standard)] group-focus-within:translate-x-1 group-focus-within:-translate-y-1.5 group-hover:translate-x-1 group-hover:-translate-y-1.5 sm:right-6 sm:bottom-5">
            <Image
              src={secondaryAssets[0].src}
              alt={secondaryAssets[0].alt}
              width={secondaryAssets[0].width}
              height={secondaryAssets[0].height}
              sizes="(max-width: 1024px) 46vw, 310px"
              className="h-full w-full object-cover object-left-top"
            />
          </div>
        </div>
      ) : (
        /* A. Layered Browser (default for web portals & CMS) */
        <div className="relative flex h-full w-full items-center justify-center p-4 sm:p-6">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-7 top-3 bottom-6 rounded-[13px] border border-[var(--border-strong)]/35 bg-[var(--surface-elevated)]/55 transition-transform duration-[420ms] ease-[var(--ease-standard)] group-hover:translate-x-1 group-hover:-translate-y-0.5"
          />
          <div className="relative flex h-full w-full flex-col overflow-hidden rounded-[12px] border border-black/10 bg-[var(--surface-elevated)] shadow-[var(--shadow-floating)] transition-transform duration-[380ms] ease-[var(--ease-standard)] group-focus-within:-translate-y-1.5 group-hover:-translate-y-1.5">
            <div
              aria-hidden="true"
              className="flex h-7 shrink-0 items-center gap-1.5 border-b border-[var(--border)]/75 bg-[var(--surface)]/92 px-3.5"
            >
              <span className="h-2 w-2 rounded-full bg-[var(--border-strong)]/60" />
              <span className="h-2 w-2 rounded-full bg-[var(--border-strong)]/45" />
              <span className="h-2 w-2 rounded-full bg-[var(--border-strong)]/35" />
              {domain ? (
                <span className="ml-2 truncate font-mono text-[10px] tracking-tight text-[var(--muted-foreground)]/85">
                  {domain}
                </span>
              ) : null}
            </div>
            <div className="relative flex-1 overflow-hidden">
              <Image
                src={cover.src}
                alt={project.imageAlt ?? cover.alt}
                width={cover.width}
                height={cover.height}
                priority={prioritizeImage}
                sizes={sizes}
                className="h-full w-full object-cover object-top transition-transform duration-[440ms] ease-[var(--ease-standard)] group-focus-within:scale-[1.02] group-hover:scale-[1.02]"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
