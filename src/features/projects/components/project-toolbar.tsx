"use client";

import { useId } from "react";
import type { ProjectSortOption, ProjectViewMode } from "@/features/projects/model";
import { ALL_CATEGORIES_VALUE } from "@/features/projects/queries";
import { FourPointStar } from "@/components/celestial/celestial-primitives";

interface ProjectToolbarProps {
  readonly categories: readonly string[];
  readonly activeCategory: string;
  readonly searchQuery: string;
  readonly sort: ProjectSortOption;
  readonly view: ProjectViewMode;
  readonly visibleCount: number;
  readonly totalCount: number;
  readonly hasActiveFilters: boolean;
  readonly onCategoryChange: (category: string) => void;
  readonly onSearchChange: (value: string) => void;
  readonly onSortChange: (sort: ProjectSortOption) => void;
  readonly onViewChange: (view: ProjectViewMode) => void;
  readonly onReset: () => void;
}

function SearchIcon() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      className="shrink-0 text-[var(--muted-foreground)]"
    >
      <circle cx="10.5" cy="10.5" r="6.5" stroke="currentColor" strokeWidth="1.5" />
      <path d="M15.5 15.5L20 20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function GalleryViewIcon() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      width="16"
      height="16"
      viewBox="0 0 20 20"
      fill="none"
    >
      <rect
        x="2"
        y="2.5"
        width="9.5"
        height="6.5"
        rx="1.2"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <rect
        x="13.5"
        y="2.5"
        width="4.5"
        height="6.5"
        rx="1.2"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <rect
        x="2"
        y="11"
        width="5.5"
        height="6.5"
        rx="1.2"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <rect
        x="9.5"
        y="11"
        width="8.5"
        height="6.5"
        rx="1.2"
        stroke="currentColor"
        strokeWidth="1.4"
      />
    </svg>
  );
}

function IndexViewIcon() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      width="16"
      height="16"
      viewBox="0 0 20 20"
      fill="none"
    >
      <path
        d="M2.5 5H17.5M2.5 10H17.5M2.5 15H17.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function ProjectToolbar({
  categories,
  activeCategory,
  searchQuery,
  sort,
  view,
  visibleCount,
  totalCount,
  hasActiveFilters,
  onCategoryChange,
  onSearchChange,
  onSortChange,
  onViewChange,
  onReset,
}: ProjectToolbarProps) {
  const searchInputId = useId();
  const sortSelectId = useId();
  const allTabs = [ALL_CATEGORIES_VALUE, ...categories];

  return (
    <div className="flex flex-col gap-5 border-b border-[var(--border)] pb-5">
      {/* Top Row: Editorial Category Text Navigation + Compact Search/Sort/View Controls */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-8">
        {/* Scrollable Editorial Category Navigation with subtle edge fade cue on mobile */}
        <div className="relative min-w-0 flex-1">
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="-mx-1 flex items-center gap-x-5 overflow-x-auto px-1 pb-1 [scrollbar-width:none] sm:gap-x-6 [&::-webkit-scrollbar]:hidden"
          >
            {allTabs.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => onCategoryChange(category)}
                  className={`type-nav relative inline-flex min-h-11 shrink-0 items-center gap-1.5 whitespace-nowrap py-2 transition-colors duration-[220ms] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)] ${
                    isSelected
                      ? "text-[var(--primary)]"
                      : "text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                  }`}
                >
                  {isSelected ? (
                    <FourPointStar size={9} className="shrink-0 text-[var(--decorative-gold)]" />
                  ) : null}
                  <span>{category}</span>
                  {isSelected ? (
                    <span
                      aria-hidden="true"
                      className="absolute right-0 bottom-0 left-0 h-[1.5px] bg-[var(--primary)]"
                    />
                  ) : null}
                </button>
              );
            })}
          </div>
          {/* Visual scroll cue on small viewports */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 right-0 bottom-1 w-8 bg-gradient-to-l from-[var(--background)] to-transparent md:hidden"
          />
        </div>

        {/* Right Controls: Minimal Search + Sort + View Switcher */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-3 sm:flex-nowrap lg:shrink-0">
          {/* Compact editorial search */}
          <div className="relative flex min-h-11 min-w-0 flex-1 items-center gap-2 border-b border-[var(--border-strong)]/65 pb-1 transition-colors focus-within:border-[var(--primary)] sm:w-52 sm:flex-initial lg:w-56">
            <label htmlFor={searchInputId} className="sr-only">
              Search projects by title, description, or technology
            </label>
            <SearchIcon />
            <input
              id={searchInputId}
              type="search"
              value={searchQuery}
              onChange={(event) => onSearchChange(event.target.value)}
              placeholder="Search title or stack..."
              className="type-small min-w-0 flex-1 bg-transparent text-[var(--foreground)] placeholder:text-[var(--muted-foreground)]/75 focus:outline-none"
            />
            {searchQuery ? (
              <button
                type="button"
                aria-label="Clear search query"
                onClick={() => onSearchChange("")}
                className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs text-[var(--muted-foreground)] transition-colors hover:bg-[var(--surface)] hover:text-[var(--foreground)]"
              >
                &times;
              </button>
            ) : null}
          </div>

          {/* Sort select + Gallery/Index view toggle */}
          <div className="flex items-center gap-3">
            <div className="inline-flex min-h-11 items-center gap-1.5 border-b border-[var(--border-strong)]/65 pb-1">
              <label htmlFor={sortSelectId} className="type-caption text-[var(--muted-foreground)]">
                Sort
              </label>
              <select
                id={sortSelectId}
                value={sort}
                onChange={(event) =>
                  onSortChange(event.target.value === "oldest" ? "oldest" : "newest")
                }
                className="type-caption bg-transparent pr-1 text-[var(--foreground)] focus:outline-none"
              >
                <option
                  value="newest"
                  className="bg-[var(--surface-elevated)] text-[var(--foreground)]"
                >
                  Newest
                </option>
                <option
                  value="oldest"
                  className="bg-[var(--surface-elevated)] text-[var(--foreground)]"
                >
                  Oldest
                </option>
              </select>
            </div>

            <div
              role="group"
              aria-label="Archive layout view"
              className="inline-flex items-center gap-1 border-l border-[var(--border)] pl-3"
            >
              <button
                type="button"
                aria-label="Gallery view"
                aria-pressed={view === "gallery"}
                onClick={() => onViewChange("gallery")}
                className={`inline-flex h-10 w-10 items-center justify-center rounded-[var(--radius-sm)] transition-colors duration-[200ms] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)] ${
                  view === "gallery"
                    ? "bg-[var(--accent)] text-[var(--primary)]"
                    : "text-[var(--muted-foreground)] hover:bg-[var(--surface)] hover:text-[var(--foreground)]"
                }`}
              >
                <GalleryViewIcon />
              </button>
              <button
                type="button"
                aria-label="Index list view"
                aria-pressed={view === "index"}
                onClick={() => onViewChange("index")}
                className={`inline-flex h-10 w-10 items-center justify-center rounded-[var(--radius-sm)] transition-colors duration-[200ms] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)] ${
                  view === "index"
                    ? "bg-[var(--accent)] text-[var(--primary)]"
                    : "text-[var(--muted-foreground)] hover:bg-[var(--surface)] hover:text-[var(--foreground)]"
                }`}
              >
                <IndexViewIcon />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Sub-Row: Dynamic Result Count & Inline Reset Action */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p aria-live="polite" className="type-caption text-[var(--muted-foreground)]">
          Showing <span className="font-mono text-[var(--foreground)]">{visibleCount}</span> of{" "}
          <span className="font-mono text-[var(--foreground)]">{totalCount}</span>{" "}
          {totalCount === 1 ? "project" : "projects"}
          {activeCategory !== ALL_CATEGORIES_VALUE ? ` in ${activeCategory}` : ""}
          {searchQuery.trim() ? ` matching "${searchQuery.trim()}"` : ""}
        </p>

        {hasActiveFilters ? (
          <button
            type="button"
            onClick={onReset}
            className="type-caption inline-flex min-h-9 items-center gap-1.5 border-b border-[var(--border-strong)]/70 pb-0.5 text-[var(--primary)] transition-colors hover:border-[var(--primary)] hover:text-[var(--primary-hover)] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[var(--focus-ring)]"
          >
            <span>Reset filters</span>
          </button>
        ) : null}
      </div>
    </div>
  );
}
