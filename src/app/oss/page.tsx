import type { Metadata } from "next";
import Image from "next/image";
import { OssCatalog } from "@/components/OssCatalog";
import { PageStage } from "@/components/PageStage";

export const metadata: Metadata = {
  title: "Open Source & Tooling",
  description:
    "JetBrains Marketplace plugins, multi-repo Gradle managers, Fastlane automation guides, Chrome MV3 extensions, and Flutter packages.",
};

export default function OssPage() {
  return (
    <PageStage
      segments={[
        { text: "Open source & " },
        { text: "developer tooling", accent: true },
        { text: "." },
      ]}
      headlineClassName="text-4xl leading-[1.08] font-semibold tracking-tight text-ink sm:text-5xl"
      headerBelowHeadline={
        <p className="max-w-[65ch] text-base leading-relaxed text-muted">
          IDE plugins for Android Studio and IntelliJ IDEA, mobile release
          automation handbooks, Chrome extensions, and Flutter utilities.
        </p>
      }
      headerAside={
        <div className="grid grid-cols-2 gap-3">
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
      }
    >
      <section className="bg-canvas">
        <div className="mx-auto max-w-6xl px-6 py-14">
          <OssCatalog />
        </div>
      </section>
    </PageStage>
  );
}
