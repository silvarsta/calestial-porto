"use client";

import { useCallback, useMemo } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import type { ProjectRecord, ProjectSortOption, ProjectViewMode } from "@/features/projects/model";
import {
  ALL_CATEGORIES_VALUE,
  filterAndSortProjects,
  getProjectCategories,
} from "@/features/projects/queries";
import {
  parseArchiveSearchParams,
  serializeArchiveSearchParams,
  type ParsedArchiveParams,
} from "@/features/projects/presentation";
import { ProjectToolbar } from "./project-toolbar";
import { ProjectGallery } from "./project-gallery";
import { ProjectIndex } from "./project-index";
import { ProjectEmptyState } from "./project-empty-state";

interface ProjectArchiveWorkspaceProps {
  readonly projects: readonly ProjectRecord[];
}

export function ProjectArchiveWorkspace({ projects }: ProjectArchiveWorkspaceProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const categories = useMemo(() => getProjectCategories(projects), [projects]);

  // URL search params are the single source of truth so filters survive reload, sharing, and back/forward navigation
  const activeState = useMemo(
    () => parseArchiveSearchParams(new URLSearchParams(searchParams.toString()), categories),
    [searchParams, categories]
  );

  const filteredProjects = useMemo(
    () =>
      filterAndSortProjects(projects, {
        category: activeState.category,
        search: activeState.search,
        sort: activeState.sort,
      }),
    [projects, activeState.category, activeState.search, activeState.sort]
  );

  const updateQuery = useCallback(
    (patch: Partial<ParsedArchiveParams>) => {
      const nextState: ParsedArchiveParams = {
        ...activeState,
        ...patch,
      };
      const query = serializeArchiveSearchParams(nextState);
      const nextUrl = query ? `${pathname}?${query}` : pathname;
      router.replace(nextUrl, { scroll: false });
    },
    [activeState, pathname, router]
  );

  const handleCategoryChange = useCallback(
    (category: string) => updateQuery({ category }),
    [updateQuery]
  );

  const handleSearchChange = useCallback(
    (search: string) => updateQuery({ search }),
    [updateQuery]
  );

  const handleSortChange = useCallback(
    (sort: ProjectSortOption) => updateQuery({ sort }),
    [updateQuery]
  );

  const handleViewChange = useCallback(
    (view: ProjectViewMode) => updateQuery({ view }),
    [updateQuery]
  );

  const handleReset = useCallback(() => {
    updateQuery({
      category: ALL_CATEGORIES_VALUE,
      search: "",
      sort: "newest",
    });
  }, [updateQuery]);

  const hasActiveFilters =
    activeState.category !== ALL_CATEGORIES_VALUE ||
    activeState.search.trim().length > 0 ||
    activeState.sort !== "newest";

  return (
    <section aria-label="Project archive explorer" className="flex flex-col gap-10 lg:gap-12">
      <ProjectToolbar
        categories={categories}
        activeCategory={activeState.category}
        searchQuery={activeState.search}
        sort={activeState.sort}
        view={activeState.view}
        visibleCount={filteredProjects.length}
        totalCount={projects.length}
        hasActiveFilters={hasActiveFilters}
        onCategoryChange={handleCategoryChange}
        onSearchChange={handleSearchChange}
        onSortChange={handleSortChange}
        onViewChange={handleViewChange}
        onReset={handleReset}
      />

      {filteredProjects.length === 0 ? (
        <ProjectEmptyState
          searchQuery={activeState.search}
          activeCategory={activeState.category}
          onReset={handleReset}
        />
      ) : (
        <div key={activeState.view} className="transition-opacity duration-200">
          {activeState.view === "index" ? (
            <ProjectIndex projects={filteredProjects} />
          ) : (
            <ProjectGallery projects={filteredProjects} />
          )}
        </div>
      )}
    </section>
  );
}
