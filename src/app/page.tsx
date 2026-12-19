import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, FileText } from "lucide-react";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { experiences } from "@/data/experience";
import { ossProjects } from "@/data/oss";
import { StatusPill } from "@/components/StatusPill";
import { StoreLinks } from "@/components/StoreLinks";
import {
  HeroReveal,
  MotionList,
  MotionListItem,
  ScrollReveal,
} from "@/components/MotionPrimitives";

export default function HomePage() {
  const featuredProjects = projects.filter((p) => p.featured);
  const featuredOss = ossProjects.slice(0, 4);

  return (
    <div>
      {/* First Viewport: Editorial Drafting Frame */}
      <section className="blueprint-grid border-b border-hairline">
        <div className="mx-auto max-w-6xl px-6 py-16 md:py-24">
          <div className="grid items-start gap-12 lg:grid-cols-12">
            <div className="space-y-8 lg:col-span-7">
              <HeroReveal delay={0.02}>
                <div className="inline-flex items-center gap-2 border border-live/30 bg-live-bg px-3 py-1 font-mono text-xs text-live">
                  <span
                    className="h-2 w-2 rounded-full bg-live animate-pulse"
                    aria-hidden="true"
                  />
                  <span>{profile.availability.status}</span>
                </div>
              </HeroReveal>

              <HeroReveal delay={0.09} className="space-y-5">
                <h1 className="max-w-2xl text-4xl leading-[1.08] font-semibold tracking-tight text-ink sm:text-5xl lg:text-6xl">
                  Mobile systems &amp;{" "}
                  <span className="font-serif font-normal italic text-accent">
                    developer tooling
                  </span>{" "}
                  built for production.
                </h1>
                <p className="max-w-[65ch] text-base leading-relaxed text-muted sm:text-lg">
                  Hi, I&apos;m {profile.name} — a {profile.role} shipping
                  multi-brand white-label Flutter platforms across 60 partner
                  Google Play and App Store distributions, native Android/iOS
                  integrations, and JetBrains Marketplace IDE plugins.
                </p>
              </HeroReveal>

              <HeroReveal delay={0.16}>
                <div className="flex flex-wrap items-center gap-3">
                  <Link
                    href="/work"
                    className="inline-flex h-11 items-center gap-2 bg-accent px-5 text-sm font-medium text-white transition-all duration-150 hover:bg-accent-ink active:scale-[0.98]"
                  >
                    <span>Explore Shipped Work</span>
                    <ArrowRight className="h-4 w-4" strokeWidth={1.7} />
                  </Link>
                  <Link
                    href="/oss"
                    className="inline-flex h-11 items-center gap-2 border border-hairline bg-surface px-5 text-sm font-medium text-ink transition-all duration-150 hover:border-ink active:scale-[0.98]"
                  >
                    <span>Open Source &amp; Tooling</span>
                  </Link>
                  <Link
                    href="/cv"
                    className="inline-flex h-11 items-center gap-2 px-3 text-sm font-medium text-muted underline decoration-hairline underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                  >
                    <FileText className="h-4 w-4" strokeWidth={1.6} />
                    <span>Web CV &amp; ATS PDF</span>
                  </Link>
                </div>
              </HeroReveal>
            </div>

            <HeroReveal
              delay={0.14}
              className="border border-hairline bg-surface lg:col-span-5"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-hairline bg-subtle">
                <Image
                  src={profile.portrait}
                  alt={profile.name}
                  fill
                  priority
                  className="object-cover object-top"
                  sizes="(max-width: 1024px) 100vw, 420px"
                />
              </div>

              <div className="divide-y divide-hairline">
                <div className="flex items-center justify-between px-4 py-3 text-xs">
                  <span className="font-medium text-ink">Current Role</span>
                  <span className="font-mono text-muted">
                    SIESTA · July 2026–Present
                  </span>
                </div>
                <div className="flex items-center justify-between px-4 py-3 text-xs">
                  <span className="font-medium text-ink">
                    White-Label Scale
                  </span>
                  <span className="font-mono tabular-data text-accent">
                    60 Partner Store Apps
                  </span>
                </div>
                <div className="flex items-center justify-between px-4 py-3 text-xs">
                  <span className="font-medium text-ink">
                    Native &amp; KMP Stack
                  </span>
                  <span className="font-mono text-muted">
                    Kotlin · Compose · Swift
                  </span>
                </div>
                <div className="flex items-center justify-between px-4 py-3 text-xs">
                  <span className="font-medium text-ink">Location</span>
                  <span className="font-mono text-muted">
                    Kediri, ID · UTC+7
                  </span>
                </div>
              </div>
            </HeroReveal>
          </div>
        </div>
      </section>

      {/* Flagship Applications & Architecture */}
      <section className="border-b border-hairline bg-surface">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <ScrollReveal className="mb-10 flex flex-col gap-4 border-b border-hairline pb-6 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-2">
              <h2 className="text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
                Featured production work
              </h2>
              <p className="max-w-[65ch] text-sm leading-relaxed text-muted sm:text-base">
                Cross-platform mobile apps live on Google Play and Apple App
                Store, alongside active Clean Architecture platform migrations.
              </p>
            </div>
            <Link
              href="/work"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-accent transition-colors hover:text-accent-ink"
            >
              <span>All 10 projects</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </ScrollReveal>

          <MotionList className="grid gap-6 md:grid-cols-2">
            {featuredProjects.map((project) => (
              <MotionListItem key={project.slug} className="card-frame flex">
                <article className="card-surface flex flex-1 flex-col justify-between border border-hairline bg-canvas">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline bg-surface px-5 py-3">
                      <span className="min-w-0 font-mono text-xs text-muted">
                        {project.organization}
                      </span>
                      <StatusPill
                        status={project.status}
                        label={project.statusLabel}
                      />
                    </div>

                    <div className="p-5">
                      <div className="mb-4 flex items-start gap-4">
                        {project.imageKind === "app-icon" ? (
                          <div className="relative h-16 w-16 shrink-0 overflow-hidden border border-hairline bg-surface">
                            <Image
                              src={project.image}
                              alt={project.title}
                              fill
                              loading="eager"
                              className="card-media object-cover"
                              sizes="64px"
                            />
                          </div>
                        ) : (
                          <div className="relative aspect-video w-28 shrink-0 overflow-hidden border border-hairline bg-surface">
                            <Image
                              src={project.image}
                              alt={project.title}
                              fill
                              loading="eager"
                              className="card-media object-cover"
                              sizes="112px"
                            />
                          </div>
                        )}
                        <div className="space-y-1">
                          <h3 className="text-xl font-semibold tracking-tight text-ink">
                            <Link
                              href={`/work/${project.slug}`}
                              className="transition-colors hover:text-accent"
                            >
                              {project.title}
                            </Link>
                          </h3>
                          <p className="text-sm leading-snug text-muted">
                            {project.tagline}
                          </p>
                        </div>
                      </div>

                      <p className="text-sm leading-relaxed text-muted">
                        {project.summary}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {project.stack.slice(0, 5).map((item) => (
                          <span
                            key={item}
                            className="border border-hairline bg-surface px-2.5 py-0.5 font-mono text-xs text-muted"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-hairline bg-surface px-5 py-3.5">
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
                      <span>Case Study</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </article>
              </MotionListItem>
            ))}
          </MotionList>
        </div>
      </section>

      {/* Open Source & Developer Tooling */}
      <section className="border-b border-hairline bg-canvas">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <ScrollReveal className="mb-10 flex flex-col gap-4 border-b border-hairline pb-6 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-2">
              <h2 className="text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
                Open source &amp; developer tooling
              </h2>
              <p className="max-w-[65ch] text-sm leading-relaxed text-muted sm:text-base">
                Native Kotlin plugins for Android Studio &amp; IntelliJ IDEA,
                Fastlane automation guides, and web utilities.
              </p>
            </div>
            <Link
              href="/oss"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-accent transition-colors hover:text-accent-ink"
            >
              <span>Browse all tooling</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </ScrollReveal>

          <MotionList className="divide-y divide-hairline border border-hairline bg-surface">
            {featuredOss.map((item) => (
              <MotionListItem key={item.slug}>
                <div className="grid gap-4 p-5 transition-colors hover:bg-canvas/60 md:grid-cols-12 md:items-center">
                  <div className="space-y-1 md:col-span-4">
                    <div className="font-mono text-xs text-accent">
                      {item.categoryLabel}
                    </div>
                    <h3 className="text-lg font-semibold text-ink">
                      {item.name}
                    </h3>
                  </div>
                  <p className="text-sm leading-relaxed text-muted md:col-span-5">
                    {item.summary}
                  </p>
                  <div className="flex flex-wrap items-center gap-2 md:col-span-3 md:justify-end">
                    <a
                      href={item.primaryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 border border-hairline bg-canvas px-3 py-1.5 text-xs font-medium text-ink transition-colors hover:border-accent hover:text-accent"
                    >
                      <span>{item.primaryLabel}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                    <a
                      href={item.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-2 py-1.5 font-mono text-xs text-muted transition-colors hover:text-ink"
                    >
                      <span>GitHub</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  </div>
                </div>
              </MotionListItem>
            ))}
          </MotionList>
        </div>
      </section>

      {/* Experience Ledger + Final CTA */}
      <section className="bg-surface">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <div className="grid gap-12 lg:grid-cols-12">
            <ScrollReveal className="space-y-4 lg:col-span-4">
              <h2 className="text-3xl font-semibold tracking-tight text-ink">
                Engineering timeline
              </h2>
              <p className="text-sm leading-relaxed text-muted">
                From mobile internship and independent product delivery to
                maintaining 60+ multi-brand app distributions at SIESTA.
              </p>
              <div className="pt-2">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-accent transition-colors hover:text-accent-ink"
                >
                  <span>Read full background &amp; credentials</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </ScrollReveal>

            <MotionList className="divide-y divide-hairline border border-hairline bg-canvas lg:col-span-8">
              {experiences.map((exp) => (
                <MotionListItem key={exp.id}>
                  <div className="grid gap-2 p-5 sm:grid-cols-12 sm:items-baseline">
                    <div className="font-mono text-xs tabular-data text-muted sm:col-span-4">
                      {exp.period}
                    </div>
                    <div className="space-y-1 sm:col-span-8">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="text-base font-semibold text-ink">
                          {exp.role}
                        </h3>
                        <span className="text-xs font-medium text-accent">
                          {exp.company}
                        </span>
                      </div>
                      <p className="text-sm leading-relaxed text-muted">
                        {exp.summary}
                      </p>
                    </div>
                  </div>
                </MotionListItem>
              ))}
            </MotionList>
          </div>

          <ScrollReveal className="mt-16 flex flex-col items-start justify-between gap-6 border border-hairline bg-canvas p-8 sm:flex-row sm:items-center">
            <div className="space-y-2">
              <h2 className="text-2xl font-semibold tracking-tight text-ink">
                Hiring for Mobile, Flutter, or Developer Tooling?
              </h2>
              <p className="max-w-xl text-sm text-muted">
                {profile.availability.summary}
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="inline-flex h-10 items-center gap-2 bg-accent px-5 text-sm font-medium text-white transition-all duration-150 hover:bg-accent-ink active:scale-[0.98]"
              >
                <span>Get in Touch</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="/Moh_Dwi_Afandi_CV_ATS.pdf"
                download="Moh_Dwi_Afandi_CV_ATS.pdf"
                className="inline-flex h-10 items-center gap-2 border border-hairline bg-surface px-4 text-sm font-medium text-ink transition-all duration-150 hover:border-ink active:scale-[0.98]"
              >
                <span>Download CV (PDF)</span>
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
