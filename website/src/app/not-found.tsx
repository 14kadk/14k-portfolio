import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-3xl flex-col items-start justify-center px-4 py-24 sm:px-6 lg:px-8 space-y-5">
      <p className="text-xs font-mono uppercase tracking-[0.16em] text-accent-gold-text">
        404 / Route Not Found
      </p>
      <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-text-primary">
        Page Not Found
      </h1>
      <p className="text-base text-text-secondary">
        The requested route does not exist on 14K. Return to the overview or explore the case studies.
      </p>
      <div className="flex flex-wrap gap-3 pt-2">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-md bg-accent-cta-bg px-4 py-2 text-sm font-medium text-accent-cta-fg hover:bg-accent-primary-hover transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Overview</span>
        </Link>
        <Link
          href="/projects"
          className="inline-flex items-center rounded-md border border-border-strong bg-bg-elevated px-4 py-2 text-sm font-medium text-text-primary hover:border-accent-primary transition-colors"
        >
          View Projects
        </Link>
      </div>
    </div>
  );
}
