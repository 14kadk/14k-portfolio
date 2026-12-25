import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { HousePriceLab } from "@/components/house-price-lab";
import { PROJECTS } from "@/data/projects";

export const metadata: Metadata = {
  title: "Interactive Playground",
  description:
    "Explore trained ML predictions and a knowledge-grounded public transportation assistant.",
};
export default function PlaygroundPage() {
  return (
    <div className="site-container py-12 sm:py-16">
      <header className="max-w-3xl mb-9">
        <p className="eyebrow">Interactive Playground</p>
        <h1 className="section-title !text-[clamp(2.4rem,5vw,4.5rem)]">
          What is this house worth?
        </h1>
        <p className="mt-4 text-text-secondary text-lg">
          Explore a trained machine learning model by designing a house scenario
          and requesting its estimated sale price.
        </p>
        <Link href="/projects/house-prices-mlops" className="text-link mt-4">
          House Prices MLOps case study <ArrowUpRight size={16} />
        </Link>
      </header>
      <div className="grid gap-3 sm:grid-cols-2 mb-8">
        <div className="rounded-lg border border-accent-gold bg-bg-elevated p-4"><p className="text-xs text-accent-gold-text font-medium">You are exploring</p><p className="font-display font-semibold mt-1">House Prices MLOps</p><p className="text-xs text-text-muted mt-1">Estimate a property with a trained regression pipeline.</p></div>
        <Link href="/playground/tnjuk" className="rounded-lg border border-border-subtle bg-bg-elevated p-4 hover:border-accent-gold transition"><p className="text-xs text-accent-gold-text font-medium">Generative AI</p><p className="font-display font-semibold mt-1 flex items-center justify-between">TNJUK Transit Assistant <ArrowUpRight size={17}/></p><p className="text-xs text-text-muted mt-1">Ask a question and inspect the evidence.</p></Link>
      </div>
      <HousePriceLab />
      <section className="mt-16 border-t border-border-subtle pt-10">
        <h2 className="font-display font-semibold text-2xl">
          More experiments
        </h2>
        <p className="text-text-secondary text-sm mb-6">
          Explore their methods and results while interactive demos are in
          development.
        </p>
        <div className="grid sm:grid-cols-2 gap-4">
          {PROJECTS.filter((p) => p.demoStatus === "case-study-only").map(
            (p) => (
              <Link
                key={p.slug}
                href={`/projects/${p.slug}`}
                className="rounded-lg border border-border-subtle bg-bg-elevated p-5 hover:border-accent-gold"
              >
                <span className="text-xs text-text-muted">
                  Live demo · Coming soon
                </span>
                <p className="font-semibold mt-2 flex items-center justify-between">
                  {p.shortTitle}
                  <ArrowUpRight size={16} />
                </p>
              </Link>
            ),
          )}
        </div>
      </section>
    </div>
  );
}
