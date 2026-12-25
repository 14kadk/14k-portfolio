import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { HousePriceLab } from "@/components/house-price-lab";

export const metadata: Metadata = {
  title: "House Prices MLOps | Interactive Playground",
  description: "Explore a trained machine learning regression model through an interactive property editor and real model inference.",
};

export default function HousePricesPlaygroundPage() {
  return (
    <div className="site-container py-8 sm:py-12 lg:py-14">
      <Link href="/playground" className="text-link text-sm">
        <ArrowLeft size={15} /> Back to Playground
      </Link>
      <header className="mt-6 mb-7 flex flex-col lg:flex-row lg:items-end gap-5 justify-between">
        <div>
          <p className="eyebrow">
            <span className="gold-rule" /> MLOps · Interactive Playground
          </p>
          <h1 className="section-title !text-[clamp(2.4rem,5vw,4.5rem)]">
            What is this house worth?
          </h1>
          <p className="max-w-2xl mt-3 text-text-secondary text-sm sm:text-base">
            Explore a trained machine learning model by designing a house
            scenario and requesting its estimated sale price.
          </p>
        </div>
        <Link href="/projects/house-prices-mlops" className="secondary-button self-start lg:self-end">
          Read case study <ArrowUpRight size={15} />
        </Link>
      </header>
      <HousePriceLab />
    </div>
  );
}
