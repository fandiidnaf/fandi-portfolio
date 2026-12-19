"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { EASE_ARCHITECTURAL } from "@/components/MotionPrimitives";

interface Segment {
  text: string;
  accent?: boolean;
}

const SEGMENTS: Segment[] = [
  { text: "Mobile systems & " },
  { text: "developer tooling", accent: true },
  { text: " built for production." },
];

const FULL_TEXT = SEGMENTS.map((s) => s.text).join("");
const TOTAL_CHARS = FULL_TEXT.length;

function renderTypedSegments(count: number) {
  let remaining = count;
  return SEGMENTS.map((seg, idx) => {
    if (remaining <= 0) return null;
    const slice = seg.text.slice(0, remaining);
    remaining -= slice.length;
    return seg.accent ? (
      <span key={idx} className="font-serif font-normal italic text-accent">
        {slice}
      </span>
    ) : (
      <span key={idx}>{slice}</span>
    );
  });
}

export function TypewriterHeadline() {
  const prefersReducedMotion = useReducedMotion();
  const [charCount, setCharCount] = useState<number>(0);
  const [done, setDone] = useState<boolean>(false);
  const [showCaret, setShowCaret] = useState<boolean>(true);

  useEffect(() => {
    let timeoutId: ReturnType<typeof setTimeout> | undefined;
    let fadeId: ReturnType<typeof setTimeout> | undefined;
    let cancelled = false;

    const startTimer = setTimeout(() => {
      if (cancelled) return;
      if (prefersReducedMotion) {
        setCharCount(TOTAL_CHARS);
        setDone(true);
        setShowCaret(false);
        return;
      }

      let current = 0;
      const step = () => {
        if (cancelled) return;
        current += 1;
        setCharCount(current);

        if (current < TOTAL_CHARS) {
          const ch = FULL_TEXT[current - 1];
          const delay = ch === "&" ? 85 : ch === " " ? 32 : 23;
          timeoutId = setTimeout(step, delay);
        } else {
          setDone(true);
          fadeId = setTimeout(() => {
            if (!cancelled) setShowCaret(false);
          }, 1150);
        }
      };

      timeoutId = setTimeout(step, 80);
    }, 0);

    return () => {
      cancelled = true;
      clearTimeout(startTimer);
      if (timeoutId) clearTimeout(timeoutId);
      if (fadeId) clearTimeout(fadeId);
    };
  }, [prefersReducedMotion]);

  return (
    <h1 className="relative max-w-2xl text-4xl leading-[1.08] font-semibold tracking-tight text-ink sm:text-5xl lg:text-6xl">
      <span className="sr-only">{FULL_TEXT}</span>

      {/* Reserves exact multi-line height so content below never jumps (CLS = 0) */}
      <span aria-hidden="true" className="invisible block select-none">
        {SEGMENTS.map((seg, idx) =>
          seg.accent ? (
            <span
              key={idx}
              className="font-serif font-normal italic text-accent"
            >
              {seg.text}
            </span>
          ) : (
            <span key={idx}>{seg.text}</span>
          ),
        )}
      </span>

      <span aria-hidden="true" className="absolute inset-0 block">
        {renderTypedSegments(charCount)}
        {!prefersReducedMotion && (
          <motion.span
            initial={{ opacity: 1 }}
            animate={{
              opacity: showCaret ? (done ? [1, 0.25, 1, 0] : 1) : 0,
            }}
            transition={
              done
                ? { duration: 1.1, ease: EASE_ARCHITECTURAL }
                : { duration: 0.1 }
            }
            className="ml-1 inline-block h-[0.86em] w-[2px] translate-y-[0.06em] bg-accent align-baseline"
          />
        )}
      </span>
    </h1>
  );
}
