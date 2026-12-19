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
      className="mx-auto max-w-6xl space-y-6 px-6 py-12 opacity-75 [mask-image:linear-gradient(to_bottom,black_55%,transparent_100%)]"
    >
      <div className="flex items-center justify-between border border-hairline/70 bg-surface/70 px-5 py-4">
        <div className="h-3.5 w-48 animate-pulse bg-subtle/80" />
        <div className="h-3.5 w-24 animate-pulse bg-subtle/70" />
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-4 border border-hairline/70 bg-surface/70 p-6">
          <div className="h-32 w-full animate-pulse border border-hairline/60 bg-subtle/50" />
          <div className="h-4 w-2/3 animate-pulse bg-subtle/75" />
          <div className="h-3 w-full animate-pulse bg-subtle/60" />
          <div className="h-3 w-4/5 animate-pulse bg-subtle/60" />
        </div>
        <div className="space-y-4 border border-hairline/70 bg-surface/70 p-6">
          <div className="h-32 w-full animate-pulse border border-hairline/60 bg-subtle/50" />
          <div className="h-4 w-1/2 animate-pulse bg-subtle/75" />
          <div className="h-3 w-full animate-pulse bg-subtle/60" />
          <div className="h-3 w-3/4 animate-pulse bg-subtle/60" />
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
  const [progress, setProgress] = useState(0);
  const [forceComplete, setForceComplete] = useState(false);

  const revealNow = useCallback(() => {
    setForceComplete(true);
    setProgress(1);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) {
      const t = setTimeout(revealNow, 0);
      return () => clearTimeout(t);
    }

    // Safety ceiling beyond the 1.9s max headline duration so throttled tabs never stall
    const fallback = setTimeout(() => {
      setProgress(1);
    }, 2600);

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

  const isImmediate = Boolean(prefersReducedMotion) || forceComplete;
  const headerStageReady = isImmediate || progress >= 0.55;
  const bodyStageReady = isImmediate || progress >= 0.8;

  return (
    <div onClick={() => !bodyStageReady && revealNow()}>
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
                onProgress={(ratio) =>
                  setProgress((prev) => (ratio > prev ? ratio : prev))
                }
                onComplete={() => setProgress(1)}
              />
              {headerBelowHeadline && (
                <motion.div
                  initial={false}
                  animate={{
                    opacity: headerStageReady ? 1 : 0,
                    y: headerStageReady ? 0 : 10,
                  }}
                  transition={{ duration: 0.72, ease: EASE_ARCHITECTURAL }}
                  className={headerStageReady ? "" : "pointer-events-none"}
                >
                  {headerBelowHeadline}
                </motion.div>
              )}
            </div>

            {headerAside && (
              <div className="relative lg:col-span-5">
                <AnimatePresence>
                  {!headerStageReady && (
                    <motion.div
                      key="aside-wireframe"
                      aria-hidden="true"
                      initial={{ opacity: 0.75 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.55, ease: EASE_ARCHITECTURAL }}
                      className="pointer-events-none absolute inset-0 border border-hairline/70 bg-surface/55 p-4"
                    >
                      <div className="h-[64%] w-full animate-pulse border border-hairline/50 bg-subtle/55" />
                      <div className="mt-4 space-y-3">
                        <div className="h-3 w-full animate-pulse bg-subtle/65" />
                        <div className="h-3 w-5/6 animate-pulse bg-subtle/55" />
                        <div className="h-3 w-2/3 animate-pulse bg-subtle/55" />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
                <motion.div
                  initial={false}
                  animate={{
                    opacity: headerStageReady ? 1 : 0,
                    y: headerStageReady ? 0 : 10,
                  }}
                  transition={{
                    duration: 0.75,
                    delay: headerStageReady ? 0.08 : 0,
                    ease: EASE_ARCHITECTURAL,
                  }}
                  className={headerStageReady ? "" : "pointer-events-none"}
                >
                  {headerAside}
                </motion.div>
              </div>
            )}
          </div>
        </div>
      </section>

      <div className="relative">
        <AnimatePresence>
          {!bodyStageReady && (
            <motion.div
              key="stage-skeleton"
              initial={{ opacity: 0.8 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, ease: EASE_ARCHITECTURAL }}
              className="pointer-events-none absolute inset-x-0 top-0 z-10 bg-canvas/85"
            >
              <BlueprintSkeleton />
            </motion.div>
          )}
        </AnimatePresence>

        <motion.div
          initial={false}
          animate={{
            opacity: bodyStageReady ? 1 : 0,
            y: bodyStageReady ? 0 : 12,
          }}
          transition={{ duration: 0.85, ease: EASE_ARCHITECTURAL }}
          className={bodyStageReady ? "" : "pointer-events-none"}
        >
          {children}
        </motion.div>
      </div>
    </div>
  );
}
