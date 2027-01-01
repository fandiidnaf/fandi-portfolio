import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, FileDown } from "lucide-react";
import { profile } from "@/data/profile";
import { credentials, education, experiences } from "@/data/experience";
import { cvDocuments, cvSummary, skillGroups } from "@/data/cv";
import { ossProjects } from "@/data/oss";
import { getProjectBySlug } from "@/data/projects";
import { PrintButton } from "@/components/PrintButton";
import { PageStage } from "@/components/PageStage";

export const metadata: Metadata = {
  title: "Curriculum Vitae",
  description:
    "Interactive web resume and downloadable PDF versions for Moh. Dwi Afandi — Mobile & Flutter Engineer.",
};

export default function CvPage() {
  const highlightedOss = ossProjects.slice(0, 6);
  const smartSketch = getProjectBySlug("smart-sketch");

  return (
    <PageStage
      headerClassName="no-print"
      headerWidthClass="max-w-4xl"
      segments={[{ text: "Curriculum " }, { text: "Vitae", accent: true }]}
      headlineClassName="text-3xl leading-[1.1] font-semibold tracking-tight text-ink sm:text-4xl"
      headerBelowHeadline={
        <div className="space-y-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <p className="max-w-xl text-sm leading-relaxed text-muted">
              Mobile &amp; Flutter Engineer focused on multi-brand production
              apps, Flutter Web ERPs, and developer tooling. Download the
              concise one-page resume or the extended two-page CV, or read the
              full interactive version below.
            </p>
            <PrintButton />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {cvDocuments.map((doc) => (
              <div
                key={doc.id}
                className="flex flex-col justify-between gap-4 border border-hairline bg-surface p-5"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="text-base font-semibold text-ink">
                      {doc.title}
                    </h2>
                    <span
                      className={`border px-2 py-0.5 font-mono text-[11px] uppercase tracking-wider ${
                        doc.featured
                          ? "border-accent/25 bg-accent/5 text-accent"
                          : "border-hairline bg-canvas text-muted"
                      }`}
                    >
                      {doc.badge}
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed text-muted">
                    {doc.subtitle}
                  </p>
                </div>
                <div className="flex items-center justify-between border-t border-hairline pt-3">
                  <span className="font-mono text-xs text-muted">
                    {doc.pages}
                  </span>
                  <a
                    href={doc.href}
                    download={doc.filename}
                    className="inline-flex items-center gap-1.5 bg-accent px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-accent-ink"
                  >
                    <FileDown className="h-3.5 w-3.5" />
                    <span>Download PDF</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      }
    >
      {/* Printable Web Resume Sheet */}
      <section className="bg-canvas py-12">
        <div className="mx-auto max-w-4xl px-6">
          <article className="border border-hairline bg-surface p-8 md:p-12">
            <header className="border-b-2 border-accent pb-6">
              <h2 className="text-3xl font-bold tracking-tight text-ink">
                {profile.name}
              </h2>
              <p className="mt-1 text-sm font-medium text-accent">
                {profile.role} · {profile.subtitle}
              </p>
              <div className="mt-4 flex flex-wrap gap-x-5 gap-y-1 font-mono text-xs text-muted">
                <a
                  href={`mailto:${profile.email}`}
                  className="hover:text-accent"
                >
                  {profile.email}
                </a>
                <span>{profile.location}</span>
                <a href="https://fandiidnaf.dev" className="hover:text-accent">
                  fandiidnaf.dev
                </a>
                <a
                  href="https://github.com/fandiidnaf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-accent"
                >
                  github.com/fandiidnaf
                </a>
                <a
                  href="https://linkedin.com/in/moh-dwi-afandi"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-accent"
                >
                  linkedin.com/in/moh-dwi-afandi
                </a>
              </div>
            </header>

            <div className="mt-8 space-y-8">
              <section className="space-y-2">
                <h3 className="border-b border-hairline pb-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-accent">
                  Professional Summary
                </h3>
                <p className="max-w-[58ch] text-sm leading-relaxed text-muted print:max-w-none">
                  {cvSummary}
                </p>
              </section>

              <section className="space-y-5">
                <h3 className="border-b border-hairline pb-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-accent">
                  Work Experience
                </h3>
                {experiences.map((exp) => (
                  <div key={exp.id} className="space-y-2">
                    <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                      <h4 className="text-base font-semibold text-ink">
                        {exp.company}
                      </h4>
                      <span className="font-mono text-xs tabular-data text-muted">
                        {exp.period}
                      </span>
                    </div>
                    <div className="text-xs font-medium text-ink">
                      {exp.role}{" "}
                      <span className="font-normal text-muted">
                        · {exp.location}
                      </span>
                    </div>
                    <ul className="max-w-[58ch] list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-muted print:max-w-none">
                      {exp.highlights.map((bullet, idx) => (
                        <li key={idx}>{bullet}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </section>

              {smartSketch && (
                <section className="space-y-4">
                  <h3 className="border-b border-hairline pb-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-accent">
                    Published Independent Applications
                  </h3>
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <Link
                        href={`/work/${smartSketch.slug}`}
                        className="inline-flex items-center gap-1 text-sm font-semibold text-ink hover:text-accent"
                      >
                        <span>{smartSketch.title} v2</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                      <span className="font-mono text-xs text-muted">
                        Google Play Store
                      </span>
                    </div>
                    <p className="max-w-[58ch] text-sm leading-relaxed text-muted print:max-w-none">
                      {smartSketch.summary}
                    </p>
                    <p className="font-mono text-xs text-muted/90">
                      {smartSketch.stack.join(" · ")}
                    </p>
                  </div>
                </section>
              )}

              <section className="space-y-4">
                <h3 className="border-b border-hairline pb-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-accent">
                  Open Source &amp; Engineering Projects
                </h3>
                <div className="space-y-4">
                  {highlightedOss.map((item) => (
                    <div key={item.slug} className="space-y-1.5">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <a
                          href={item.primaryUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-sm font-semibold text-ink hover:text-accent"
                        >
                          <span>{item.name}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                        <span className="font-mono text-xs text-muted">
                          {item.categoryLabel}
                        </span>
                      </div>
                      <p className="max-w-[58ch] text-sm leading-relaxed text-muted print:max-w-none">
                        {item.summary}
                      </p>
                      {item.highlights.length > 0 && (
                        <ul className="max-w-[58ch] list-disc space-y-1 pl-5 text-xs leading-relaxed text-muted print:max-w-none">
                          {item.highlights.map((point, idx) => (
                            <li key={idx}>{point}</li>
                          ))}
                        </ul>
                      )}
                      <p className="font-mono text-xs text-muted/90">
                        {item.stack.join(" · ")}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              <section className="space-y-2">
                <h3 className="border-b border-hairline pb-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-accent">
                  Education
                </h3>
                <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                  <div>
                    <div className="text-sm font-semibold text-ink">
                      {education.degree} — {education.institution}
                    </div>
                    <div className="text-xs text-muted">
                      {education.location}
                    </div>
                  </div>
                  <span className="font-mono text-xs tabular-data text-muted">
                    {education.period}
                  </span>
                </div>
              </section>

              <section className="space-y-2">
                <h3 className="border-b border-hairline pb-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-accent">
                  Professional Development
                </h3>
                {credentials.map((cred) => (
                  <div
                    key={cred.verificationId}
                    className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline"
                  >
                    <div>
                      <a
                        href={cred.verificationUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-sm font-semibold text-ink hover:text-accent"
                      >
                        <span>
                          {cred.title} ({cred.hours})
                        </span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                      <div className="text-xs text-muted">
                        {cred.issuer} · Instructor: {cred.instructor}
                      </div>
                    </div>
                    <span className="font-mono text-xs tabular-data text-muted">
                      {cred.completed}
                    </span>
                  </div>
                ))}
              </section>

              <section className="space-y-3">
                <h3 className="border-b border-hairline pb-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-accent">
                  Technical Skills
                </h3>
                <div className="space-y-2 text-sm">
                  {skillGroups.map((group) => (
                    <div key={group.category}>
                      <span className="font-semibold text-ink">
                        {group.category}:{" "}
                      </span>
                      <span className="text-muted">
                        {group.items.join(", ")}
                      </span>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          </article>
        </div>
      </section>
    </PageStage>
  );
}
