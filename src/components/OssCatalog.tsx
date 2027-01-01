"use client";

import Image from "next/image";
import { useState } from "react";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { ossProjects, type OssCategory } from "@/data/oss";
import { EASE_ARCHITECTURAL } from "@/components/MotionPrimitives";

type FilterValue = "all" | OssCategory;

const filters: { value: FilterValue; label: string }[] = [
  { value: "all", label: "All Projects" },
  { value: "ide-plugin", label: "IDE Plugins" },
  { value: "web-tool", label: "Web Tools & Docs" },
  { value: "cli-extension", label: "CLI & Extensions" },
  { value: "flutter-package", label: "Flutter & Packages" },
];

export function OssCatalog() {
  const [activeFilter, setActiveFilter] = useState<FilterValue>("all");

  const filtered =
    activeFilter === "all"
      ? ossProjects
      : ossProjects.filter((item) => item.category === activeFilter);

  const countFor = (value: FilterValue) =>
    value === "all"
      ? ossProjects.length
      : ossProjects.filter((item) => item.category === value).length;

  return (
    <div className="space-y-8">
      <div
        role="tablist"
        aria-label="Filter open source projects by category"
        className="scroll-strip flex flex-nowrap gap-2 overflow-x-auto border-b border-hairline pb-4 sm:flex-wrap sm:overflow-x-visible"
      >
        {filters.map((filter) => {
          const active = activeFilter === filter.value;
          return (
            <button
              key={filter.value}
              role="tab"
              aria-selected={active}
              type="button"
              onClick={() => setActiveFilter(filter.value)}
              className={`relative inline-flex min-h-11 shrink-0 items-center gap-2 whitespace-nowrap border px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer sm:min-h-0 ${
                active
                  ? "border-ink text-canvas"
                  : "border-hairline bg-surface text-muted hover:border-ink hover:text-ink"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="oss-filter-pill"
                  transition={{ duration: 0.24, ease: EASE_ARCHITECTURAL }}
                  className="absolute inset-0 bg-ink"
                />
              )}
              <span className="relative z-10">{filter.label}</span>
              <span
                className={`relative z-10 font-mono tabular-data ${
                  active ? "text-canvas/80" : "text-muted"
                }`}
              >
                {countFor(filter.value)}
              </span>
            </button>
          );
        })}
      </div>

      <div className="divide-y divide-hairline border border-hairline bg-surface">
        {filtered.map((item, idx) => (
          <motion.article
            key={item.slug}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.35,
              delay: Math.min(idx * 0.04, 0.2),
              ease: EASE_ARCHITECTURAL,
            }}
            className="card-frame grid gap-6 p-6 transition-colors hover:bg-canvas/50 lg:grid-cols-12"
          >
            <div className="space-y-3 lg:col-span-7">
              <div className="space-y-1">
                <h2 className="text-xl font-semibold tracking-tight text-ink">
                  {item.name}
                </h2>
                <div className="font-mono text-xs text-accent">
                  {item.categoryLabel}
                </div>
              </div>
              <p className="max-w-[64ch] text-sm leading-relaxed text-muted">
                {item.summary}
              </p>

              <ul className="max-w-[64ch] list-disc space-y-1.5 pl-5 text-sm text-muted">
                {item.highlights.map((bullet, bulletIdx) => (
                  <li key={bulletIdx}>{bullet}</li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-1.5 pt-1">
                {item.stack.map((tech) => (
                  <span
                    key={tech}
                    className="border border-hairline bg-canvas px-2.5 py-0.5 font-mono text-xs text-muted"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-col justify-between gap-4 lg:col-span-5 lg:items-end">
              {item.image && (
                <div className="relative aspect-video w-full overflow-hidden border border-hairline bg-subtle">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="card-media object-cover"
                    sizes="(max-width: 1024px) 100vw, 420px"
                  />
                </div>
              )}

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={item.primaryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-9 items-center gap-1.5 bg-accent px-4 text-xs font-medium text-white transition-all duration-150 hover:bg-accent-ink active:scale-[0.98]"
                >
                  <span>{item.primaryLabel}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href={item.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-9 items-center gap-1.5 border border-hairline bg-canvas px-4 font-mono text-xs text-ink transition-colors hover:border-ink"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
}
