"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowUpRight, Globe } from "lucide-react";
import { ossProjects, type OssCategory } from "@/data/oss";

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
        className="flex flex-wrap gap-2 border-b border-hairline pb-4"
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
              className={`inline-flex items-center gap-2 border px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer ${
                active
                  ? "border-ink bg-ink text-canvas"
                  : "border-hairline bg-surface text-muted hover:border-ink hover:text-ink"
              }`}
            >
              <span>{filter.label}</span>
              <span
                className={`font-mono tabular-data ${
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
        {filtered.map((item) => (
          <article
            key={item.slug}
            className="grid gap-6 p-6 transition-colors hover:bg-canvas/50 lg:grid-cols-12"
          >
            <div className="space-y-3 lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="font-mono text-xs text-accent">
                  {item.categoryLabel}
                </span>
                {item.hostedOnDomain && (
                  <span className="inline-flex items-center gap-1 border border-accent/30 bg-accent-tint px-2 py-0.5 font-mono text-xs text-accent-ink">
                    <Globe className="h-3 w-3" />
                    <span>Hosted on fandiidnaf.dev</span>
                  </span>
                )}
              </div>

              <h2 className="text-xl font-semibold tracking-tight text-ink">
                {item.name}
              </h2>
              <p className="text-sm leading-relaxed text-muted">
                {item.summary}
              </p>

              <ul className="list-disc space-y-1.5 pl-5 text-sm text-muted">
                {item.highlights.map((bullet, idx) => (
                  <li key={idx}>{bullet}</li>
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
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 420px"
                  />
                </div>
              )}

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={item.primaryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-9 items-center gap-1.5 bg-accent px-4 text-xs font-medium text-white transition-colors hover:bg-accent-ink"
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
          </article>
        ))}
      </div>
    </div>
  );
}
