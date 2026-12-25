import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { PROJECTS } from "@/data/projects";
import { PROJECT_COVERS } from "@/data/project-covers";

export const metadata: Metadata = {
  title: "Interactive Playground",
  description:
    "Hands-on demonstrations of trained machine learning models and evidence-grounded AI systems. Explore their behavior and the engineering behind them.",
};

export default function PlaygroundPage() {
  const demos = PROJECTS.filter(
    (project) => project.demoStatus === "interactive-ready" && project.demoPath,
  );

  return (
    <div className="site-container py-12 sm:py-16 lg:py-20">
      <header className="max-w-3xl mb-12 sm:mb-14">
        <p className="eyebrow"><span className="gold-rule" /> Interactive Playground</p>
        <h1 className="section-title !text-[clamp(2.8rem,6vw,5.4rem)]">
          Intelligence in action<span className="text-accent-primary">.</span>
        </h1>
        <p className="mt-5 text-base sm:text-lg leading-relaxed text-text-secondary">
          Explore interactive applications built from real machine learning
          models and AI systems. Experiment with inputs, observe their behavior,
          and discover the engineering behind them.
        </p>
      </header>

      <section aria-labelledby="available-demos" className="border-t border-border-subtle pt-7 sm:pt-9">
        <div className="flex flex-wrap justify-between items-end gap-3 mb-6">
          <div>
            <h2 id="available-demos" className="font-display text-2xl sm:text-3xl font-semibold tracking-tight">
              Explore the Playground
            </h2>
            <p className="mt-2 text-sm text-text-secondary">
              {demos.length} live {demos.length === 1 ? "demo" : "demos"} available to try.
            </p>
          </div>
          <Link href="/projects" className="text-link">
            All projects <ArrowUpRight size={15} />
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {demos.map((project) => {
            const cover = PROJECT_COVERS[project.slug];
            const imagePath = cover?.src ?? project.visuals[0]?.path;
            const title = project.demoTitle ?? project.shortTitle;
            const path = project.demoPath!;
            return (
              <article key={project.slug} className="work-card playground-demo-card group">
                <Link href={path} className="work-image" aria-label={`Explore ${title}`}>
                  {imagePath && (
                    <Image
                      src={imagePath}
                      alt={cover?.alt ?? `${title} — project documentation`}
                      fill
                      sizes="(max-width: 767px) 100vw, 50vw"
                      className={`transition-transform duration-500 group-hover:scale-[1.025] ${cover ? "object-cover" : "object-contain p-4 sm:p-6"}`}
                    />
                  )}
                </Link>
                <div className="work-content">
                  <div className="flex items-center gap-2 text-xs font-medium text-text-secondary">
                    <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
                    Live demo
                  </div>
                  <p className="text-xs text-accent-gold-text font-medium">
                    {project.categories.join(" · ")}
                  </p>
                  <h3 className="font-display font-semibold tracking-tight text-[1.55rem] sm:text-[1.8rem] leading-tight">
                    <Link href={path} className="hover:text-accent-primary">{title}</Link>
                  </h3>
                  <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
                    {project.demoDescription ?? project.summary}
                  </p>
                  <div className="flex flex-wrap items-center gap-x-5 gap-y-3 mt-auto pt-3 border-t border-border-subtle">
                    <Link href={path} className="primary-button">
                      Explore playground <ArrowRight size={16} />
                    </Link>
                    <Link href={`/projects/${project.slug}`} className="text-link">
                      Case study <ArrowUpRight size={15} />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
