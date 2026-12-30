"use client";

import { useEffect, useId, useRef } from "react";
import Image from "next/image";
import type { ImageAsset } from "@/features/projects/model";
import { ConstellationFragment } from "@/components/celestial/constellation-fragment";
import { CrystalShard } from "@/components/celestial/crystal-shard";

interface CelestialPortraitProps {
  readonly image: ImageAsset;
  readonly className?: string;
}

/**
 * Editorial Celestial Portrait (7-layer 2.5D composition).
 *
 * Uses a single SVG clipPath so the portrait:
 * - Breaks freely above the top edge of the circle (head pop-out).
 * - Breaks freely past the left edge of the circle (asymmetric flow).
 * - Clips precisely to the circular arc along the right and bottom-right edge.
 *
 * Replacing the photo only requires editing `profile.portrait` in src/content/profile.ts.
 */
export function CelestialPortrait({ image, className = "" }: CelestialPortraitProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const portraitLayerRef = useRef<HTMLDivElement>(null);
  const frontOrbitRef = useRef<SVGSVGElement>(null);
  const clipId = useId();

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!canHover || prefersReduced) return;

    let rafId = 0;
    const handleMove = (event: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = (event.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
      const ny = (event.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
      const cx = Math.max(-1, Math.min(1, nx));
      const cy = Math.max(-1, Math.min(1, ny));

      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        if (portraitLayerRef.current) {
          portraitLayerRef.current.style.transform = `translate3d(${(cx * 5).toFixed(2)}px, ${(cy * 3).toFixed(2)}px, 0)`;
        }
        if (frontOrbitRef.current) {
          frontOrbitRef.current.style.transform = `translate3d(${(cx * -4).toFixed(2)}px, ${(cy * -2.5).toFixed(2)}px, 0)`;
        }
      });
    };

    const handleLeave = () => {
      cancelAnimationFrame(rafId);
      if (portraitLayerRef.current) portraitLayerRef.current.style.transform = "";
      if (frontOrbitRef.current) frontOrbitRef.current.style.transform = "";
    };

    container.addEventListener("pointermove", handleMove);
    container.addEventListener("pointerleave", handleLeave);
    return () => {
      cancelAnimationFrame(rafId);
      container.removeEventListener("pointermove", handleMove);
      container.removeEventListener("pointerleave", handleLeave);
    };
  }, []);

  const scale = image.scale ?? 1.06;
  const objectPosition = image.objectPosition ?? "50% 8%";

  return (
    <div
      ref={containerRef}
      className={`relative mx-auto aspect-square w-full max-w-[360px] select-none sm:max-w-[440px] lg:max-w-[500px] ${className}`.trim()}
    >
      {/* Hidden SVG clipPath definition for the asymmetric right-circle crop */}
      <svg aria-hidden="true" width="0" height="0" className="absolute">
        <defs>
          <clipPath id={clipId} clipPathUnits="objectBoundingBox">
            <path d="M -0.08 -0.08 L 0.940 -0.08 L 0.940 0.536 A 0.424 0.424 0 0 1 0.516 0.960 L -0.08 0.960 Z" />
          </clipPath>
        </defs>
      </svg>

      {/* Layer 1: Soft ambient background light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-10 rounded-full opacity-85"
        style={{
          background:
            "radial-gradient(circle at 52% 52%, var(--portrait-ambient) 0%, transparent 65%)",
        }}
      />

      {/* Layer 2: Asymmetric fading dot grid clusters (top-left & bottom-right) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[2%] -left-[8%] h-[46%] w-[44%] opacity-80"
        style={{
          backgroundImage: "radial-gradient(var(--portrait-dot) 1.3px, transparent 1.3px)",
          backgroundSize: "14px 14px",
          WebkitMaskImage: "radial-gradient(ellipse 80% 80% at 35% 40%, #000 30%, transparent 90%)",
          maskImage: "radial-gradient(ellipse 80% 80% at 35% 40%, #000 30%, transparent 90%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-[6%] bottom-[6%] h-[34%] w-[38%] opacity-75"
        style={{
          backgroundImage: "radial-gradient(var(--portrait-dot) 1.3px, transparent 1.3px)",
          backgroundSize: "14px 14px",
          WebkitMaskImage: "radial-gradient(ellipse 80% 80% at 65% 60%, #000 25%, transparent 92%)",
          maskImage: "radial-gradient(ellipse 80% 80% at 65% 60%, #000 25%, transparent 92%)",
        }}
      />

      {/* Layer 3: Large soft gradient circular backdrop (matches portrait scale) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute rounded-full"
        style={{
          left: "9.2%",
          top: "11.2%",
          width: "84.8%",
          height: "84.8%",
          background:
            "linear-gradient(155deg, var(--portrait-backdrop-start) 0%, var(--portrait-backdrop-end) 100%)",
          boxShadow: "var(--shadow-floating)",
        }}
      />

      {/* Constellation fragment behind upper-right arc (replaces heavy gold stars) */}
      <ConstellationFragment
        variant="compact"
        className="pointer-events-none absolute -top-2 -right-8 z-[12] w-[190px] opacity-85 sm:w-[230px]"
      />

      {/* Layer 4: Rear diagonal elliptical orbit arc (behind portrait) */}
      <svg
        aria-hidden="true"
        focusable="false"
        viewBox="0 0 500 500"
        fill="none"
        className="pointer-events-none absolute inset-0 z-[15] h-full w-full overflow-visible"
      >
        <g transform="rotate(-22 252 276)">
          <path
            d="M 10 276 A 242 96 0 0 1 494 276"
            stroke="var(--decorative-line)"
            strokeWidth="1.2"
            strokeOpacity="0.88"
            pathLength={1}
            className="motion-orbit-draw"
          />
          <rect
            x="408"
            y="170"
            width="6.5"
            height="6.5"
            transform="rotate(45 411.25 173.25)"
            fill="var(--secondary)"
            fillOpacity="0.85"
          />
        </g>
      </svg>

      {/* Layer 5: Transparent portrait with asymmetric right-circle crop */}
      <div
        ref={portraitLayerRef}
        className="pointer-events-none relative z-[20] h-full w-full transition-transform duration-300 ease-[var(--ease-standard)]"
        style={{ clipPath: `url(#${clipId})` }}
      >
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          priority
          sizes="(max-width: 640px) 360px, (max-width: 1024px) 440px, 500px"
          className="h-full w-full object-contain object-bottom"
          style={{
            objectPosition,
            transform: `scale(${scale})`,
            transformOrigin: "50% 96%",
          }}
        />
      </div>

      {/* Layer 6: Front diagonal orbital arc + subtle diamond nodes */}
      <svg
        ref={frontOrbitRef}
        aria-hidden="true"
        focusable="false"
        viewBox="0 0 500 500"
        fill="none"
        className="pointer-events-none absolute inset-0 z-[30] h-full w-full overflow-visible transition-transform duration-300 ease-[var(--ease-standard)]"
      >
        <g transform="rotate(-22 252 276)">
          <path
            d="M 494 276 A 242 96 0 0 1 10 276"
            stroke="var(--decorative-line)"
            strokeWidth="1.3"
            strokeOpacity="0.92"
            pathLength={1}
            className="motion-orbit-draw"
          />
          <rect
            x="456"
            y="251"
            width="7"
            height="7"
            transform="rotate(45 459.5 254.5)"
            fill="var(--primary)"
            fillOpacity="0.82"
          />
          <circle cx="96" cy="364" r="2.4" fill="var(--secondary)" fillOpacity="0.85" />
        </g>
        <circle cx="150" cy="96" r="2.1" fill="var(--secondary)" fillOpacity="0.72" />
        <circle cx="426" cy="108" r="1.8" fill="var(--primary)" fillOpacity="0.6" />
      </svg>

      {/* Layer 7: Refined floating 2.5D crystal shard accent at lower-left */}
      <CrystalShard
        floating
        className="pointer-events-none absolute bottom-[4%] -left-5 z-[35] w-[62px] sm:-left-7 sm:w-[76px] lg:w-[86px]"
      />
    </div>
  );
}
