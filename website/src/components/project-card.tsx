"use client";

import { ProjectScene } from "./project-scene";
import Link from "next/link";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import type { ProjectEntry } from "@/data/projects";


export function ProjectCard({
  project,
  featuredLayout = false,
  duplicate = false,
}: {
  project: ProjectEntry;
  featuredLayout?: boolean;
  duplicate?: boolean;
}) {
  return (
    <article
      className={`work-card group ${featuredLayout ? "work-featured" : ""}`}
      aria-hidden={duplicate || undefined}
      onMouseDown={event => { if (duplicate) event.preventDefault(); }}
    >
      <Link
        href={`/projects/${project.slug}`}
        className="work-image"
        aria-label={`Read ${project.title}`}
        tabIndex={duplicate ? -1 : undefined}
        prefetch={duplicate ? false : undefined}
      >
        <ProjectScene slug={project.slug} />
      </Link>
      <div className="work-content">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-text-muted">
          <span className="text-accent-gold-text font-medium">
            {project.context}
          </span>
          <span>{project.year}</span>
        </div>
        <h3 className="font-display font-semibold tracking-tight text-[1.55rem] sm:text-[1.8rem] leading-tight">
          <Link
            href={`/projects/${project.slug}`}
            className="hover:text-accent-primary"
            tabIndex={duplicate ? -1 : undefined}
            prefetch={duplicate ? false : undefined}
          >
            {project.title}
          </Link>
        </h3>
        <p className="text-sm text-text-secondary leading-relaxed">
          {project.summary}
        </p>
        <p className="text-xs text-text-muted">
          {project.stack.slice(0, 6).join(" · ")}
        </p>
        <div className="work-metrics">
          {project.metrics.slice(0, 2).map((m) => (
            <div key={m.label}>
              <p className="text-xl font-semibold font-display tracking-tight">
                {m.value}
                {m.unit && <small className="text-xs ml-1">{m.unit}</small>}
              </p>
              <p className="text-xs text-text-muted">{m.label}</p>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap gap-x-5 gap-y-3 items-center">
          <Link href={`/projects/${project.slug}`} className="text-link" tabIndex={duplicate ? -1 : undefined} prefetch={duplicate ? false : undefined}>
            Case study <ArrowUpRight size={15} />
          </Link>
          {project.demoStatus === "interactive-ready" && project.demoPath ? (
            <Link
              href={project.demoPath}
              tabIndex={duplicate ? -1 : undefined}
              prefetch={duplicate ? false : undefined}
              className="text-link text-accent-primary"
            >
              Try the demo <ArrowRight size={15} />
            </Link>
          ) : (
            <span className="text-xs text-text-muted">
              Live demo · Coming soon
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
