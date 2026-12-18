import Link from "next/link";
import { BrandMark } from "./brand-mark";
import { PROFILE } from "@/data/profile";
import { GitHubIcon, LinkedInIcon } from "./social-icons";
export function SiteFooter() {
  return (
    <footer className="border-t border-border-subtle mt-auto">
      <div className="site-container py-8 flex flex-wrap gap-6 items-center justify-between">
        <div className="flex gap-3 items-center">
          <BrandMark size={25} />
          <div>
            <p className="text-sm font-semibold">{PROFILE.name}</p>
            <p className="text-xs text-text-muted">
              © 2026 · 14K · {PROFILE.location}
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-5 text-sm text-text-secondary">
          <a
            className="inline-flex gap-2 items-center hover:text-accent-primary"
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
          >
            <LinkedInIcon /> LinkedIn
          </a>
          <a
            className="inline-flex gap-2 items-center hover:text-accent-primary"
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            <GitHubIcon /> GitHub
          </a>
          <Link href="/#contact" className="hover:text-accent-primary">
            Contact
          </Link>
        </div>
      </div>
    </footer>
  );
}
