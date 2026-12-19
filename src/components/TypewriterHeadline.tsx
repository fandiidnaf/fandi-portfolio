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
  onProgress?: (ratio: number) => void;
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
  onProgress,
  onComplete,
}: TypewriterHeadlineProps) {
  const prefersReducedMotion = useReducedMotion();
  const fullText = segments.map((s) => s.text).join("");
  const totalChars = fullText.length;
  const accentOffsetsKey = segments
    .reduce<{ pos: number; offsets: number[] }>(
      (acc, seg) => {
        if (seg.accent && acc.pos > 0) acc.offsets.push(acc.pos);
        acc.pos += seg.text.length;
        return acc;
      },
      { pos: 0, offsets: [] },
    )
    .offsets.join(",");

  const [charCount, setCharCount] = useState<number>(0);
  const [done, setDone] = useState<boolean>(false);
  const [showCaret, setShowCaret] = useState<boolean>(true);
  const onProgressRef = useRef(onProgress);
  const onCompleteRef = useRef(onComplete);
  useEffect(() => {
    onProgressRef.current = onProgress;
    onCompleteRef.current = onComplete;
  }, [onProgress, onComplete]);

  useEffect(() => {
    let timeoutId: ReturnType<typeof setTimeout> | undefined;
    let fadeId: ReturnType<typeof setTimeout> | undefined;
    let cancelled = false;

    const completeNow = () => {
      if (cancelled) return;
      setCharCount(totalChars);
      setDone(true);
      onProgressRef.current?.(1);
      onCompleteRef.current?.();
      fadeId = setTimeout(() => {
        if (!cancelled) setShowCaret(false);
      }, 1100);
    };

    const startTimer = setTimeout(() => {
      if (cancelled) return;
      if (prefersReducedMotion || forceComplete || totalChars === 0) {
        setCharCount(totalChars);
        setDone(true);
        setShowCaret(false);
        onProgressRef.current?.(1);
        onCompleteRef.current?.();
        return;
      }

      // Editorial luxury tempo (~38ms/char weighted cadence, ~1.25s–1.9s total)
      const targetDurationMs = Math.min(Math.max(totalChars * 38, 1250), 1900);
      const baseStepMs = targetDurationMs / Math.max(totalChars, 1);
      const accentStarts = new Set(
        accentOffsetsKey
          ? accentOffsetsKey.split(",").map((n) => Number.parseInt(n, 10))
          : [],
      );

      let current = 0;
      const step = () => {
        if (cancelled) return;
        current += 1;
        setCharCount(current);
        onProgressRef.current?.(current / totalChars);

        if (current < totalChars) {
          const ch = fullText[current - 1];
          const isAccentBoundary = accentStarts.has(current);
          const cadenceWave = current % 3 === 0 ? 0.96 : 0.88;
          const modifier =
            ch === "&" || ch === "." || ch === "—"
              ? 2.4
              : ch === "," || ch === ":"
                ? 1.8
                : isAccentBoundary
                  ? 1.85
                  : ch === " "
                    ? 1.32
                    : cadenceWave;
          timeoutId = setTimeout(
            step,
            Math.max(18, Math.round(baseStepMs * modifier)),
          );
        } else {
          completeNow();
        }
      };

      timeoutId = setTimeout(step, 110);
    }, 0);

    return () => {
      cancelled = true;
      clearTimeout(startTimer);
      if (timeoutId) clearTimeout(timeoutId);
      if (fadeId) clearTimeout(fadeId);
    };
  }, [fullText, totalChars, accentOffsetsKey, prefersReducedMotion, forceComplete]);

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
