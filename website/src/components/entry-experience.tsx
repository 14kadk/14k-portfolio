"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { ArrowDown } from "lucide-react";
import { BrandMark } from "./brand-mark";
import { SignatureAnimation } from "./signature-animation";
import { PROFILE } from "@/data/profile";

type Phase = "intro" | "identity" | "hero" | "revealing" | "replay" | "replay-exit";
const SESSION_KEY = "14k-entered";
const REVEAL_MS = 1200;

/**
 * Both entrance stages share one opaque surface, initialized before paint.
 * The hero and the page move together, like adjacent vertical screens.
 */
export function EntryExperience() {
  const [phase, setPhase] = useState<Phase | null>(null);
  const phaseRef = useRef<Phase | null>(null);
  const heroButton = useRef<HTMLButtonElement>(null);
  const previousFocus = useRef<HTMLElement | null>(null);
  const touchStart = useRef<number | null>(null);
  const overlay = useRef<HTMLDivElement>(null);
  const destination = useRef<HTMLSpanElement>(null);
  const traveling = useRef<HTMLSpanElement>(null);
  const origin = useRef<DOMRect | null>(null);

  const changePhase = useCallback((next: Phase | null) => {
    phaseRef.current = next;
    setPhase(next);
  }, []);

  const cleanup = useCallback(() => {
    document.documentElement.removeAttribute("data-entry-stage");
    const shell = document.getElementById("site-shell");
    if (shell) shell.inert = false;
  }, []);

  useEffect(() => {
    // The inline head script has already covered the first paint, if needed.
    const timer = window.setTimeout(() => {
      if (document.documentElement.dataset.entryStage === "pending") {
        changePhase("intro");
      }
    }, 0);
    const replay = () => {
      if (phaseRef.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      previousFocus.current = document.activeElement instanceof HTMLElement
        ? document.activeElement : null;
      document.documentElement.dataset.entryStage = "replay";
      changePhase("replay");
    };
    window.addEventListener("14k-replay-signature", replay);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("14k-replay-signature", replay);
      if (phaseRef.current) cleanup();
    };
  }, [changePhase, cleanup]);

  useLayoutEffect(() => {
    if (!phase) return;
    document.documentElement.dataset.entryStage =
      phase === "intro" || phase === "identity" || phase === "hero" ? "covered" : phase;
    const shell = document.getElementById("site-shell");
    if (shell) shell.inert = true;
    if (phase === "hero") heroButton.current?.focus({ preventScroll: true });
  }, [phase]);

  const finishSignature = useCallback(() => {
    if (phaseRef.current === "replay") changePhase("replay-exit");
    else if (phaseRef.current === "intro") changePhase("hero");
  }, [changePhase]);

  const handoff = useCallback((rect: DOMRect) => {
    origin.current = rect;
    changePhase("identity");
  }, [changePhase]);

  useLayoutEffect(() => {
    if (phase !== "identity") return;
    const mark = traveling.current;
    const target = destination.current?.getBoundingClientRect();
    const root = overlay.current?.getBoundingClientRect();
    const start = origin.current;
    if (!mark || !target || !root || !start || !start.width) {
      changePhase("hero");
      return;
    }
    // FLIP: the moving mark starts at the actual final signature coordinates,
    // then arrives at the responsive hero slot without a second visible logo.
    const side = target.width;
    Object.assign(mark.style, {
      left: `${target.left - root.left}px`, top: `${target.top - root.top}px`,
      width: `${side}px`, height: `${target.height}px`,
    });
    const animation = mark.animate([
      { transform: `translate(${start.left - target.left}px, ${start.top - target.top}px) scale(${start.width / side})` },
      { transform: "translate(0, 0) scale(1)" },
    ], { duration: 1350, easing: "cubic-bezier(.22,1,.36,1)", fill: "both" });
    const timer = window.setTimeout(() => changePhase("hero"), 1720);
    // A changed viewport must not leave the mark at a stale coordinate.
    const resize = () => changePhase("hero");
    window.addEventListener("resize", resize);
    return () => {
      animation.cancel();
      window.clearTimeout(timer);
      window.removeEventListener("resize", resize);
    };
  }, [phase, changePhase]);

  const reveal = useCallback(() => {
    if (phaseRef.current !== "hero") return;
    // All input modalities enter the exact same, non-interruptible transition.
    try { sessionStorage.setItem(SESSION_KEY, "1"); } catch { /* private mode */ }
    window.scrollTo(0, 0);
    changePhase("revealing");
  }, [changePhase]);

  const finishReveal = useCallback(() => {
    const current = phaseRef.current;
    if (current !== "revealing" && current !== "replay-exit") return;
    cleanup();
    changePhase(null);
    if (current === "replay-exit") previousFocus.current?.focus({ preventScroll: true });
    else document.getElementById("home-heading")?.focus({ preventScroll: true });
  }, [changePhase, cleanup]);

  useEffect(() => {
    if (phase !== "revealing" && phase !== "replay-exit") return;
    const timer = window.setTimeout(finishReveal, phase === "revealing" ? REVEAL_MS + 80 : 480);
    return () => window.clearTimeout(timer);
  }, [phase, finishReveal]);

  useEffect(() => {
    if (phase !== "hero" && phase !== "revealing") return;
    const wheel = (event: WheelEvent) => {
      if (event.ctrlKey) return; // Respect browser zoom.
      event.preventDefault();
      if (event.deltaY > 0) reveal();
    };
    const key = (event: KeyboardEvent) => {
      if (["ArrowDown", "PageDown", "Escape"].includes(event.key)) {
        event.preventDefault();
        reveal();
      }
    };
    window.addEventListener("wheel", wheel, { passive: false });
    window.addEventListener("keydown", key);
    return () => {
      window.removeEventListener("wheel", wheel);
      window.removeEventListener("keydown", key);
    };
  }, [phase, reveal]);

  if (!phase) return null;
  const replay = phase === "replay" || phase === "replay-exit";
  const signature = phase === "intro" || phase === "replay";

  return (
    <div
      ref={overlay}
      className={`entrance-surface${replay ? " entrance-replay" : ""}${phase === "revealing" ? " entrance-sliding" : ""}${phase === "replay-exit" ? " entrance-fading" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-label={signature ? "14K brand signature" : "Enter the 14K portfolio"}
      onTransitionEnd={(event) => {
        if (event.target === overlay.current && (event.propertyName === "transform" || event.propertyName === "opacity")) finishReveal();
      }}
    >
      {!replay && (
        <button
          ref={heroButton}
          type="button"
          className="entrance-hero"
          data-identity={phase}
          disabled={phase === "intro" || phase === "identity" || phase === "revealing"}
          aria-hidden={phase === "intro" || phase === "identity"}
          onClick={reveal}
          onTouchStart={(event) => { touchStart.current = event.touches[0]?.clientY ?? null; }}
          onTouchEnd={(event) => {
            const start = touchStart.current;
            const end = event.changedTouches[0]?.clientY;
            touchStart.current = null;
            if (start !== null && end !== undefined && start - end > 24) reveal();
          }}
        >
          <span className="entrance-identity">
          <span className="entrance-brand" ref={destination}><BrandMark size={180} /></span>
          <span className="entrance-copy">
            <span className="eyebrow"><span className="gold-rule" /> {PROFILE.tagline}</span>
            <span className="entrance-name">Akbar Dwi Kurniawan<span className="text-accent-primary">.</span></span>
            <span className="entrance-role">{PROFILE.headline}</span>
            <span className="entrance-statement">{PROFILE.personalStatement}</span>
          </span>
          </span>
          <span className="entrance-hint">
            <span>Scroll or click anywhere to explore</span>
            <span className="entrance-arrow"><ArrowDown size={20} aria-hidden="true" /></span>
          </span>
        </button>
      )}
      {phase === "identity" && <span className="entrance-traveling-mark" ref={traveling}><BrandMark size={180} /></span>}
      {signature && <SignatureAnimation onComplete={finishSignature} onHandoff={replay ? undefined : handoff} />}
    </div>
  );
}
