import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, ShieldCheck } from "lucide-react";
import { PageStage } from "@/components/PageStage";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  title: "Smart Sketch — Privacy Policy",
  description:
    "Privacy Policy for Smart Sketch: on-device Google ML Kit Digital Ink processing, local Drift SQLite notebooks, photo export permissions, and Unity Ads disclosures.",
  alternates: {
    canonical: "https://fandiidnaf.dev/oss/smart_sketch/",
  },
};

export default function SmartSketchPrivacyPolicyPage() {
  return (
    <PageStage
      headerWidthClass="max-w-4xl"
      segments={[
        { text: "Smart Sketch — " },
        { text: "Privacy Policy", accent: true },
      ]}
      headlineClassName="text-3xl leading-[1.1] font-semibold tracking-tight text-ink sm:text-5xl"
      headerTop={
        <div className="flex flex-wrap items-center gap-4">
          <Link
            href="/work/smart-sketch"
            className="inline-flex items-center gap-2 text-xs font-medium text-muted transition-colors hover:text-accent"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Smart Sketch Case Study</span>
          </Link>
          <span className="inline-flex items-center gap-1.5 border border-hairline bg-surface px-2.5 py-0.5 font-mono text-[11px] text-muted">
            <ShieldCheck className="h-3.5 w-3.5 text-accent" />
            <span>Last Updated: December 19, 2026</span>
          </span>
        </div>
      }
      headerBelowHeadline={
        <p className="max-w-[65ch] text-base leading-relaxed text-muted">
          Smart Sketch is built with a local-first architecture. Your drawings,
          multi-page notebooks, and math expressions stay on your device without
          requiring an account or cloud upload.
        </p>
      }
    >
      <section className="bg-canvas py-12">
        <div className="mx-auto max-w-4xl px-6">
          <article className="space-y-8 border border-hairline bg-surface p-8 md:p-10">
            <p className="text-sm leading-relaxed text-muted">
              This Privacy Policy explains how <strong>Smart Sketch</strong>{" "}
              (&ldquo;the app&rdquo;, &ldquo;we&rdquo;, &ldquo;our&rdquo;, or
              &ldquo;us&rdquo;), developed by {profile.name} (package ID{" "}
              <code className="font-mono text-xs text-ink">
                dev.fandiwork.smart_sketch
              </code>
              ), handles user data, local storage, on-device AI recognition,
              device permissions, and third-party advertising services.
            </p>

            <section className="space-y-3 border-t border-hairline pt-6">
              <h2 className="text-lg font-semibold text-ink">
                1. Local Storage &amp; On-Device Processing
              </h2>
              <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted">
                <li>
                  <strong>Local Notebooks &amp; Drafts:</strong> Multi-page
                  canvases, ink strokes, paper ruling selections, preview
                  thumbnails, and app settings (such as theme, language, and
                  notification toggle) are stored exclusively on your device
                  using a local SQLite database (Drift) and{" "}
                  <code className="font-mono text-xs text-ink">
                    SharedPreferences
                  </code>
                  . We do not operate a backend server that collects or syncs
                  your drawings.
                </li>
                <li>
                  <strong>On-Device Handwriting AI:</strong> Handwritten math
                  recognition uses Google ML Kit Digital Ink Recognition. On
                  first setup, Google ML Kit may fetch the compact offline
                  language model (~20 MB) once over HTTPS. Once cached, all
                  stroke recognition and symbolic/numerical evaluation run 100%
                  locally on your device without transmitting strokes to our
                  servers.
                </li>
              </ul>
            </section>

            <section className="space-y-3 border-t border-hairline pt-6">
              <h2 className="text-lg font-semibold text-ink">
                2. Third-Party Advertising (Unity Ads)
              </h2>
              <p className="text-sm leading-relaxed text-muted">
                Smart Sketch displays non-intrusive banner and interstitial
                advertisements provided by <strong>Unity Ads</strong> (Unity
                Technologies) to support ongoing development.
              </p>
              <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted">
                <li>
                  Unity Ads may automatically collect standard advertising
                  telemetry—including your device&apos;s Advertising ID (AAID on
                  Android or IDFA on iOS), IP address (for regional ad delivery
                  and fraud prevention), device model, OS version, and ad
                  impression/click metrics—in accordance with applicable privacy
                  regulations.
                </li>
                <li>
                  For details on how Unity Technologies processes advertising
                  data and opt-out controls, please review the{" "}
                  <a
                    href="https://unity.com/legal/game-player-and-app-user-privacy-policy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-accent hover:underline"
                  >
                    <span>Unity Game Player &amp; App User Privacy Policy</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                  .
                </li>
              </ul>
            </section>

            <section className="space-y-3 border-t border-hairline pt-6">
              <h2 className="text-lg font-semibold text-ink">
                3. Device Permissions
              </h2>
              <p className="text-sm leading-relaxed text-muted">
                Smart Sketch requests only the minimum system permissions needed
                for the features you choose to use:
              </p>
              <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted">
                <li>
                  <strong>Network Access (Android INTERNET):</strong> Used to
                  load Unity Ads and download the initial Google ML Kit Digital
                  Ink language model.
                </li>
                <li>
                  <strong>
                    Photo Library / Legacy Storage Export (iOS Photo Library Add
                    Usage; Android WRITE/READ_EXTERNAL_STORAGE on Android 10 and
                    below):
                  </strong>{" "}
                  Requested only when you explicitly tap Export to save a canvas
                  page as a PNG image to your device photo gallery. Android 11+
                  saves exported images via scoped MediaStore without broad
                  storage access.
                </li>
                <li>
                  <strong>
                    Local Notifications &amp; Boot Receiver (POST_NOTIFICATIONS,
                    RECEIVE_BOOT_COMPLETED):
                  </strong>{" "}
                  Optional permission used solely if you opt in to local study
                  or sketching reminders scheduled on your device.
                </li>
              </ul>
            </section>

            <section className="space-y-3 border-t border-hairline pt-6">
              <h2 className="text-lg font-semibold text-ink">
                4. Data Retention &amp; Deletion
              </h2>
              <p className="text-sm leading-relaxed text-muted">
                Because Smart Sketch does not use cloud accounts or store user
                drawings on external servers, you stay in full control of your
                data. You can delete individual notebooks inside the app at any
                time, or remove all locally saved projects, preferences, and
                cached recognition models by clearing the app&apos;s storage in
                system settings or uninstalling Smart Sketch.
              </p>
            </section>

            <section className="space-y-3 border-t border-hairline pt-6">
              <h2 className="text-lg font-semibold text-ink">
                5. Children&apos;s Privacy
              </h2>
              <p className="text-sm leading-relaxed text-muted">
                Smart Sketch is a general-audience productivity and math utility
                and is not primarily directed toward children under the age of
                13 (or the minimum digital consent age in your jurisdiction). We
                do not knowingly collect personally identifiable information
                from children. If you believe a child has provided personal
                information, please contact us so we can address it promptly.
              </p>
            </section>

            <section className="space-y-3 border-t border-hairline pt-6">
              <h2 className="text-lg font-semibold text-ink">
                6. Policy Updates &amp; Contact
              </h2>
              <p className="text-sm leading-relaxed text-muted">
                We may update this Privacy Policy as features or regulatory
                requirements evolve. Changes take effect immediately upon
                publication on this page. If you have questions or privacy
                inquiries regarding Smart Sketch, contact the developer at{" "}
                <a
                  href={`mailto:${profile.email}`}
                  className="font-medium text-accent hover:underline"
                >
                  {profile.email}
                </a>
                .
              </p>
            </section>
          </article>
        </div>
      </section>
    </PageStage>
  );
}
