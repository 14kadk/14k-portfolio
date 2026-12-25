import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Mail,
  FileText,
} from "lucide-react";
import { EditorialPortrait } from "@/components/editorial-portrait";
import { SignatureAnimation } from "@/components/signature-animation";
import { ProjectCard } from "@/components/project-card";
import { GitHubIcon, LinkedInIcon } from "@/components/social-icons";
import { PROFILE, TIMELINE, EXPERTISE_GROUPS } from "@/data/profile";
import { PROJECTS } from "@/data/projects";

export default function Home() {
  return (
    <>
      <section className="site-container hero">
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="gold-rule" /> {PROFILE.tagline}
          </p>
          <h1>
            Akbar Dwi
            <br />
            Kurniawan<span className="text-accent-primary">.</span>
          </h1>
          <p className="hero-role">{PROFILE.headline}</p>
          <p className="hero-statement">{PROFILE.personalStatement}</p>
          <div className="flex flex-wrap items-center gap-3 mt-8">
            <Link href="#projects" className="primary-button">
              Explore my work <ArrowDown size={17} />
            </Link>
            <Link href="/playground" className="secondary-button">
              Try Playground <ArrowUpRight size={17} />
            </Link>
          </div>
          <div className="hero-socials">
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              <LinkedInIcon /> LinkedIn
            </a>
            <a href={PROFILE.github} target="_blank" rel="noopener noreferrer">
              <GitHubIcon /> GitHub
            </a>
            <a
              href="/documents/cv.pdf"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FileText size={16} /> CV
            </a>
            <a href={`mailto:${PROFILE.email}`}>
              <Mail size={16} /> Email
            </a>
          </div>
          <SignatureAnimation />
        </div>
        <div className="hero-portrait">
          <EditorialPortrait />
          <p className="portrait-location">
            <span className="gold-rule" /> {PROFILE.location}
          </p>
        </div>
      </section>
      <section id="about" className="section-wrap">
        <div className="site-container editorial-grid">
          <div>
            <p className="eyebrow">About me</p>
            <h2 className="section-title">
              Curiosity meets
              <br />
              engineering.
            </h2>
            <Link className="text-link mt-5" href="/about">
              Full profile <ArrowUpRight size={16} />
            </Link>
          </div>
          <div className="space-y-5 text-text-secondary text-base sm:text-lg leading-relaxed">
            {PROFILE.aboutParagraphs.slice(0, 3).map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
        <div className="site-container mt-16 editorial-grid">
          <div>
            <h3 className="font-display text-2xl font-semibold tracking-tight">
              Experience & education
            </h3>
            <a className="text-link mt-4" href="/documents/cv.pdf" download>
              Download CV <ArrowDown size={15} />
            </a>
          </div>
          <div className="timeline">
            {TIMELINE.map((t) => (
              <article className="timeline-entry" key={t.period}>
                <p className="text-xs font-medium text-accent-gold-text">
                  {t.period}
                </p>
                <h4 className="text-lg font-semibold mt-1">{t.role}</h4>
                <p className="text-sm text-text-muted">{t.organization}</p>
                <p className="text-sm text-text-secondary mt-2">{t.summary}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section id="projects" className="section-wrap">
        <div className="site-container">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Selected work</p>
              <h2 className="section-title">From ideas to systems.</h2>
            </div>
            <Link href="/projects" className="text-link">
              All projects <ArrowRight size={16} />
            </Link>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {PROJECTS.map((project) => (
              <ProjectCard
                key={project.slug}
                project={project}
                featuredLayout={project.featured}
              />
            ))}
          </div>
        </div>
      </section>
      <section id="expertise" className="section-wrap">
        <div className="site-container">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Technical expertise</p>
              <h2 className="section-title">
                Tools are a means to solve problems.
              </h2>
            </div>
          </div>
          <div className="expertise-grid">
            {EXPERTISE_GROUPS.map((g) => (
              <article key={g.title}>
                <h3 className="font-display text-xl font-semibold">
                  {g.title}
                </h3>
                <p className="text-sm text-text-secondary mt-2">{g.summary}</p>
                <p className="text-xs text-text-muted mt-4 leading-relaxed">
                  {g.items.join(" · ")}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section-wrap playground-callout">
        <div className="site-container editorial-grid items-center">
          <div>
            <p className="eyebrow">Interactive Playground</p>
            <h2 className="section-title">Go beyond the case study.</h2>
          </div>
          <div>
            <p className="text-text-secondary leading-relaxed mb-5">
              Explore a trained regression model or ask a knowledge-grounded AI assistant about Jakarta public transportation. Inspect the engineering and evaluation behind each response.
            </p>
            <Link href="/playground" className="primary-button">
              Estimate a house price <ArrowUpRight size={17} />
            </Link>
            <Link href="/playground/tnjuk" className="secondary-button ml-0 sm:ml-2 mt-2 sm:mt-0">Ask TNJUK <ArrowUpRight size={17} /></Link>
          </div>
        </div>
      </section>
      <section id="contact" className="section-wrap">
        <div className="site-container editorial-grid">
          <div>
            <p className="eyebrow">Get in touch</p>
            <h2 className="section-title">Let’s build something meaningful.</h2>
          </div>
          <div>
            <p className="text-text-secondary text-lg">
              Open to conversations about data science, AI engineering, and
              opportunities to solve real problems.
            </p>
            <a
              href={`mailto:${PROFILE.email}`}
              className="text-link mt-5 break-all"
            >
              {PROFILE.email}
              <ArrowUpRight size={16} />
            </a>
            <div className="flex flex-wrap gap-5 mt-5">
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="secondary-button"
              >
                <LinkedInIcon /> LinkedIn
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="secondary-button"
              >
                <GitHubIcon /> GitHub
              </a>
              <Link href="/contact" className="primary-button">
                Send a message <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
