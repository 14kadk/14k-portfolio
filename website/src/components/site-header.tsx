"use client";
import { useState } from "react";
import Link from "next/link";
import { Menu, Moon, Sun, X } from "lucide-react";
import { BrandMark } from "./brand-mark";
import { useTheme } from "./theme-provider";

const LINKS = [
  { href: "/#about", label: "About" },
  { href: "/#projects", label: "Work" },
  { href: "/playground", label: "Playground" },
  { href: "/#contact", label: "Contact" },
];
export function SiteHeader() {
  const { theme, mounted, setTheme } = useTheme();
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-border-subtle bg-bg-primary/95 backdrop-blur-md">
      <div className="site-container flex h-[72px] items-center justify-between gap-4">
        <Link
          href="/"
          className="flex items-center gap-3"
          aria-label="14K home"
          onClick={() => setOpen(false)}
        >
          <BrandMark size={29} />
          <span className="font-display text-lg font-bold tracking-[-.06em]">
            14K<span className="text-accent-primary">.</span>
          </span>
        </Link>
        <nav
          className="hidden md:flex items-center gap-8"
          aria-label="Primary navigation"
        >
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-text-secondary hover:text-accent-primary"
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <div
            role="group"
            aria-label="Color theme"
            className="flex shrink-0 items-center gap-1 rounded-full border border-border-strong bg-bg-surface p-1"
          >
            {(["light", "dark"] as const).map((mode) => {
              const active = (mounted ? theme : "light") === mode;
              const Icon = mode === "light" ? Sun : Moon;
              return (
                <button
                  key={mode}
                  type="button"
                  aria-label={`Switch to ${mode} mode`}
                  aria-pressed={active}
                  title={`${mode === "light" ? "Light" : "Dark"} mode`}
                  onClick={() => setTheme(mode)}
                  className={`flex h-9 w-9 items-center justify-center rounded-full transition-colors ${active ? "bg-accent-cta-bg text-accent-cta-fg" : "text-text-secondary hover:bg-bg-elevated hover:text-text-primary"}`}
                >
                  <Icon size={19} aria-hidden="true" />
                </button>
              );
            })}
          </div>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="theme-toggle mobile-toggle"
          >
            {open ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>
      {open && (
        <nav
          aria-label="Mobile navigation"
          className="site-container md:hidden pb-5 space-y-2"
        >
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block py-2 text-sm"
            >
              {l.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
