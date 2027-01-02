"use client";

import { Button } from "@/components/ui/button";

interface ProjectEmptyStateProps {
  readonly searchQuery: string;
  readonly activeCategory: string;
  readonly onReset: () => void;
}

export function ProjectEmptyState({
  searchQuery,
  activeCategory,
  onReset,
}: ProjectEmptyStateProps) {
  return (
    <div
      role="status"
      className="mx-auto flex max-w-lg flex-col items-center gap-5 py-16 text-center sm:py-20"
    >
      {/* Subtle Uncharted Sky Celestial Emblem */}
      <svg
        aria-hidden="true"
        focusable="false"
        viewBox="0 0 180 92"
        fill="none"
        className="h-20 w-40 opacity-85"
      >
        <path
          d="M 16 64 A 86 48 -8 0 1 164 42"
          stroke="var(--decorative-line)"
          strokeWidth="1"
          strokeDasharray="4 6"
        />
        <path
          d="M 48 54 L 84 30 L 126 48 L 148 22"
          stroke="var(--decorative-line-soft)"
          strokeWidth="0.9"
        />
        <circle cx="48" cy="54" r="2.2" fill="var(--decorative-lavender)" />
        <path
          d="M 84 22 C 84.7 27.2 86.8 29.3 92 30 C 86.8 30.7 84.7 32.8 84 38 C 83.3 32.8 81.2 30.7 76 30 C 81.2 29.3 83.3 27.2 84 22 Z"
          fill="var(--decorative-gold)"
        />
        <circle cx="126" cy="48" r="2" fill="var(--decorative-rose)" />
        <circle cx="148" cy="22" r="2.2" fill="var(--decorative-gold)" />
      </svg>

      <div className="flex flex-col gap-2">
        <h2 className="type-h3 text-[var(--foreground)]">No matching projects found</h2>
        <p className="type-small text-[var(--muted-foreground)]">
          {searchQuery.trim()
            ? `No archived works match "${searchQuery.trim()}"${
                activeCategory !== "All Projects" ? ` inside ${activeCategory}` : ""
              }.`
            : `No archived works are currently listed under ${activeCategory}.`}
        </p>
      </div>

      <Button variant="secondary" onClick={onReset} className="rounded-full px-6">
        Reset Filters
      </Button>
    </div>
  );
}
