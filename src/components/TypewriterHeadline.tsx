"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { EASE_ARCHITECTURAL } from "@/components/MotionPrimitives";

export interface TypewriterSegment {
  text: string;
  accent?: boolean;
}

interface TypewriterHeadlineProps {
  segments: TypewriterSegment[];
  className?: string;
  forceComplete?: boolean;
  onComplete?: () => void;
}

function renderTypedSegments(segments: TypewriterSegment[], count: number) {
  let remaining = count;
  return segments.map((seg, idx) => {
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

export function TypewriterHeadline({
  segments,
  className = "max-w-2xl text-4xl leading-[1.08] font-semibold tracking-tight text-ink sm:text-5xl lg:text-6xl",
  forceComplete = false,
  onComplete,
}: TypewriterHeadlineProps) {
  const prefersReducedMotion = useReducedMotion();
  const fullText = segments.map((s) => s.text).join("");
  const totalChars = fullText.length;

  const [charCount, setCharCount] = useState<number>(0);
  const [done, setDone] = useState<boolean>(false);
  const [showCaret, setShowCaret] = useState<boolean>(true);
  const onCompleteRef = useRef(onComplete);
  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    let timeoutId: ReturnType<typeof setTimeout> | undefined;
    let fadeId: ReturnType<typeof setTimeout> | undefined;
    let cancelled = false;

    const completeNow = () => {
      if (cancelled) return;
      setCharCount(totalChars);
      setDone(true);
      onCompleteRef.current?.();
      fadeId = setTimeout(() => {
        if (!cancelled) setShowCaret(false);
      }, 950);
    };

    const startTimer = setTimeout(() => {
      if (cancelled) return;
      if (prefersReducedMotion || forceComplete || totalChars === 0) {
        setCharCount(totalChars);
        setDone(true);
        setShowCaret(false);
        onCompleteRef.current?.();
        return;
      }

      // Adaptive total typing duration: ~500ms for short titles, ~1050ms for long titles
      const targetDurationMs = Math.min(Math.max(totalChars * 19, 480), 1050);
      const baseStepMs = targetDurationMs / Math.max(totalChars, 1);

      let current = 0;
      const step = () => {
        if (cancelled) return;
        current += 1;
        setCharCount(current);

        if (current < totalChars) {
          const ch = fullText[current - 1];
          const modifier = ch === "&" ? 2.1 : ch === " " ? 1.15 : 0.92;
          timeoutId = setTimeout(step, Math.max(10, Math.round(baseStepMs * modifier)));
        } else {
          completeNow();
        }
      };

      timeoutId = setTimeout(step, 50);
    }, 0);

    return () => {
      cancelled = true;
      clearTimeout(startTimer);
      if (timeoutId) clearTimeout(timeoutId);
      if (fadeId) clearTimeout(fadeId);
    };
  }, [fullText, totalChars, prefersReducedMotion, forceComplete]);

  return (
    <h1 className={`relative ${className}`}>
      <span className="sr-only">{fullText}</span>

      {/* Reserves exact multi-line height so layout below never shifts (CLS = 0) */}
      <span aria-hidden="true" className="invisible block select-none">
        {segments.map((seg, idx) =>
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
        {renderTypedSegments(segments, charCount)}
        {!prefersReducedMotion && !forceComplete && (
          <motion.span
            initial={{ opacity: 1 }}
            animate={{
              opacity: showCaret ? (done ? [1, 0.25, 1, 0] : 1) : 0,
            }}
            transition={
              done
                ? { duration: 0.95, ease: EASE_ARCHITECTURAL }
                : { duration: 0.08 }
            }
            className="ml-1 inline-block h-[0.86em] w-[2px] translate-y-[0.06em] bg-accent align-baseline"
          />
        )}
      </span>
    </h1>
  );
}
