import type { Metadata } from "next";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/social-icons";
import { ContactForm } from "@/components/contact-form";
import { PROFILE } from "@/data/profile";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Akbar Dwi Kurniawan (14K) for Data Science, Machine Learning, and AI Engineering opportunities.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
      <header className="mb-12 max-w-3xl space-y-3 border-b border-border-subtle pb-8">
        <p className="text-xs font-mono uppercase tracking-[0.16em] text-accent-gold-text">
          Get in Touch
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-text-primary">
          Contact &amp; Channels
        </h1>
        <p className="text-base text-text-secondary leading-relaxed">
          For Data Science, Machine Learning, MLOps, or AI Engineering inquiries, reach out directly by email, LinkedIn, GitHub, or the message form below.
        </p>
      </header>

      <div className="grid gap-10 lg:grid-cols-12">
        <aside className="lg:col-span-4 space-y-4">
          <div className="rounded-lg border border-border-subtle bg-bg-elevated p-6 space-y-5">
            <h2 className="text-xs font-mono uppercase tracking-[0.16em] text-accent-gold-text">
              Public Contact Details
            </h2>

            <ul className="space-y-4 text-sm">
              <li>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="group flex items-start gap-3 text-text-secondary hover:text-accent-primary transition-colors"
                >
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-accent-primary" />
                  <div>
                    <p className="text-xs font-mono uppercase tracking-wider text-text-muted">
                      Email
                    </p>
                    <p className="font-medium text-text-primary group-hover:text-accent-primary">
                      {PROFILE.email}
                    </p>
                  </div>
                </a>
              </li>

              <li>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-3 text-text-secondary hover:text-accent-primary transition-colors"
                >
                  <LinkedInIcon className="mt-0.5 h-4 w-4 shrink-0 text-accent-primary" />
                  <div>
                    <p className="text-xs font-mono uppercase tracking-wider text-text-muted">
                      LinkedIn
                    </p>
                    <p className="inline-flex items-center gap-1 font-medium text-text-primary group-hover:text-accent-primary">
                      <span>akbar2kurnia1</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </p>
                  </div>
                </a>
              </li>

              <li>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-3 text-text-secondary hover:text-accent-primary transition-colors"
                >
                  <GitHubIcon className="mt-0.5 h-4 w-4 shrink-0 text-accent-primary" />
                  <div>
                    <p className="text-xs font-mono uppercase tracking-wider text-text-muted">
                      GitHub
                    </p>
                    <p className="inline-flex items-center gap-1 font-medium text-text-primary group-hover:text-accent-primary">
                      <span>github.com/14kadk</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </p>
                  </div>
                </a>
              </li>

              <li className="flex items-start gap-3 text-text-secondary">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent-gold-text" />
                <div>
                  <p className="text-xs font-mono uppercase tracking-wider text-text-muted">
                    Location
                  </p>
                  <p className="font-medium text-text-primary">
                    {PROFILE.location}
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </aside>

        <div className="lg:col-span-8">
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
