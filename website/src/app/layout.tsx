import type { Metadata } from "next";
import "@fontsource-variable/plus-jakarta-sans";
import "@fontsource-variable/inter";
import "@fontsource-variable/jetbrains-mono";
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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className="h-full antialiased"
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="min-h-full flex flex-col bg-bg-primary text-text-primary">
        <ThemeProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-accent-cta-bg focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-accent-cta-fg"
          >
            Skip to main content
          </a>
          <SiteHeader />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <SiteFooter />
        </ThemeProvider>
      </body>
    </html>
  );
}
