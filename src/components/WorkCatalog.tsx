"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { projects, type ProjectStatus } from "@/data/projects";
import { StatusPill } from "@/components/StatusPill";
import { StoreLinks } from "@/components/StoreLinks";
import { EASE_ARCHITECTURAL } from "@/components/MotionPrimitives";

type FilterValue = "all" | ProjectStatus;

const filters: { value: FilterValue; label: string }[] = [
  { value: "all", label: "All Work" },
  { value: "published", label: "Production Stores" },
  { value: "in-development", label: "In Development" },
  { value: "enterprise", label: "Enterprise Private" },
];

export function WorkCatalog() {
  const [activeFilter, setActiveFilter] = useState<FilterValue>("all");

  const filtered =
    activeFilter === "all"
      ? projects
      : projects.filter((p) => p.status === activeFilter);

  const countFor = (value: FilterValue) =>
    value === "all"
      ? projects.length
      : projects.filter((p) => p.status === value).length;

  return (
    <div className="space-y-8">
      <div
        role="tablist"
        aria-label="Filter projects by release status"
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
                  layoutId="work-filter-pill"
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

      <div className="grid gap-6 md:grid-cols-2">
        {filtered.map((project, idx) => (
          <motion.article
            key={project.slug}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.35,
              delay: Math.min(idx * 0.04, 0.2),
              ease: EASE_ARCHITECTURAL,
            }}
            className="card-frame flex flex-col"
          >
            <div className="card-surface flex flex-1 flex-col justify-between border border-hairline bg-surface">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline bg-canvas px-5 py-3">
                  <span className="font-mono text-xs text-muted">
                    {project.period}
                  </span>
                  <StatusPill
                    status={project.status}
                    label={project.statusLabel}
                  />
                </div>

                {project.imageKind === "screenshot" ? (
                  <div className="relative aspect-video w-full overflow-hidden border-b border-hairline bg-subtle">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="card-media object-cover"
                      sizes="(max-width: 768px) 100vw, 540px"
                    />
                  </div>
                ) : (
                  <div className="flex items-center gap-4 border-b border-hairline bg-canvas/50 p-5">
                    <div className="relative h-16 w-16 shrink-0 overflow-hidden border border-hairline bg-surface">
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        className="card-media object-cover"
                        sizes="64px"
                      />
                    </div>
                    <div className="space-y-1">
                      <div className="font-mono text-xs text-muted">
                        {project.organization}
                      </div>
                      <div className="text-sm font-medium text-ink">
                        {project.role}
                      </div>
                    </div>
                  </div>
                )}

                <div className="space-y-3 p-5">
                  <div className="space-y-1">
                    <h2 className="text-xl font-semibold tracking-tight text-ink">
                      <Link
                        href={`/work/${project.slug}`}
                        className="transition-colors hover:text-accent"
                      >
                        {project.title}
                      </Link>
                    </h2>
                    <p className="text-sm text-muted">{project.tagline}</p>
                  </div>

                  <p className="text-sm leading-relaxed text-muted">
                    {project.summary}
                  </p>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="border border-hairline bg-canvas px-2.5 py-0.5 font-mono text-xs text-muted"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-hairline bg-canvas px-5 py-3.5">
                <StoreLinks
                  playStore={project.links.playStore}
                  appStore={project.links.appStore}
                  website={project.links.website}
                  compact
                />
                <Link
                  href={`/work/${project.slug}`}
                  className="inline-flex items-center gap-1 text-xs font-medium text-accent transition-colors hover:text-accent-ink"
                >
                  <span>Architecture &amp; Details</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
}
