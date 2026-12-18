import type { Metadata } from "next";
import { ProjectsExplorer } from "@/components/projects-explorer";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Five verified engineering case studies across MLOps, Generative AI RAG, Edge NLP quantization, YOLOv8 computer vision, and drift monitoring.",
};

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
      <header className="mb-10 max-w-3xl space-y-3 border-b border-border-subtle pb-8">
        <p className="text-xs font-mono uppercase tracking-[0.16em] text-accent-gold-text">
          Case Study Archive
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-text-primary">
          Engineering Projects &amp; Experiments
        </h1>
        <p className="text-base text-text-secondary leading-relaxed">
          Five documented systems and empirical studies—each presenting problem framing, architecture, key technical contributions, verified evaluation metrics, and explicit engineering limitations.
        </p>
      </header>

      <ProjectsExplorer />
    </div>
  );
}
