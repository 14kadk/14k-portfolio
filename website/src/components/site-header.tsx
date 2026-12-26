"use client";

import { useState, useEffect, useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { Menu, Moon, Search, Sun, X } from "lucide-react";
import { PROJECTS } from "@/data/projects";
import { BrandMark } from "./brand-mark";
import { useTheme } from "./theme-provider";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/#about", label: "About" },
  { href: "/projects", label: "Work" },
  { href: "/playground", label: "Playground" },
  { href: "/#contact", label: "Contact" },
] as const;

type Section = (typeof LINKS)[number]["label"];

const SECTION_LINKS: ReadonlyArray<{ id: string; section: Section }> = [
  { id: "home", section: "Home" },
  { id: "about", section: "About" },
  { id: "projects", section: "Work" },
  { id: "expertise", section: "About" },
  { id: "playground", section: "Playground" },
  { id: "contact", section: "Contact" },
];

function routeSection(path: string): Section | null {
  if (path === "/") return null;
  if (path === "/about") return "About";
  if (path === "/contact") return "Contact";
  if (path === "/lab" || path.startsWith("/playground")) return "Playground";
  if (path.startsWith("/projects")) return "Work";
  return null;
}

export function SiteHeader() {
  const { theme, mounted, setTheme } = useTheme();
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState<Section>("Home");
  const [open, setOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState("");
  const manualUntil = useRef(0);
  const activeLabel = pathname === "/" ? active : routeSection(pathname);

  useEffect(() => {
    if (pathname !== "/") return;
    let frame = 0;
    const update = () => {
      frame = 0;
      if (Date.now() < manualUntil.current || document.documentElement.hasAttribute("data-entry-stage")) return;
      const headerHeight = document.querySelector("header[data-site-header]")?.getBoundingClientRect().height ?? 72;
      const line = headerHeight + Math.min(window.innerHeight * .18, 130);
      let next: Section = "Home";
      for (const entry of SECTION_LINKS) {
        const section = document.getElementById(entry.id);
        if (section && section.getBoundingClientRect().top <= line) next = entry.section;
      }
      // Contact may be too short to reach the normal scroll-spy threshold.
      if (window.scrollY > 0 && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) next = "Contact";
      setActive(next);
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    const syncHash = () => {
      const hash = window.location.hash.slice(1);
      const target = SECTION_LINKS.find((entry) => entry.id === hash);
      if (target) {
        manualUntil.current = Date.now() + 1300;
        setActive(target.section);
      } else {
        manualUntil.current = 0;
        schedule();
      }
    };
    const initial = window.setTimeout(syncHash, 0);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("hashchange", syncHash);
    window.addEventListener("popstate", syncHash);
    return () => {
      clearTimeout(initial);
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("hashchange", syncHash);
      window.removeEventListener("popstate", syncHash);
    };
  }, [pathname]);

  useEffect(() => {
    const key = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        if (document.documentElement.hasAttribute("data-entry-stage")) return;
        event.preventDefault();
        if (!dialog.current?.open) dialog.current?.showModal();
      }
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, []);

  const selectLink = (label: Section) => {
    manualUntil.current = Date.now() + 1300;
    setActive(label);
    setOpen(false);
  };

  const commands = [
    ...LINKS,
    ...PROJECTS.map((project) => ({ href: "/projects/" + project.slug, label: project.title })),
    ...PROJECTS.filter((project) => project.demoPath).map((project) => ({ href: project.demoPath!, label: "Try " + project.shortTitle })),
    { href: "/documents/cv.pdf", label: "Download CV" },
  ];
  const matches = commands.filter((command) => command.label.toLowerCase().includes(query.toLowerCase()));

  return (
    <header data-site-header className="sticky top-0 z-40 border-b border-border-subtle bg-bg-primary/95 backdrop-blur-md">
      <div className="site-container flex h-[72px] items-center justify-between gap-3">
        <Link href="/" className="flex items-center gap-3 shrink-0" aria-label="14K home" onClick={() => selectLink("Home")}>
          <BrandMark size={29} />
          <span className="font-display text-lg font-bold tracking-[-.06em]">
            14K<span className="text-accent-primary">.</span>
          </span>
        </Link>
        <nav className="hidden lg:flex items-center gap-6" aria-label="Primary navigation">
          {LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={activeLabel === link.label ? (pathname === "/" && link.label !== "Home" ? "location" : "page") : undefined}
              onClick={() => selectLink(link.label)}
              className="site-header-link text-sm font-medium text-text-secondary hover:text-accent-primary"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2 sm:gap-3">
          <button type="button" className="theme-toggle" aria-label="Quick access" title="Quick access (Ctrl+K)" onClick={() => dialog.current?.showModal()}>
            <Search size={18} aria-hidden="true" />
          </button>
          <div role="group" aria-label="Color theme" className="flex shrink-0 items-center gap-1 rounded-full border border-border-strong bg-bg-surface p-1">
            {(["light", "dark"] as const).map((mode) => {
              const selected = (mounted ? theme : "light") === mode;
              const Icon = mode === "light" ? Sun : Moon;
              return (
                <button
                  key={mode}
                  type="button"
                  aria-label={`Switch to ${mode} mode`}
                  aria-pressed={selected}
                  title={`${mode === "light" ? "Light" : "Dark"} mode`}
                  onClick={() => setTheme(mode)}
                  className={`flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full transition-colors ${selected ? "bg-accent-cta-bg text-accent-cta-fg" : "text-text-secondary hover:bg-bg-elevated hover:text-text-primary"}`}
                >
                  <Icon size={19} aria-hidden="true" />
                </button>
              );
            })}
          </div>
          <button type="button" onClick={() => setOpen((value) => !value)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} className="theme-toggle mobile-toggle">
            {open ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>
      <AnimatePresence initial={false}>
      {open && (
        <motion.nav aria-label="Mobile navigation" className="site-container lg:hidden pb-5 space-y-2"
          initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }} transition={{ duration: reduceMotion ? 0 : .32, ease: [.22, 1, .36, 1] }}
          style={{ overflow: "hidden" }}>
          {LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={activeLabel === link.label ? "location" : undefined}
              onClick={() => selectLink(link.label)}
              className="site-header-link block py-2 text-sm"
            >
              {link.label}
            </Link>
          ))}
        </motion.nav>
      )}
      </AnimatePresence>
      <dialog ref={dialog} className="quick-dialog" aria-label="Quick access">
        <div className="flex gap-2">
          <input autoFocus aria-label="Search website" placeholder="Search projects, CV, pages…" value={query} onChange={(event) => setQuery(event.target.value)} className="min-w-0 flex-1 p-3 border border-border-subtle rounded" />
          <button type="button" onClick={() => dialog.current?.close()} aria-label="Close search"><X size={20} /></button>
        </div>
        <div className="mt-3 max-h-[50vh] overflow-auto">
          {matches.map((command) => (
            <Link key={command.href} href={command.href} onClick={() => {
              const navLink = LINKS.find((link) => link.href === command.href);
              if (navLink) selectLink(navLink.label);
              dialog.current?.close();
              setQuery("");
            }} className="block p-3 hover:bg-bg-surface rounded">
              {command.label}
            </Link>
          ))}
          {!matches.length && <p className="p-3 text-sm text-text-muted">No matching pages or projects.</p>}
        </div>
      </dialog>
    </header>
  );
}
