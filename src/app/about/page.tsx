import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Award, GraduationCap } from "lucide-react";
import { profile } from "@/data/profile";
import { credentials, education, experiences } from "@/data/experience";
import {
  HeroReveal,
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
    <div>
      <section className="blueprint-grid border-b border-hairline">
        <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
          <div className="grid items-start gap-12 lg:grid-cols-12">
            <HeroReveal className="space-y-6 lg:col-span-8">
              <h1 className="text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
                Building{" "}
                <span className="font-serif font-normal italic text-accent">
                  reliable mobile platforms
                </span>{" "}
                and the tools around them.
              </h1>
              <div className="max-w-[68ch] space-y-4 text-base leading-relaxed text-muted">
                {profile.bio.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
              <div className="flex flex-wrap gap-3 pt-2">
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
            </HeroReveal>

            <HeroReveal
              delay={0.12}
              className="border border-hairline bg-surface p-3 lg:col-span-4"
            >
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
            </HeroReveal>
          </div>
        </div>
      </section>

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
                className="bg-surface p-6 space-y-2"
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

      {/* Full Experience Timeline */}
      <section className="border-b border-hairline bg-canvas">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <ScrollReveal>
            <h2 className="mb-8 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
              Work experience
            </h2>
          </ScrollReveal>
          <MotionList className="space-y-6">
            {experiences.map((exp) => (
              <MotionListItem key={exp.id}>
                <article className="border border-hairline bg-surface p-6 md:p-8">
                  <div className="flex flex-col justify-between gap-2 border-b border-hairline pb-4 sm:flex-row sm:items-baseline">
                    <div>
                      <h3 className="text-xl font-semibold text-ink">
                        {exp.role}
                      </h3>
                      <p className="text-sm font-medium text-accent">
                        {exp.company} ·{" "}
                        <span className="text-muted">{exp.location}</span>
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      {exp.current && (
                        <span className="border border-live/30 bg-live-bg px-2 py-0.5 font-mono text-xs text-live">
                          Current
                        </span>
                      )}
                      <span className="font-mono text-xs tabular-data text-muted">
                        {exp.period}
                      </span>
                    </div>
                  </div>

                  <ul className="mt-5 list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted">
                    {exp.highlights.map((bullet, idx) => (
                      <li key={idx}>{bullet}</li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {exp.stack.map((tech) => (
                      <span
                        key={tech}
                        className="border border-hairline bg-canvas px-2.5 py-0.5 font-mono text-xs text-muted"
                      >
                        {tech}
                      </span>
                    ))}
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
            <div className="border border-hairline bg-canvas p-6 space-y-4">
              <div className="flex items-center gap-2 text-ink">
                <GraduationCap className="h-5 w-5 text-accent" strokeWidth={1.6} />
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

            <div className="border border-hairline bg-canvas p-6 space-y-4">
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
    </div>
  );
}
