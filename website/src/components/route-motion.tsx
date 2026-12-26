"use client";

import { useEffect, useLayoutEffect, useRef, ViewTransition } from "react";
import { usePathname } from "next/navigation";

/** The header and footer remain outside the changing route surface. */
export function RouteMotion({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const last = useRef(pathname);
  const historyNavigation = useRef(false);
  const surface = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onPop = () => { historyNavigation.current = true; };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  useLayoutEffect(() => {
    if (last.current === pathname) return;
    last.current = pathname;
    const fallback = historyNavigation.current || !("startViewTransition" in document) || !CSS.supports("view-transition-class: page-in");
    historyNavigation.current = false;
    if (!fallback || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const animation = surface.current?.animate(
      [{ opacity: .28, transform: "translateY(10px)" }, { opacity: 1, transform: "none" }],
      { duration: 480, easing: "cubic-bezier(.22,1,.36,1)" },
    );
    return () => animation?.cancel();
  }, [pathname]);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || !surface.current) return;
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("section-heading-in");
        observer.unobserve(entry.target);
      }
    }, { threshold: .2 });
    surface.current.querySelectorAll(".section-title, .project-section-description").forEach(element => {
      if (element.getBoundingClientRect().top > window.innerHeight) observer.observe(element);
    });
    return () => observer.disconnect();
  }, [pathname]);

  return (
    <ViewTransition key={pathname} enter="page-in" exit="page-out" default="none">
      <div ref={surface} className="route-surface">{children}</div>
    </ViewTransition>
  );
}
