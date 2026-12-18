import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, FileCheck2, MapPin } from "lucide-react";
import { EditorialPortrait } from "@/components/editorial-portrait";
import { EXPERTISE_GROUPS, PROFILE, TIMELINE } from "@/data/profile";

export const metadata: Metadata = {
  title: "About",
  description:
    "Professional profile, geophysical engineering background, experience at Bank Mandiri and PSDMBP, and technical expertise of Akbar Dwi Kurniawan.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20 space-y-16">
      {/* Intro & Portrait */}
      <section className="grid items-start gap-10 border-b border-border-subtle pb-14 lg:grid-cols-12">
        <div className="lg:col-span-8 space-y-5">
          <p className="text-xs font-mono uppercase tracking-[0.16em] text-accent-gold-text">
            Professional Profile
          </p>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-text-primary">
            {PROFILE.name}
          </h1>
          <p className="font-mono text-sm sm:text-base text-accent-primary font-medium">
            {PROFILE.headline}
          </p>

          <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-text-muted pt-1">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-accent-gold-text" />
              {PROFILE.location}
            </span>
            <span>·</span>
            <span>Indonesian (Native) · English (TOEFL ITP: 527)</span>
          </div>

          <blockquote className="border-l-2 border-accent-gold pl-4 text-base sm:text-lg text-text-primary leading-relaxed">
            &ldquo;{PROFILE.personalStatement}&rdquo;
          </blockquote>

          <div className="space-y-4 text-base text-text-secondary leading-relaxed pt-2">
            {PROFILE.aboutParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>

        <div className="mx-auto w-full max-w-[320px] lg:col-span-4 space-y-5">
          <EditorialPortrait />

          <div className="rounded-lg border border-border-subtle bg-bg-elevated p-4 space-y-2.5 text-xs">
            <div className="flex items-center gap-2 font-mono uppercase tracking-wider text-accent-gold-text">
              <FileCheck2 className="h-4 w-4" />
              <span>Curriculum Vitae</span>
            </div>
            <p className="text-text-secondary leading-relaxed">
              Full experience, education, and project records are presented below.
            </p>
            <a href="/documents/cv.pdf" target="_blank" rel="noopener noreferrer" className="primary-button">View CV <ArrowRight size={15} /></a>
          </div>
        </div>
      </section>

      {/* Experience & Education Timeline */}
      <section className="space-y-8 border-b border-border-subtle pb-14">
        <div className="space-y-2">
          <p className="text-xs font-mono uppercase tracking-[0.16em] text-accent-gold-text">
            Education &amp; Experience
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-text-primary">
            Verified Timeline
          </h2>
        </div>

        <div className="space-y-6">
          {TIMELINE.map((item) => (
            <div
              key={`${item.period}-${item.role}`}
              className="grid gap-4 rounded-lg border border-border-subtle bg-bg-elevated p-6 md:grid-cols-12"
            >
              <div className="md:col-span-4 space-y-1.5">
                <p className="font-mono text-xs text-accent-primary font-medium">
                  {item.period}
                </p>
                <p className="font-display text-base font-semibold text-text-primary">
                  {item.organization}
                </p>
                {item.location && (
                  <p className="text-xs text-text-muted">{item.location}</p>
                )}
                {item.status && (
                  <span className="inline-block rounded-sm border border-border-subtle bg-bg-surface px-2 py-0.5 text-[11px] font-mono text-accent-gold-text">
                    {item.status}
                  </span>
                )}
              </div>

              <div className="md:col-span-8 space-y-3">
                <h3 className="font-display text-lg font-semibold text-text-primary">
                  {item.role}
                </h3>
                <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
                  {item.summary}
                </p>
                <ul className="space-y-1.5 text-sm text-text-secondary">
                  {item.highlights.map((hl) => (
                    <li key={hl} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent-gold" />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Expertise Groups */}
      <section className="space-y-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-2">
            <p className="text-xs font-mono uppercase tracking-[0.16em] text-accent-gold-text">
              Technical Competencies
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-text-primary">
              Tools &amp; Engineering Areas
            </h2>
          </div>
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-accent-primary hover:underline underline-offset-4"
          >
            <span>See applied case studies</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {EXPERTISE_GROUPS.map((group) => (
            <div
              key={group.title}
              className="rounded-lg border border-border-subtle bg-bg-elevated p-5 space-y-3"
            >
              <h3 className="font-display text-base font-semibold text-text-primary">
                {group.title}
              </h3>
              <p className="text-sm text-text-secondary leading-relaxed">
                {group.summary}
              </p>
              <div className="flex flex-wrap gap-1.5 pt-2 border-t border-border-subtle">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-sm bg-bg-surface px-2 py-0.5 text-[11px] font-mono text-text-secondary"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
