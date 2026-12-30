"use client";

import { useEffect, useId, useRef } from "react";
import Image from "next/image";
import type { ImageAsset } from "@/features/projects/model";

interface CelestialPortraitProps {
  readonly image: ImageAsset;
  readonly className?: string;
}

const SIGNATURE_STARS = [
  { id: "s1", x: 372, y: 68, r: 2.6, gold: true, cls: "motion-twinkle-a" },
  { id: "s2", x: 432, y: 112, r: 2.1, gold: false, cls: "motion-twinkle-b" },
  { id: "s3", x: 458, y: 184, r: 2.8, gold: true, cls: "motion-twinkle-c" },
  { id: "s4", x: 438, y: 266, r: 1.9, gold: false, cls: "motion-twinkle-a" },
  { id: "s5", x: 76, y: 116, r: 2.2, gold: false, cls: "motion-twinkle-b" },
  { id: "s6", x: 46, y: 204, r: 2.5, gold: true, cls: "motion-twinkle-c" },
  { id: "s7", x: 64, y: 312, r: 2.0, gold: false, cls: "motion-twinkle-a" },
  { id: "s8", x: 116, y: 392, r: 2.4, gold: true, cls: "motion-twinkle-b" },
] as const;

export function CelestialPortrait({ image, className = "" }: CelestialPortraitProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const portraitLayerRef = useRef<HTMLDivElement>(null);
  const frontOrbitRef = useRef<SVGSVGElement>(null);
  const rearOrbitRef = useRef<SVGSVGElement>(null);
  const clipId = useId();
  const arcFadeId = useId();
  const glowId = useId();

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!canHover || prefersReduced) return;

    let rafId = 0;
    const handleMove = (event: PointerEvent) => {
      if (document.documentElement.dataset.motion === "paused") return;
      const rect = container.getBoundingClientRect();
      const nx = (event.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
      const ny = (event.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
      const cx = Math.max(-1, Math.min(1, nx));
      const cy = Math.max(-1, Math.min(1, ny));

      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        if (portraitLayerRef.current) {
          portraitLayerRef.current.style.transform = `translate3d(${(cx * 3.5).toFixed(2)}px, ${(cy * 2.2).toFixed(2)}px, 0)`;
        }
        if (frontOrbitRef.current) {
          frontOrbitRef.current.style.transform = `translate3d(${(cx * -5.5).toFixed(2)}px, ${(cy * -3.5).toFixed(2)}px, 0)`;
        }
        if (rearOrbitRef.current) {
          rearOrbitRef.current.style.transform = `translate3d(${(cx * 2.5).toFixed(2)}px, ${(cy * 1.8).toFixed(2)}px, 0)`;
        }
      });
    };

    const handleLeave = () => {
      cancelAnimationFrame(rafId);
      if (portraitLayerRef.current) portraitLayerRef.current.style.transform = "";
      if (frontOrbitRef.current) frontOrbitRef.current.style.transform = "";
      if (rearOrbitRef.current) rearOrbitRef.current.style.transform = "";
    };

    container.addEventListener("pointermove", handleMove, { passive: true });
    container.addEventListener("pointerleave", handleLeave);
    return () => {
      cancelAnimationFrame(rafId);
      container.removeEventListener("pointermove", handleMove);
      container.removeEventListener("pointerleave", handleLeave);
    };
  }, []);

  const scale = (image.scale ?? 1.06) * 1.04;
  const objectPosition = image.objectPosition ?? "50% 8%";

  return (
    <div
      ref={containerRef}
      className={`relative mx-auto aspect-square w-full max-w-[360px] select-none sm:max-w-[440px] lg:max-w-[530px] ${className}`.trim()}
    >
      <svg aria-hidden="true" width="0" height="0" className="absolute">
        <defs>
          <clipPath id={clipId} clipPathUnits="objectBoundingBox">
            <path d="M -0.08 -0.08 L 0.945 -0.08 L 0.945 0.54 A 0.425 0.425 0 0 1 0.52 0.965 L -0.08 0.965 Z" />
          </clipPath>
        </defs>
      </svg>

      {/* Layered Celestial Portrait Halo (dusty pink, muted violet, warm champagne) */}
      <div
        aria-hidden="true"
        className="motion-glow-breathe pointer-events-none absolute -inset-12 rounded-full opacity-90"
        style={{
          background:
            "radial-gradient(circle at 54% 48%, var(--aurora-secondary) 0%, var(--aurora-primary) 36%, var(--aurora-tertiary) 56%, transparent 72%)",
        }}
      />

      {/* Soft organic backdrop circle */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute rounded-full"
        style={{
          left: "9%",
          top: "11%",
          width: "85%",
          height: "85%",
          background:
            "linear-gradient(150deg, var(--portrait-backdrop-start) 0%, var(--portrait-backdrop-end) 100%)",
          boxShadow: "var(--shadow-floating)",
        }}
      />

      {/* Rear asymmetric elliptical orbits + signature constellation */}
      <svg
        ref={rearOrbitRef}
        aria-hidden="true"
        focusable="false"
        viewBox="0 0 500 500"
        fill="none"
        className="pointer-events-none absolute inset-0 z-[15] h-full w-full overflow-visible transition-transform duration-300 ease-[var(--ease-standard)]"
      >
        <defs>
          <linearGradient id={arcFadeId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--decorative-gold)" stopOpacity="0.82" />
            <stop offset="55%" stopColor="var(--decorative-lavender)" stopOpacity="0.48" />
            <stop offset="100%" stopColor="var(--decorative-rose)" stopOpacity="0.06" />
          </linearGradient>
          <filter id={glowId} x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="2.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Orbit 1: Rear solid tilted ellipse arc */}
        <g transform="rotate(-24 252 272)">
          <path
            d="M 8 272 A 244 96 0 0 1 496 272"
            stroke={`url(#${arcFadeId})`}
            strokeWidth="1.2"
            pathLength={1}
            className="motion-orbit-draw"
          />
        </g>

        {/* Orbit 2: Secondary dashed angled ellipse (hidden on smallest phones for clarity) */}
        <g transform="rotate(19 252 268)" className="hidden sm:block">
          <ellipse
            cx="252"
            cy="268"
            rx="226"
            ry="116"
            stroke="var(--decorative-line-soft)"
            strokeWidth="0.95"
            strokeDasharray="5 9"
          />
        </g>

        {/* Orbit 3: Slow outer partial halo with moving celestial body */}
        <g className="motion-orbit-body-b hidden sm:block">
          <circle
            cx="252"
            cy="268"
            r="236"
            stroke="var(--decorative-line-soft)"
            strokeWidth="0.8"
            strokeDasharray="160 320 90 240"
          />
          <circle
            cx="252"
            cy="32"
            r="2.8"
            fill="var(--decorative-rose)"
            filter={`url(#${glowId})`}
          />
        </g>

        {/* Signature 8-node constellation framing portrait */}
        <path
          d="M 372 68 L 432 112 L 458 184 L 438 266"
          stroke="var(--decorative-line)"
          strokeWidth="0.95"
          strokeOpacity="0.68"
        />
        <path
          d="M 76 116 L 46 204 L 64 312 L 116 392"
          stroke="var(--decorative-line-soft)"
          strokeWidth="0.9"
          strokeDasharray="3 5"
          className="hidden sm:block"
        />

        {SIGNATURE_STARS.map((star) => (
          <circle
            key={star.id}
            cx={star.x}
            cy={star.y}
            r={star.r}
            fill={star.gold ? "var(--decorative-gold)" : "var(--decorative-lavender)"}
            className={star.cls}
          />
        ))}
      </svg>

      {/* Preserved original portrait cutout */}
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
          sizes="(max-width: 640px) 360px, (max-width: 1024px) 440px, 530px"
          className="h-full w-full object-contain object-bottom"
          style={{
            objectPosition,
            transform: `scale(${scale})`,
            transformOrigin: "50% 96%",
          }}
        />
      </div>

      {/* Front orbital arc, moving golden celestial body, and thin four-point sparkles */}
      <svg
        ref={frontOrbitRef}
        aria-hidden="true"
        focusable="false"
        viewBox="0 0 500 500"
        fill="none"
        className="pointer-events-none absolute inset-0 z-[30] h-full w-full overflow-visible transition-transform duration-300 ease-[var(--ease-standard)]"
      >
        <g transform="rotate(-24 252 272)">
          <path
            d="M 496 272 A 244 96 0 0 1 8 272"
            stroke="var(--decorative-line-strong)"
            strokeWidth="1.25"
            strokeOpacity="0.82"
            pathLength={1}
            className="motion-orbit-draw"
          />
          <circle cx="94" cy="360" r="2.6" fill="var(--decorative-gold)" />
        </g>

        {/* Moving golden celestial body */}
        <g className="motion-orbit-body-a">
          <circle cx="446" cy="252" r="3.4" fill="var(--decorative-gold)" />
          <circle cx="446" cy="252" r="7.5" stroke="var(--decorative-gold)" strokeOpacity="0.34" />
        </g>

        {/* Thin four-point sparkles */}
        <path
          d="M 396 52 C 396.6 58.5 399.5 61.4 406 62 C 399.5 62.6 396.6 65.5 396 72 C 395.4 65.5 392.5 62.6 386 62 C 392.5 61.4 395.4 58.5 396 52 Z"
          fill="var(--decorative-gold)"
          className="motion-twinkle-a"
        />
        <path
          d="M 88 370 C 88.5 375 90.8 377.3 95.8 377.8 C 90.8 378.3 88.5 380.6 88 385.6 C 87.5 380.6 85.2 378.3 80.2 377.8 C 85.2 377.3 87.5 375 88 370 Z"
          fill="var(--decorative-rose)"
          className="motion-twinkle-c"
        />

        {/* Subtle celestial dust */}
        <circle cx="132" cy="84" r="1.4" fill="var(--decorative-dust)" />
        <circle cx="416" cy="146" r="1.2" fill="var(--decorative-dust)" />
        <circle cx="388" cy="398" r="1.5" fill="var(--decorative-gold)" fillOpacity="0.6" />
        <circle cx="52" cy="264" r="1.1" fill="var(--decorative-dust)" />
      </svg>
    </div>
  );
}
