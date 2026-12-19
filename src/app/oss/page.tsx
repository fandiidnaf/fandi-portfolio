import type { Metadata } from "next";
import Image from "next/image";
import { OssCatalog } from "@/components/OssCatalog";

export const metadata: Metadata = {
  title: "Open Source & Tooling",
  description:
    "JetBrains Marketplace plugins, multi-repo Gradle managers, Fastlane automation guides, Chrome MV3 extensions, and Flutter packages.",
};

export default function OssPage() {
  return (
    <div className="motion-enter">
      <section className="blueprint-grid border-b border-hairline">
        <div className="mx-auto max-w-6xl px-6 py-14 md:py-18">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-7">
              <h1 className="text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
                Open source &amp;{" "}
                <span className="font-serif font-normal italic text-accent">
                  developer tooling
                </span>
                .
              </h1>
              <p className="max-w-[65ch] text-base leading-relaxed text-muted">
                IDE plugins for Android Studio and IntelliJ IDEA, mobile release
                automation handbooks, Chrome extensions, and Flutter utilities.
                Public web tools previously hosted on GitHub Pages are routed
                directly under{" "}
                <span className="font-mono text-ink">fandiidnaf.dev</span>.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 lg:col-span-5">
              <div className="relative aspect-[4/3] overflow-hidden border border-hairline bg-surface">
                <Image
                  src="/oss/arb-studio-table.png"
                  alt="ARB Studio IntelliJ visual table editor"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 50vw, 240px"
                />
              </div>
              <div className="relative aspect-[4/3] overflow-hidden border border-hairline bg-surface">
                <Image
                  src="/oss/browser-floating-tab-pip.png"
                  alt="Browser Floating Tab Picture-in-Picture overlay"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 50vw, 240px"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-canvas">
        <div className="mx-auto max-w-6xl px-6 py-14">
          <OssCatalog />
        </div>
      </section>
    </div>
  );
}
