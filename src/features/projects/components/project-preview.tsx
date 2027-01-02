"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import type { ProjectRecord } from "@/features/projects/model";
import { getVisualThemeTokens } from "@/features/projects/presentation";

interface ProjectPreviewProps {
  readonly project: ProjectRecord | null;
  readonly pointer: { readonly x: number; readonly y: number } | null;
  readonly mode: "pointer" | "focus";
}

const PREVIEW_WIDTH = 304;
const PREVIEW_HEIGHT = 210;
const EDGE_MARGIN = 20;

export function ProjectPreview({ project, pointer, mode }: ProjectPreviewProps) {
  const boxRef = useRef<HTMLDivElement>(null);
  const targetRef = useRef({ x: 0, y: 0 });
  const currentRef = useRef({ x: 0, y: 0 });
  const initializedRef = useRef(false);

  useEffect(() => {
    if (!pointer || typeof window === "undefined") return;

    // Position thoughtfully to the right/above or left/below cursor so it never clips viewport or obscures the row title
    const vw = window.innerWidth;
    const vh = window.innerHeight;

    let desiredX = pointer.x + 28;
    if (desiredX + PREVIEW_WIDTH + EDGE_MARGIN > vw) {
      desiredX = pointer.x - PREVIEW_WIDTH - 28;
    }
    desiredX = Math.max(EDGE_MARGIN, Math.min(vw - PREVIEW_WIDTH - EDGE_MARGIN, desiredX));

    let desiredY = pointer.y - PREVIEW_HEIGHT * 0.52;
    desiredY = Math.max(84, Math.min(vh - PREVIEW_HEIGHT - EDGE_MARGIN, desiredY));

    targetRef.current = { x: desiredX, y: desiredY };
    if (!initializedRef.current) {
      currentRef.current = { x: desiredX, y: desiredY };
      initializedRef.current = true;
    }
  }, [pointer]);

  useEffect(() => {
    if (!project || mode !== "pointer") {
      initializedRef.current = false;
      return;
    }

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let rafId = 0;

    const tick = () => {
      const box = boxRef.current;
      if (box) {
        if (prefersReduced) {
          currentRef.current.x = targetRef.current.x;
          currentRef.current.y = targetRef.current.y;
        } else {
          currentRef.current.x += (targetRef.current.x - currentRef.current.x) * 0.14;
          currentRef.current.y += (targetRef.current.y - currentRef.current.y) * 0.14;
        }
        box.style.transform = `translate3d(${currentRef.current.x.toFixed(1)}px, ${currentRef.current.y.toFixed(1)}px, 0)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [project, mode]);

  if (!project) return null;

  const cover = project.coverImage ?? project.primaryImage;
  const theme = getVisualThemeTokens(project.visualTheme);
  const isPointerMode = mode === "pointer" && pointer !== null;

  return (
    <div
      ref={boxRef}
      aria-hidden="true"
      className={`pointer-events-none fixed z-[var(--z-foreground-accent)] hidden overflow-hidden rounded-[14px] border border-[var(--border-strong)]/60 shadow-[var(--shadow-floating)] transition-opacity duration-[220ms] lg:block ${
        isPointerMode ? "top-0 left-0" : "right-8 bottom-8"
      }`}
      style={{
        width: `${PREVIEW_WIDTH}px`,
        height: `${PREVIEW_HEIGHT}px`,
        backgroundColor: theme.frameBg,
      }}
    >
      <div className="relative flex h-full w-full flex-col p-3">
        {cover ? (
          <div className="relative flex-1 overflow-hidden rounded-[9px] border border-black/10 bg-[var(--surface-elevated)]">
            <Image
              src={cover.src}
              alt=""
              width={cover.width}
              height={cover.height}
              sizes="288px"
              className={`h-full w-full ${
                project.presentationVariant === "mobile-showcase" ||
                project.presentationVariant === "research-visualization"
                  ? "bg-[#12111d]/5 object-contain p-1"
                  : "object-cover object-top"
              }`}
            />
          </div>
        ) : (
          <div className="flex flex-1 flex-col items-center justify-center rounded-[9px] border border-[var(--border)] bg-[var(--surface-elevated)]/80">
            <span className="font-serif text-3xl italic text-[var(--primary)]">
              {project.title.slice(0, 2)}
            </span>
          </div>
        )}

        <div className="mt-2 flex items-center justify-between gap-2 px-0.5">
          <span className="truncate font-serif text-sm text-[var(--foreground)]">
            {project.title}
          </span>
          <span className="shrink-0 font-mono text-[10px] uppercase tracking-wider text-[var(--secondary)]">
            {project.category}
          </span>
        </div>
      </div>
    </div>
  );
}
