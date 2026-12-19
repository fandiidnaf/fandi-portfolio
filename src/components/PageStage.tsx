"use client";

import { useCallback, useEffect, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { EASE_ARCHITECTURAL } from "@/components/MotionPrimitives";
import {
  TypewriterHeadline,
  type TypewriterSegment,
} from "@/components/TypewriterHeadline";

interface PageStageProps {
  segments: TypewriterSegment[];
  headlineClassName?: string;
  headerClassName?: string;
  headerWidthClass?: string;
  headerTop?: ReactNode;
  headerBelowHeadline?: ReactNode;
  headerAside?: ReactNode;
  children: ReactNode;
}

function BlueprintSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="mx-auto max-w-6xl space-y-6 px-6 py-12"
    >
      <div className="flex items-center justify-between border border-hairline bg-surface px-5 py-4">
        <div className="h-4 w-48 animate-pulse bg-subtle" />
        <div className="h-4 w-24 animate-pulse bg-subtle" />
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-4 border border-hairline bg-surface p-6">
          <div className="h-32 w-full animate-pulse border border-hairline bg-subtle/70" />
          <div className="h-5 w-2/3 animate-pulse bg-subtle" />
          <div className="h-3.5 w-full animate-pulse bg-subtle/80" />
          <div className="h-3.5 w-4/5 animate-pulse bg-subtle/80" />
        </div>
        <div className="space-y-4 border border-hairline bg-surface p-6">
          <div className="h-32 w-full animate-pulse border border-hairline bg-subtle/70" />
          <div className="h-5 w-1/2 animate-pulse bg-subtle" />
          <div className="h-3.5 w-full animate-pulse bg-subtle/80" />
          <div className="h-3.5 w-3/4 animate-pulse bg-subtle/80" />
        </div>
      </div>
    </div>
  );
}

export function PageStage({
  segments,
  headlineClassName,
  headerClassName = "",
  headerWidthClass = "max-w-6xl",
  headerTop,
  headerBelowHeadline,
  headerAside,
  children,
}: PageStageProps) {
  const prefersReducedMotion = useReducedMotion();
  const [revealed, setRevealed] = useState(false);
  const [forceComplete, setForceComplete] = useState(false);

  const revealNow = useCallback(() => {
    setForceComplete(true);
    setRevealed(true);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) {
      const t = setTimeout(revealNow, 0);
      return () => clearTimeout(t);
    }

    // Safety ceiling so throttled background tabs never leave content hidden
    const fallback = setTimeout(() => {
      setRevealed(true);
    }, 1500);

    const onScroll = () => {
      if (window.scrollY > 16) revealNow();
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === "Enter" || e.key === " ") {
        revealNow();
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKeyDown);

    return () => {
      clearTimeout(fallback);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [prefersReducedMotion, revealNow]);

  const showRealContent = revealed || Boolean(prefersReducedMotion);

  return (
    <div onClick={() => !showRealContent && revealNow()}>
      <section className={`blueprint-grid border-b border-hairline ${headerClassName}`}>
        <div className={`mx-auto ${headerWidthClass} px-6 py-14 md:py-20`}>
          <div
            className={
              headerAside
                ? "grid items-start gap-12 lg:grid-cols-12"
                : "max-w-3xl space-y-5"
            }
          >
            <div className={headerAside ? "space-y-6 lg:col-span-7" : "space-y-5"}>
              {headerTop}
              <TypewriterHeadline
                segments={segments}
                className={headlineClassName}
                forceComplete={forceComplete}
                onComplete={() => setRevealed(true)}
              />
              {headerBelowHeadline && (
                <motion.div
                  initial={false}
                  animate={{
                    opacity: showRealContent ? 1 : 0,
                    y: showRealContent ? 0 : 8,
                  }}
                  transition={{ duration: 0.42, ease: EASE_ARCHITECTURAL }}
                  className={showRealContent ? "" : "pointer-events-none"}
                >
                  {headerBelowHeadline}
                </motion.div>
              )}
            </div>

            {headerAside && (
              <motion.div
                initial={false}
                animate={{
                  opacity: showRealContent ? 1 : 0.08,
                  y: showRealContent ? 0 : 10,
                }}
                transition={{
                  duration: 0.48,
                  delay: showRealContent ? 0.06 : 0,
                  ease: EASE_ARCHITECTURAL,
                }}
                className={`lg:col-span-5 ${
                  showRealContent ? "" : "pointer-events-none"
                }`}
              >
                {headerAside}
              </motion.div>
            )}
          </div>
        </div>
      </section>

      <div className="relative">
        <AnimatePresence>
          {!showRealContent && (
            <motion.div
              key="stage-skeleton"
              initial={{ opacity: 0.9 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25, ease: EASE_ARCHITECTURAL }}
              className="pointer-events-none absolute inset-x-0 top-0 z-10 bg-canvas/95"
            >
              <BlueprintSkeleton />
            </motion.div>
          )}
        </AnimatePresence>

        <motion.div
          initial={false}
          animate={{
            opacity: showRealContent ? 1 : 0,
            y: showRealContent ? 0 : 10,
          }}
          transition={{ duration: 0.45, ease: EASE_ARCHITECTURAL }}
          className={showRealContent ? "" : "pointer-events-none"}
        >
          {children}
        </motion.div>
      </div>
    </div>
  );
}
