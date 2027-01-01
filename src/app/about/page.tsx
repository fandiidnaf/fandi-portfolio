import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Award, GraduationCap } from "lucide-react";
import { profile } from "@/data/profile";
import { credentials, education, experiences } from "@/data/experience";
import { PageStage } from "@/components/PageStage";
import {
  MotionList,
  MotionListItem,
  ScrollReveal,
} from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "About",
  description:
    "Background, work timeline, engineering principles, education, and continuous learning credentials of Moh. Dwi Afandi.",
};

export default function AboutPage() {
  return (
    <PageStage
      segments={[
        { text: "Building " },
        { text: "reliable mobile platforms", accent: true },
        { text: " and the tools around them." },
      ]}
      headlineClassName="text-4xl leading-[1.08] font-semibold tracking-tight text-ink sm:text-5xl"
      headerBelowHeadline={
        <div className="space-y-5">
          <div className="max-w-[68ch] space-y-4 text-base leading-relaxed text-muted">
            {profile.bio.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>
          <div className="flex flex-wrap gap-3 pt-1">
            <Link
              href="/cv"
              className="inline-flex h-10 items-center gap-2 bg-accent px-5 text-sm font-medium text-white transition-all duration-150 hover:bg-accent-ink active:scale-[0.98]"
            >
              <span>View Web CV</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/work"
              className="inline-flex h-10 items-center gap-2 border border-hairline bg-surface px-5 text-sm font-medium text-ink transition-all duration-150 hover:border-ink active:scale-[0.98]"
            >
              <span>Inspect Case Studies</span>
            </Link>
          </div>
        </div>
      }
      headerAside={
        <div className="border border-hairline bg-surface p-3">
          <div className="relative aspect-[4/5] w-full overflow-hidden border border-hairline bg-subtle">
            <Image
              src={profile.portrait}
              alt={profile.name}
              fill
              className="object-cover object-top"
              sizes="(max-width: 1024px) 100vw, 360px"
            />
          </div>
          <div className="mt-3 space-y-1 px-1 text-xs text-muted">
            <div className="font-medium text-ink">{profile.name}</div>
            <div className="font-mono">{profile.location}</div>
            <div className="font-mono">{profile.timezone}</div>
          </div>
        </div>
      }
    >
      {/* Engineering Principles */}
      <section className="border-b border-hairline bg-surface">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <ScrollReveal>
            <h2 className="mb-8 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
              How I approach engineering
            </h2>
          </ScrollReveal>
          <MotionList className="grid gap-px border border-hairline bg-hairline md:grid-cols-2">
            {profile.principles.map((principle) => (
              <MotionListItem
                key={principle.title}
                className="space-y-2 bg-surface p-6"
              >
                <h3 className="text-base font-semibold text-ink">
                  {principle.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted">
                  {principle.detail}
                </p>
              </MotionListItem>
            ))}
          </MotionList>
        </div>
      </section>

      {/* Concise Experience Timeline (full bullets live in /cv) */}
      <section className="border-b border-hairline bg-canvas">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <ScrollReveal className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
              Work experience
            </h2>
            <Link
              href="/cv"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-accent transition-colors hover:text-accent-ink"
            >
              <span>Full role bullets in CV</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </ScrollReveal>
          <MotionList className="divide-y divide-hairline border border-hairline bg-surface">
            {experiences.map((exp) => (
              <MotionListItem key={exp.id}>
                <article className="grid gap-3 p-6 md:grid-cols-12 md:items-baseline md:gap-6">
                  <div className="flex flex-wrap items-center gap-2 md:col-span-3 md:flex-col md:items-start md:gap-1.5">
                    <span className="font-mono text-xs tabular-data text-muted">
                      {exp.period}
                    </span>
                    {exp.current && (
                      <span className="border border-live/30 bg-live-bg px-2 py-0.5 font-mono text-xs text-live">
                        Current
                      </span>
                    )}
                  </div>

                  <div className="space-y-2 md:col-span-9">
                    <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between">
                      <h3 className="text-lg font-semibold text-ink">
                        {exp.role}
                      </h3>
                      <span className="text-xs font-medium text-accent">
                        {exp.company} ·{" "}
                        <span className="text-muted">{exp.location}</span>
                      </span>
                    </div>

                    <p className="max-w-[58ch] text-sm leading-relaxed text-muted">
                      {exp.summary}
                    </p>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {exp.stack.map((tech) => (
                        <span
                          key={tech}
                          className="border border-hairline bg-canvas px-2.5 py-0.5 font-mono text-xs text-muted"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              </MotionListItem>
            ))}
          </MotionList>
        </div>
      </section>

      {/* Education & Continuous Learning */}
      <section className="bg-surface">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <ScrollReveal className="grid gap-8 md:grid-cols-2">
            <div className="space-y-4 border border-hairline bg-canvas p-6">
              <div className="flex items-center gap-2 text-ink">
                <GraduationCap
                  className="h-5 w-5 text-accent"
                  strokeWidth={1.6}
                />
                <h2 className="text-xl font-semibold">Education</h2>
              </div>
              <div className="space-y-1">
                <h3 className="text-base font-semibold text-ink">
                  {education.degree}
                </h3>
                <p className="text-sm text-accent">{education.institution}</p>
                <p className="font-mono text-xs text-muted">
                  {education.location} · {education.period}
                </p>
              </div>
            </div>

            <div className="space-y-4 border border-hairline bg-canvas p-6">
              <div className="flex items-center gap-2 text-ink">
                <Award className="h-5 w-5 text-accent" strokeWidth={1.6} />
                <h2 className="text-xl font-semibold">
                  Professional Development
                </h2>
              </div>
              {credentials.map((cred) => (
                <div key={cred.verificationId} className="space-y-2">
                  <h3 className="text-base font-semibold text-ink">
                    {cred.title}
                  </h3>
                  <p className="text-sm text-muted">
                    {cred.issuer} · Instructor: {cred.instructor} ({cred.hours})
                  </p>
                  <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                    <span className="font-mono text-xs text-muted">
                      Completed {cred.completed}
                    </span>
                    <a
                      href={cred.verificationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-xs text-accent underline decoration-hairline underline-offset-4 hover:decoration-accent"
                    >
                      <span>Verify Certificate</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>
    </PageStage>
  );
}
