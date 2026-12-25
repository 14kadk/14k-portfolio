import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { TnjukPlayground } from "@/components/tnjuk-playground";
export const metadata:Metadata={title:"TNJUK | Interactive Playground",description:"Explore knowledge-grounded Jakarta public transport assistance, real retrieval traces and evaluated RAG engineering."};
export default function Page(){
 return <div className="site-container py-8 sm:py-12 lg:py-14">
  <Link href="/playground" className="text-link text-sm"><ArrowLeft size={15}/> Back to Playground</Link>
  <header className="mt-6 mb-7 flex flex-col lg:flex-row lg:items-end gap-5 justify-between">
   <div><p className="eyebrow"><span className="gold-rule"/> Generative AI · Interactive Playground</p><h1 className="font-display mt-3 font-bold tracking-[-0.055em] leading-[1.05] text-[clamp(2.8rem,6vw,5.4rem)]">TNJUK<span className="text-accent-gold">.</span></h1><p className="text-lg sm:text-xl font-medium mt-2">Navigate Jakarta, one informed question at a time.</p><p className="max-w-2xl text-sm text-text-secondary mt-2">An Indonesian-first public transportation assistant that shows the evidence behind its answers.</p></div>
   <Link href="/projects/tnjuk-rag" className="secondary-button self-start lg:self-end">Read case study <ArrowUpRight size={15}/></Link>
  </header>
  <TnjukPlayground/>
 </div>;
}
