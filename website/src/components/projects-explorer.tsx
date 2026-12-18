"use client";

import { useState } from "react";
import { ProjectCard } from "@/components/project-card";
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  type ProjectCategory,
} from "@/data/projects";
import { cn } from "@/lib/utils";

export function ProjectsExplorer() {
  const [selectedCategory, setSelectedCategory] =
    useState<ProjectCategory>("All");

  const filteredProjects =
    selectedCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((project) =>
          project.categories.includes(selectedCategory)
        );

  return (
    <div>
      <div
        role="tablist"
        aria-label="Filter projects by category"
        className="flex flex-wrap items-center gap-2 pb-8"
      >
        {PROJECT_CATEGORIES.map((category) => {
          const active = selectedCategory === category;
          const count =
            category === "All"
              ? PROJECTS.length
              : PROJECTS.filter((p) => p.categories.includes(category)).length;

          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedCategory(category)}
              className={cn(
                "inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-mono transition-colors cursor-pointer",
                active
                  ? "border-accent-primary bg-accent-cta-bg text-accent-cta-fg"
                  : "border-border-subtle bg-bg-elevated text-text-secondary hover:border-border-strong hover:text-text-primary"
              )}
            >
              <span>{category}</span>
              <span
                className={cn(
                  "text-[10px]",
                  active ? "text-accent-cta-fg/80" : "text-text-muted"
                )}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {filteredProjects.map((project) => (
          <ProjectCard
            key={project.slug}
            project={project}
            featuredLayout={project.featured && selectedCategory === "All"}
          />
        ))}
      </div>
    </div>
  );
}
