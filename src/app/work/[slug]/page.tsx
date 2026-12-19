import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { getProjectBySlug, projects } from "@/data/projects";
import {
  featuredPartnerBrands,
  partnerPlatformSummary,
} from "@/data/brands";
import { StatusPill } from "@/components/StatusPill";
import { StoreLinks } from "@/components/StoreLinks";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return { title: "Project Not Found" };
  }
  return {
    title: project.title,
    description: project.summary,
    openGraph: {
      title: `${project.title} — Case Study`,
      description: project.tagline,
      images: [project.image],
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="motion-enter">
      <section className="blueprint-grid border-b border-hairline">
        <div className="mx-auto max-w-4xl px-6 py-14 md:py-18">
          <Link
            href="/work"
            className="mb-8 inline-flex items-center gap-2 text-xs font-medium text-muted transition-colors hover:text-accent"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to all work</span>
          </Link>

          <div className="space-y-6">
            <div className="flex flex-wrap items-center gap-3">
              <StatusPill status={project.status} label={project.statusLabel} />
              <span className="font-mono text-xs text-muted">
                {project.organization}
              </span>
              <span className="font-mono text-xs text-muted">
                · {project.period}
              </span>
            </div>

            <h1 className="text-3xl font-semibold tracking-tight text-ink sm:text-5xl">
              {project.title}
            </h1>
            <p className="max-w-[65ch] text-lg leading-relaxed text-muted">
              {project.tagline}
            </p>

            <StoreLinks
              playStore={project.links.playStore}
              appStore={project.links.appStore}
              website={project.links.website}
            />
          </div>
        </div>
      </section>

      <section className="border-b border-hairline bg-surface">
        <div className="mx-auto max-w-4xl px-6 py-12">
          {project.imageKind === "screenshot" ? (
            <div className="relative aspect-video w-full overflow-hidden border border-hairline bg-subtle">
              <Image
                src={project.image}
                alt={project.title}
                fill
                priority
                className="object-cover"
                sizes="(max-width: 896px) 100vw, 840px"
              />
            </div>
          ) : (
            <div className="flex flex-col gap-6 border border-hairline bg-canvas p-6 sm:flex-row sm:items-center">
              <div className="relative h-24 w-24 shrink-0 overflow-hidden border border-hairline bg-surface">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  priority
                  className="object-cover"
                  sizes="96px"
                />
              </div>
              <div className="space-y-2">
                <div className="font-mono text-xs text-muted">
                  Role: {project.role}
                </div>
                <p className="text-sm leading-relaxed text-muted">
                  {project.summary}
                </p>
              </div>
            </div>
          )}

          <div className="mt-12 grid min-w-0 gap-10">
            <div className="space-y-3">
              <h2 className="text-xl font-semibold text-ink">Overview</h2>
              <p className="max-w-[68ch] text-base leading-relaxed text-muted">
                {project.summary}
              </p>
            </div>

            <div className="space-y-3 border-t border-hairline pt-8">
              <h2 className="text-xl font-semibold text-ink">
                Engineering Problem
              </h2>
              <p className="max-w-[68ch] text-base leading-relaxed text-muted">
                {project.problem}
              </p>
            </div>

            <div className="space-y-4 border-t border-hairline pt-8">
              <h2 className="text-xl font-semibold text-ink">
                Architecture &amp; Decisions
              </h2>
              <ul className="list-disc space-y-2.5 pl-5 text-base leading-relaxed text-muted">
                {project.architecture.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="space-y-4 border-t border-hairline pt-8">
              <h2 className="text-xl font-semibold text-ink">
                Shipped Outcomes
              </h2>
              <ul className="list-disc space-y-2.5 pl-5 text-base leading-relaxed text-muted">
                {project.outcomes.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="space-y-3 border-t border-hairline pt-8">
              <h2 className="text-xl font-semibold text-ink">
                Technology Stack
              </h2>
              <div className="flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="border border-hairline bg-canvas px-3 py-1 font-mono text-xs text-ink"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {project.showsPartnerMatrix && (
              <div className="min-w-0 space-y-4 border-t border-hairline pt-8">
                <h2 className="text-xl font-semibold text-ink">
                  Selected Public Partner Distributions
                </h2>
                <p className="text-sm leading-relaxed text-muted">
                  Sample of verified public Google Play and Apple App Store
                  distributions compiled from this single white-label codebase:
                </p>
                <div className="overflow-x-auto border border-hairline">
                  <table className="w-full border-collapse text-left text-sm">
                    <thead>
                      <tr className="border-b border-hairline bg-canvas font-mono text-xs text-muted">
                        <th className="px-4 py-2.5 font-medium">Partner</th>
                        <th className="px-4 py-2.5 font-medium">Package ID</th>
                        <th className="px-4 py-2.5 font-medium">Stores</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-hairline bg-surface">
                      {featuredPartnerBrands.map((brand) => (
                        <tr key={brand.id}>
                          <td className="px-4 py-2.5 font-medium text-ink">
                            {brand.name}
                          </td>
                          <td className="px-4 py-2.5 font-mono text-xs text-muted">
                            {brand.playStoreId}
                          </td>
                          <td className="px-4 py-2.5 font-mono text-xs">
                            <div className="flex flex-wrap gap-3">
                              <a
                                href={`${partnerPlatformSummary.playStoreBaseUrl}${brand.playStoreId}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-accent hover:underline"
                              >
                                <span>Play</span>
                                <ArrowUpRight className="h-3 w-3" />
                              </a>
                              {brand.appStoreId && (
                                <a
                                  href={`${partnerPlatformSummary.appStoreBaseUrl}${brand.appStoreId}`}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 text-accent hover:underline"
                                >
                                  <span>iOS</span>
                                  <ArrowUpRight className="h-3 w-3" />
                                </a>
                              )}
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
