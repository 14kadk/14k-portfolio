import { ProjectScene } from "@/components/project-scene";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  FlaskConical,
} from "lucide-react";
import {
  HousePricesDriftChart,
  HousePricesModelChart,
  ImdbLossChart,
} from "@/components/project-charts";
import { getProjectBySlug, PROJECTS } from "@/data/projects";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return { title: "Project Not Found" };
  }
  return {
    title: project.title,
    description: project.summary,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <article className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="mb-8">
        <Link
          href="/projects"
          className="inline-flex items-center gap-1.5 text-xs font-mono text-text-secondary hover:text-accent-primary transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to all projects</span>
        </Link>
      </div>

      {/* Header */}
      <header className="border-b border-border-subtle pb-10">
        <div className="flex flex-wrap items-center gap-2.5 text-xs font-mono">
          {project.featured && (
            <span className="rounded-sm bg-accent-cta-bg px-2.5 py-0.5 uppercase tracking-wider text-accent-cta-fg">
              Featured System
            </span>
          )}
          <span className="uppercase tracking-wider text-accent-gold-text">
            {project.context}
          </span>
          <span className="text-text-muted">·</span>
          <span className="text-text-muted">{project.year}</span>
        </div>

        <h1 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-text-primary">
          {project.title}
        </h1>

        <p className="mt-4 max-w-3xl text-base sm:text-lg text-text-secondary leading-relaxed">
          {project.summary}
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          {project.demoStatus === "interactive-ready" && project.demoPath && (
            <Link
              href={project.demoPath}
              className="inline-flex items-center gap-2 rounded-md bg-accent-cta-bg px-4 py-2.5 text-sm font-medium text-accent-cta-fg hover:bg-accent-primary-hover transition-colors"
            >
              <FlaskConical className="h-4 w-4" />
              <span>Try Interactive Playground</span>
            </Link>
          )}

          {project.demoStatus === "case-study-only" && <span className="text-sm text-text-muted">Live demo · Coming soon</span>}
          {project.repositoryUrl && (
            <a
              href={project.repositoryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-border-strong bg-bg-elevated px-4 py-2.5 text-sm font-medium text-text-primary hover:border-accent-primary hover:text-accent-primary transition-colors"
            >
              <span>Inspect GitHub Repository</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          )}
        </div>
      </header>

      <div className="detail-scene mt-8 relative overflow-hidden rounded-lg border border-border-subtle">
        <ProjectScene slug={project.slug} />
      </div>

      {/* Metrics grid */}
      <section aria-labelledby="metrics-heading" className="py-10 border-b border-border-subtle">
        <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2">
          <h2
            id="metrics-heading"
            className="text-xs font-mono uppercase tracking-[0.16em] text-accent-gold-text"
          >
            Evaluation Results
          </h2>

        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {project.metrics.map((metric) => (
            <div
              key={metric.label}
              className="rounded-lg border border-border-subtle bg-bg-elevated p-5"
            >
              <p className="text-xs font-mono uppercase tracking-wider text-text-muted">
                {metric.label}
              </p>
              <p className="mt-2 font-mono text-2xl font-semibold tabular-nums text-text-primary">
                {metric.value}
                {metric.unit ? (
                  <span className="ml-1.5 text-xs font-normal text-text-secondary">
                    {metric.unit}
                  </span>
                ) : null}
              </p>
              <p className="mt-2 text-xs text-text-secondary leading-relaxed">
                {metric.provenance}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Problem & Approach */}
      <section className="grid gap-8 py-10 border-b border-border-subtle lg:grid-cols-12">
        <div className="lg:col-span-6 space-y-3">
          <h2 className="text-xs font-mono uppercase tracking-[0.16em] text-accent-gold-text">
            Problem Context
          </h2>
          <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
            {project.problem}
          </p>
        </div>

        <div className="lg:col-span-6 space-y-3">
          <h2 className="text-xs font-mono uppercase tracking-[0.16em] text-accent-gold-text">
            Engineering Approach
          </h2>
          <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
            {project.approach}
          </p>
        </div>
      </section>

      {/* Contributions & Stack */}
      <section className="grid gap-10 py-10 border-b border-border-subtle lg:grid-cols-12">
        <div className="lg:col-span-8 space-y-4">
          <h2 className="text-xs font-mono uppercase tracking-[0.16em] text-accent-gold-text">
            Key Technical Contributions
          </h2>
          <ul className="space-y-3">
            {project.contributions.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 text-sm sm:text-base text-text-secondary leading-relaxed"
              >
                <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-accent-primary" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <aside className="lg:col-span-4 space-y-6">
          <div className="rounded-lg border border-border-subtle bg-bg-elevated p-5 space-y-3">
            <h2 className="text-xs font-mono uppercase tracking-[0.16em] text-accent-gold-text">
              Technology Stack
            </h2>
            <div className="flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-sm border border-border-subtle bg-bg-surface px-2.5 py-1 text-xs font-mono text-text-primary"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-lg border border-border-subtle bg-bg-elevated p-5 space-y-3">
            <h2 className="text-xs font-mono uppercase tracking-[0.16em] text-accent-gold-text">
              Categories
            </h2>
            <div className="flex flex-wrap gap-2">
              {project.categories.map((cat) => (
                <span
                  key={cat}
                  className="rounded-sm bg-bg-surface px-2.5 py-1 text-xs font-mono text-text-secondary"
                >
                  {cat}
                </span>
              ))}
            </div>
          </div>
        </aside>
      </section>

      {/* Interactive Charts when applicable */}
      {(project.slug === "house-prices-mlops" ||
        project.slug === "imdb-sentiment") && (
        <section className="py-10 border-b border-border-subtle space-y-6">
          <div className="space-y-1">
            <h2 className="text-xs font-mono uppercase tracking-[0.16em] text-accent-gold-text">
              Interactive Evaluation Charts
            </h2>
            <p className="text-sm text-text-secondary">
              Rendered from verified repository reports and notebook outputs.
            </p>
          </div>

          {project.slug === "house-prices-mlops" ? (
            <div className="grid gap-6 lg:grid-cols-2">
              <HousePricesModelChart />
              <HousePricesDriftChart />
            </div>
          ) : (
            <ImdbLossChart />
          )}
        </section>
      )}

      {/* Visual Evidence Gallery */}
      {project.visuals.length > 0 && (
        <section className="py-10 border-b border-border-subtle space-y-6">
          <div className="space-y-1">
            <h2 className="text-xs font-mono uppercase tracking-[0.16em] text-accent-gold-text">
              Verified Visual Evidence
            </h2>
            <p className="text-sm text-text-secondary">
              Original evaluation plots, reconstructed architecture diagrams, and system screenshots.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {project.visuals.map((visual) => (
              <figure
                key={visual.path}
                className="overflow-hidden rounded-lg border border-border-subtle bg-bg-elevated"
              >
                <div className="relative aspect-[16/10] w-full bg-bg-surface">
                  <Image
                    src={visual.path}
                    alt={visual.caption}
                    fill
                    sizes="(max-width: 768px) 100vw, 560px"
                    className="object-contain p-2"
                  />
                </div>
                <figcaption className="border-t border-border-subtle p-4 space-y-1.5">
                  <p className="text-sm text-text-primary leading-relaxed">
                    {visual.caption}
                  </p>
                  <p className="text-[11px] font-mono text-text-muted">
                    {visual.origin} · {visual.source}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      {/* Limitations */}
      <section className="pt-10">
        <div className="rounded-lg border border-border-strong bg-bg-surface/60 p-6 space-y-4">
          <div className="flex items-center gap-2 text-accent-gold-text">
            <AlertTriangle className="h-4 w-4 shrink-0" />
            <h2 className="text-xs font-mono uppercase tracking-[0.16em]">
              Scope, Caveats &amp; Limitations
            </h2>
          </div>

          <ul className="space-y-2.5 text-sm text-text-secondary leading-relaxed">
            {project.limitations.map((limitation) => (
              <li key={limitation} className="flex items-start gap-2.5">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent-gold" />
                <span>{limitation}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </article>
  );
}
