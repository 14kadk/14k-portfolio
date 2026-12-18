import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import type { ProjectEntry } from "@/data/projects";

const COVERS: Record<string, { src: string; alt: string }> = {
  "house-prices-mlops": {
    src: "/projects/covers/house-prices.webp",
    alt: "Illustrative suburban home for the House Prices prediction project",
  },
  "tnjuk-rag": {
    src: "/projects/covers/tnjuk.webp",
    alt: "Illustrative Jakarta public transport rail station and train",
  },
  "imdb-sentiment": {
    src: "/projects/covers/imdb.webp",
    alt: "Illustrative cinema with burgundy seats and a movie screen",
  },
  "ppe-detection": {
    src: "/projects/covers/ppe.webp",
    alt: "Illustrative construction worker wearing protective equipment",
  },
  "model-monitoring": {
    src: "/projects/covers/monitoring.webp",
    alt: "Illustrative urban bike-sharing station",
  },
};

export function ProjectCard({
  project,
  featuredLayout = false,
}: {
  project: ProjectEntry;
  featuredLayout?: boolean;
}) {
  const cover = COVERS[project.slug];
  const imagePath = cover?.src ?? project.visuals[0]?.path;
  return (
    <article
      className={`work-card group ${featuredLayout ? "work-featured" : ""}`}
    >
      <Link
        href={`/projects/${project.slug}`}
        className="work-image"
        aria-label={`Read ${project.title}`}
      >
        {imagePath && (
          <Image
            src={imagePath}
            alt={cover?.alt ?? `${project.shortTitle} — project documentation`}
            fill
            sizes={
              featuredLayout
                ? "(max-width: 768px) 100vw, 56vw"
                : "(max-width: 768px) 100vw, 50vw"
            }
            className={`transition-transform duration-500 group-hover:scale-[1.025] ${cover ? "object-cover" : "object-contain p-4 sm:p-6"}`}
          />
        )}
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
          <Link href={`/projects/${project.slug}`} className="text-link">
            Case study <ArrowUpRight size={15} />
          </Link>
          {project.demoStatus === "interactive-ready" && project.demoPath ? (
            <Link
              href={project.demoPath}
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
