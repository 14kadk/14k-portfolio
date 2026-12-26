"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { ProjectCard } from "@/components/project-card";
import { PROJECT_CATEGORIES, PROJECTS, type ProjectCategory } from "@/data/projects";
import { cn } from "@/lib/utils";
import { wrapIndex as mod, centerCycleIndex, shortestOffset } from "@/lib/carousel-position";

type DragState = { x: number; left: number; pointerId: number; moved: boolean };
const COPIES = 5;
const CENTER = Math.floor(COPIES / 2);
const SAVED_KEY = "14k-work-position-v2";
const twoDigits = (value: number) => String(value).padStart(2, "0");

export function ProjectsExplorer() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>("All");
  const [activeIndex, setActiveIndex] = useState(0);
  const [loopEnabled, setLoopEnabled] = useState(true);
  const track = useRef<HTMLDivElement>(null);
  const drag = useRef<DragState | null>(null);
  const settleTimer = useRef<number | null>(null);
  const clickTimer = useRef<number | null>(null);
  const rebaseFrame = useRef<number | null>(null);
  const suppressClick = useRef(false);
  const active = useRef(0);
  const restored = useRef(false);
  const arrowTarget = useRef<number | null>(null);
  const featured = PROJECTS.find(project => project.featured);
  const projects = selectedCategory === "All"
    ? PROJECTS
    : PROJECTS.filter(project => project.categories.includes(selectedCategory));
  const count = projects.length;
  const loop = loopEnabled && count > 1;

  const stepFor = (element: HTMLDivElement) => {
    const first = element.children[0] as HTMLElement | undefined;
    const second = element.children[1] as HTMLElement | undefined;
    return first && second ? second.getBoundingClientRect().left - first.getBoundingClientRect().left : first?.getBoundingClientRect().width ?? 1;
  };

  const persist = (index: number) => {
    if (active.current === index) return;
    active.current = index;
    setActiveIndex(index);
    if (!restored.current) return;
    try { sessionStorage.setItem(SAVED_KEY, JSON.stringify({ category: selectedCategory, slug: projects[index]?.slug })); } catch { /* private mode */ }
  };

  // Read only after hydration, and restore the semantic project, not a pixel offset.
  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const saved = JSON.parse(sessionStorage.getItem(SAVED_KEY) || "null");
        if (saved && PROJECT_CATEGORIES.includes(saved.category)) {
          const list = saved.category === "All" ? PROJECTS : PROJECTS.filter(p => p.categories.includes(saved.category));
          active.current = Math.max(0, list.findIndex(p => p.slug === saved.slug));
          setActiveIndex(active.current);
          setSelectedCategory(saved.category);
          // Restoring All does not change the category state, so position it here.
          if (saved.category === "All" && track.current) {
            track.current.scrollLeft = (CENTER * list.length + active.current) * stepFor(track.current);
          }
        }
      } catch { /* invalid or unavailable storage */ }
      restored.current = true;
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  useLayoutEffect(() => {
    const element = track.current;
    if (!element || !count) return;
    const position = () => {
      if (settleTimer.current !== null) window.clearTimeout(settleTimer.current);
      arrowTarget.current = null;
      const step = stepFor(element);
      element.scrollTo({ left: (loop ? CENTER * count + Math.min(active.current, count - 1) : 0) * step, behavior: "instant" });
    };
    position();
    const resize = new ResizeObserver(() => {
      const first = element.children[0] as HTMLElement | undefined;
      if (!first) return;
      const gap = parseFloat(getComputedStyle(element).columnGap) || 18;
      const contentWidth = count * first.offsetWidth + (count - 1) * gap + 4;
      const shouldLoop = count > 1 && contentWidth > element.clientWidth + 2;
      setLoopEnabled(shouldLoop);
      if (shouldLoop === loop) position();
    });
    resize.observe(element);
    return () => {
      resize.disconnect();
      if (settleTimer.current !== null) window.clearTimeout(settleTimer.current);
      if (clickTimer.current !== null) window.clearTimeout(clickTimer.current);
      if (rebaseFrame.current !== null) cancelAnimationFrame(rebaseFrame.current);
      delete element.dataset.rebasing;
      delete element.dataset.dragging;
      drag.current = null;
    };
  }, [count, loop, selectedCategory]);

  const rebase = (element: HTMLDivElement, raw: number, step: number) => {
    const target = centerCycleIndex(raw, count, CENTER);
    if (target === raw) return;
    // Identical copies let us move whole cycles with no visible discontinuity.
    const shift = (target - raw) * step;
    element.dataset.rebasing = "true";
    element.scrollTo({ left: element.scrollLeft + shift, behavior: "instant" });
    if (drag.current) drag.current.left += shift;
    if (arrowTarget.current !== null) arrowTarget.current += target - raw;
    if (rebaseFrame.current !== null) cancelAnimationFrame(rebaseFrame.current);
    rebaseFrame.current = requestAnimationFrame(() => {
      delete element.dataset.rebasing;
      rebaseFrame.current = null;
    });
  };

  const settle = () => {
    const element = track.current;
    if (!element || !loop || drag.current?.moved) return;
    const step = stepFor(element);
    const raw = Math.round(element.scrollLeft / step);
    arrowTarget.current = null;
    // Do not teleport a currently focused link out from under keyboard users.
    if (!element.contains(document.activeElement) || document.activeElement === element) rebase(element, raw, step);
  };

  const onScroll = (element: HTMLDivElement) => {
    if (!count || !loop) return;
    const step = stepFor(element);
    if (!step) return;
    const raw = Math.round(element.scrollLeft / step);
    persist(mod(raw, count));
    if (raw < count || raw >= (COPIES - 1) * count - 1) rebase(element, raw, step);
    if (settleTimer.current !== null) window.clearTimeout(settleTimer.current);
    settleTimer.current = window.setTimeout(settle, 180);
  };

  const move = (direction: -1 | 1) => {
    const element = track.current;
    if (!element || !loop) return;
    const step = stepFor(element);
    const raw = arrowTarget.current ?? Math.round(element.scrollLeft / step);
    const target = raw + direction;
    arrowTarget.current = target;
    element.scrollTo({
      left: target * step,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  };

  const stopDrag = () => {
    const current = drag.current;
    drag.current = null;
    const element = track.current;
    if (element) delete element.dataset.dragging;
    if (!current?.moved || !element) return;
    suppressClick.current = true;
    if (clickTimer.current !== null) window.clearTimeout(clickTimer.current);
    clickTimer.current = window.setTimeout(() => { suppressClick.current = false; }, 120);
    const step = stepFor(element);
    element.scrollTo({
      left: Math.round(element.scrollLeft / step) * step,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
    if (settleTimer.current !== null) window.clearTimeout(settleTimer.current);
    settleTimer.current = window.setTimeout(settle, 250);
  };

  return (
    <div>
      {featured && (
        <section className="mb-14" aria-label="Selected work">
          <h2 className="section-title">Selected Work.</h2>
          <p className="project-section-description mt-3 mb-6">
            A closer look at a standout creation — where curiosity, experimentation, and engineering come together to address meaningful real-world challenges.
          </p>
          <ProjectCard project={featured} featuredLayout />
        </section>
      )}
      <section aria-label="All projects">
        <div className="mb-5">
          <h2 className="section-title">All Projects.</h2>
          <p className="project-section-description mt-3">
            A collection of ideas brought to life through data, intelligence, and engineering. Each project tells a different story — a problem explored, a solution crafted, and a possibility realized.
          </p>
        </div>
        <div role="group" aria-label="Filter projects by category" className="flex flex-wrap items-center gap-2 pb-8">
          {PROJECT_CATEGORIES.map(category => {
            const selected = selectedCategory === category;
            const size = category === "All" ? PROJECTS.length : PROJECTS.filter(p => p.categories.includes(category)).length;
            return (
              <button key={category} type="button" aria-pressed={selected}
                onClick={() => {
                  if (selected) return;
                  active.current = 0;
                  setActiveIndex(0);
                  setSelectedCategory(category);
                  const first = category === "All" ? PROJECTS[0] : PROJECTS.find(p => p.categories.includes(category));
                  try { sessionStorage.setItem(SAVED_KEY, JSON.stringify({ category, slug: first?.slug })); } catch { /* private mode */ }
                }}
                className={cn(
                  "inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-mono transition-colors cursor-pointer",
                  selected ? "border-accent-primary bg-accent-cta-bg text-accent-cta-fg" : "border-border-subtle bg-bg-elevated text-text-secondary hover:border-border-strong hover:text-text-primary",
                )}>
                <span>{category}</span>
                <span className={cn("text-[10px]", selected ? "text-accent-cta-fg/80" : "text-text-muted")}>{size}</span>
              </button>
            );
          })}
        </div>
        <div ref={track} className="project-carousel" data-loop={loop}
          tabIndex={loop ? 0 : -1} aria-label="Scrollable project cards"
          onScroll={event => onScroll(event.currentTarget)}
          onKeyDown={event => {
            if (event.target !== event.currentTarget || !loop) return;
            if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
              event.preventDefault();
              move(event.key === "ArrowLeft" ? -1 : 1);
            }
          }}
          onDragStart={event => event.preventDefault()}
          onPointerDown={event => {
            arrowTarget.current = null;
            if (!loop || event.pointerType !== "mouse" || event.button !== 0) return;
            suppressClick.current = false;
            drag.current = { x: event.clientX, left: event.currentTarget.scrollLeft, pointerId: event.pointerId, moved: false };
          }}
          onPointerMove={event => {
            const start = drag.current;
            if (!start || event.pointerId !== start.pointerId || !event.buttons) return;
            if (Math.abs(event.clientX - start.x) <= 6 && !start.moved) return;
            if (!start.moved) {
              start.moved = true;
              event.currentTarget.dataset.dragging = "true";
              event.currentTarget.setPointerCapture(event.pointerId);
            }
            event.currentTarget.scrollLeft = start.left + start.x - event.clientX;
          }}
          onPointerUp={stopDrag} onPointerCancel={stopDrag} onLostPointerCapture={stopDrag}
          onClickCapture={event => {
            if (suppressClick.current && event.detail > 0) {
              event.preventDefault();
              event.stopPropagation();
              suppressClick.current = false;
            }
          }}>
          {Array.from({ length: loop ? COPIES : 1 }, (_, copy) =>
            projects.map(project => <ProjectCard key={copy + ":" + project.slug} project={project} duplicate={loop && copy !== CENTER} />)
          )}
        </div>
        {loop ? (
          <div className="carousel-controls">
            <div className="carousel-position" aria-live="polite" aria-atomic="true">
              <span className="carousel-current">{twoDigits(activeIndex + 1)}</span>
              <span className="carousel-slash">/</span>
              <span>{twoDigits(count)}</span>
            </div>
            <div className="carousel-progress" role="group" aria-label="Choose a project">
              {projects.map((project, index) => (
                <button key={project.slug} type="button" aria-label={`Show ${project.title}`} aria-current={activeIndex === index ? "true" : undefined}
                  onClick={() => {
                    const element = track.current;
                    if (!element) return;
                    const step = stepFor(element);
                    const raw = Math.round(element.scrollLeft / step);
                    const direction = shortestOffset(mod(raw, count), index, count);
                    arrowTarget.current = raw + direction;
                    element.scrollTo({ left: (raw + direction) * step, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
                  }}><span /></button>
              ))}
            </div>
            <div className="carousel-arrows">
              <button type="button" className="carousel-arrow" aria-label="Previous project" onClick={() => move(-1)}><ArrowLeft size={18} aria-hidden="true" /></button>
              <button type="button" className="carousel-arrow" aria-label="Next project" onClick={() => move(1)}><ArrowRight size={18} aria-hidden="true" /></button>
            </div>
          </div>
        ) : <p className="text-xs text-text-muted mt-3">{count} {count === 1 ? "project" : "projects"}</p>}
      </section>
    </div>
  );
}
