import type { Metadata } from "next";
import "@fontsource-variable/plus-jakarta-sans";
import "@fontsource-variable/inter";
import "@fontsource-variable/jetbrains-mono";
import { RouteMotion } from "@/components/route-motion";
import { EntryExperience } from "@/components/entry-experience";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "14K — Akbar Dwi Kurniawan | Data Science, ML & AI Engineering",
    template: "%s | 14K — Akbar Dwi Kurniawan",
  },
  description:
    "Personal Data Science, Machine Learning, and AI Engineering portfolio of Akbar Dwi Kurniawan. Reproducible ML pipelines, edge NLP optimization, computer vision, RAG, and MLOps.",
  openGraph: {
    title: "14K — Data. Intelligence. Engineering.",
    description:
      "Data Science, Machine Learning, and AI Engineering portfolio of Akbar Dwi Kurniawan.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "14K — Akbar Dwi Kurniawan",
    description:
      "Data. Intelligence. Engineering. — Machine Learning & AI Engineering Portfolio.",
  },
};

const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem('14k-theme');var d=t==='dark'||(!t&&window.matchMedia('(prefers-color-scheme: dark)').matches);if(d)document.documentElement.classList.add('dark');}catch(e){}})();`;

// Execute before the body paints. Only a fresh, direct homepage visit opens the gate.
const ENTRY_INIT_SCRIPT = `(function(){try{
  if(location.pathname!=='/'||location.hash||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  var entered=false;try{entered=!!sessionStorage.getItem('14k-entered')}catch(e){}
  if(entered)return;
  document.documentElement.dataset.entryStage='pending';
  window.setTimeout(function(){if(document.documentElement.dataset.entryStage==='pending')document.documentElement.removeAttribute('data-entry-stage')},8000);
}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className="h-full antialiased"
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        <script dangerouslySetInnerHTML={{ __html: ENTRY_INIT_SCRIPT }} />
      </head>
      <body className="min-h-full flex flex-col bg-bg-primary text-text-primary">
        <ThemeProvider>
          <EntryExperience />
          <div id="site-shell" className="flex min-h-full flex-1 flex-col">
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-accent-cta-bg focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-accent-cta-fg"
            >
              Skip to main content
            </a>
            <SiteHeader />
            <main id="main-content" className="flex-1">
              <RouteMotion>{children}</RouteMotion>
            </main>
            <SiteFooter />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
