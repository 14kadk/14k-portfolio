"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { RotateCcw } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

type Stage = "name" | "highlight" | "numeric" | "monogram" | "rotate" | "final";

const SESSION_KEY = "14k-intro-v3";
const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const NAME_PARTS = [
  { initial: "A", digit: "1", suffix: "kbar" },
  { initial: "D", digit: "4", suffix: "wi" },
  { initial: "K", digit: "K", suffix: "urniawan" },
];

const LOGO_PATHS = [
  { d: "M 5.5 5.5 L 5.5 94.5", start: 0.25, delay: 0 },
  { d: "M 5.5 50 L 46.3 5.5", start: 0, delay: 0.08 },
  { d: "M 5.5 50 L 46.3 50", start: 0, delay: 0.12 },
  { d: "M 46.3 5.5 L 46.3 94.5", start: 0.25, delay: 0.05 },
  { d: "M 46.3 50 L 94.5 5.5", start: 0, delay: 0.14 },
  { d: "M 46.3 50 L 94.5 94.5", start: 0, delay: 0.18 },
];

export function SignatureAnimation() {
  const [stage, setStage] = useState<Stage | null>(null);
  const [sequence, setSequence] = useState(0);
  const timers = useRef<number[]>([]);

  const clearTimers = useCallback(() => {
    timers.current.forEach((timer) => window.clearTimeout(timer));
    timers.current = [];
  }, []);

  const finish = useCallback(() => {
    clearTimers();
    setStage(null);
  }, [clearTimers]);

  const play = useCallback(() => {
    clearTimers();
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    setSequence((value) => value + 1);
    setStage("name");

    const schedule: Array<[number, Stage]> = [
      [700, "highlight"],
      [1380, "numeric"],
      [2100, "monogram"],
      [2940, "rotate"],
      [3700, "final"],
    ];

    timers.current = schedule.map(([delay, nextStage]) =>
      window.setTimeout(() => setStage(nextStage), delay),
    );
    timers.current.push(window.setTimeout(finish, 4250));

    try {
      sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // Storage may be unavailable in restricted browsing contexts.
    }
  }, [clearTimers, finish]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        if (sessionStorage.getItem(SESSION_KEY)) return;
      } catch {
        // Still allow the animation when storage is disabled.
      }
      if (!window.location.hash) play();
    }, 0);
    return () => {
      window.clearTimeout(timer);
      clearTimers();
    };
  }, [play, clearTimers]);

  useEffect(() => {
    if (!stage) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") finish();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [stage, finish]);

  const isNumeric = stage === "numeric";
  const isHighlighted = stage === "highlight" || isNumeric;
  const showText = stage === "name" || isHighlighted;
  const isRotated = stage === "rotate" || stage === "final";

  return (
    <>
      <button
        onClick={play}
        className="replay-button text-text-muted hover:text-accent-primary"
        type="button"
      >
        <RotateCcw size={14} /> Replay signature
      </button>

      <AnimatePresence>
        {stage && (
          <motion.div
            key={sequence}
            className="brand-intro"
            role="dialog"
            aria-label="14K brand signature"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.32, ease: EASE }}
          >
            <div className="signature-center" aria-hidden="true">
              <AnimatePresence mode="sync">
                {showText ? (
                  <motion.div
                    key="name"
                    className="signature-name"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{
                      opacity: 1,
                      y: 0,
                      scale: isNumeric ? 1.25 : 1,
                      gap: isNumeric ? "0.06em" : "0.25em",
                    }}
                    exit={{ opacity: 0, scale: 0.82, filter: "blur(4px)" }}
                    transition={{ duration: 0.43, ease: EASE }}
                  >
                    {NAME_PARTS.map(({ initial, digit, suffix }) => (
                      <span className="signature-word" key={initial}>
                        <motion.span
                          className={
                            "signature-initial" +
                            (isHighlighted ? " is-highlighted" : "")
                          }
                          animate={{ scale: isHighlighted ? 1.06 : 1 }}
                          transition={{ duration: 0.3, ease: EASE }}
                        >
                          <AnimatePresence initial={false} mode="popLayout">
                            <motion.span
                              className="signature-glyph"
                              key={isNumeric ? digit : initial}
                              initial={{ opacity: 0, y: "35%" }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: "-35%" }}
                              transition={{ duration: 0.35, ease: EASE }}
                            >
                              {isNumeric ? digit : initial}
                            </motion.span>
                          </AnimatePresence>
                        </motion.span>
                        <motion.span
                          className="signature-suffix"
                          initial={false}
                          animate={{
                            width: isNumeric ? 0 : "auto",
                            opacity: isNumeric ? 0 : isHighlighted ? 0.28 : 1,
                          }}
                          transition={{ duration: 0.44, ease: EASE }}
                        >
                          {suffix}
                        </motion.span>
                      </span>
                    ))}
                  </motion.div>
                ) : (
                  <motion.svg
                    key="mark"
                    className="signature-mark"
                    viewBox="0 0 100 100"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    initial={{ rotate: 0, opacity: 0, scale: 0.88 }}
                    animate={{
                      rotate: isRotated ? 90 : 0,
                      opacity: 1,
                      scale: 1,
                    }}
                    exit={{ opacity: 0 }}
                    transition={{
                      rotate: { duration: 0.72, ease: EASE },
                      opacity: { duration: 0.4, ease: EASE },
                      scale: { duration: 0.55, ease: EASE },
                    }}
                  >
                    <g
                      stroke="currentColor"
                      strokeWidth="10.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      {LOGO_PATHS.map(({ d, start, delay }, index) => (
                        <motion.path
                          key={d}
                          d={d}
                          className={
                            stage === "final" || index >= 3
                              ? "signature-stroke"
                              : "signature-stroke is-highlighted"
                          }
                          initial={{ pathLength: start }}
                          animate={{ pathLength: 1 }}
                          transition={{ duration: 0.52, delay, ease: EASE }}
                        />
                      ))}
                    </g>
                  </motion.svg>
                )}
              </AnimatePresence>
            </div>
            <button className="intro-skip" type="button" onClick={finish}>
              Skip
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
