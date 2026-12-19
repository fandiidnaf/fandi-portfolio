import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { WorkCatalog } from "@/components/WorkCatalog";
import {
  featuredPartnerBrands,
  partnerPlatformSummary,
} from "@/data/brands";

export const metadata: Metadata = {
  title: "Work & Case Studies",
  description:
    "Shipped Google Play Store and Apple App Store apps, multi-brand Flutter platforms, active e-POS v2 architecture, and enterprise systems.",
};

export default function WorkPage() {
  return (
    <div className="motion-enter">
      <section className="blueprint-grid border-b border-hairline">
        <div className="mx-auto max-w-6xl px-6 py-14 md:py-18">
          <div className="max-w-3xl space-y-4">
            <h1 className="text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
              Shipped apps &amp;{" "}
              <span className="font-serif font-normal italic text-accent">
                engineering case studies
              </span>
              .
            </h1>
            <p className="max-w-[65ch] text-base leading-relaxed text-muted">
              From consumer fintech and multi-brand boarding-school platforms on
              Google Play and Apple App Store to Clean Architecture enterprise
              systems and active POS migrations.
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-hairline bg-canvas">
        <div className="mx-auto max-w-6xl px-6 py-14">
          <WorkCatalog />
        </div>
      </section>

      {/* Partner Distribution Ledger */}
      <section className="bg-surface">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <div className="mb-8 flex flex-col justify-between gap-4 border-b border-hairline pb-6 md:flex-row md:items-end">
            <div className="space-y-2">
              <h2 className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                PesantrenQu v2 white-label distribution ledger
              </h2>
              <p className="max-w-[68ch] text-sm leading-relaxed text-muted">
                {partnerPlatformSummary.description} Selected public store
                distributions from the{" "}
                <span className="font-mono text-ink">
                  {partnerPlatformSummary.totalDistributions}
                </span>{" "}
                active partner configurations:
              </p>
            </div>
            <Link
              href="/work/pesantrenqu-v2"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-accent hover:text-accent-ink"
            >
              <span>Read PQu v2 Case Study</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="overflow-x-auto border border-hairline">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-hairline bg-canvas font-mono text-xs text-muted">
                  <th className="px-4 py-3 font-medium">Distribution Name</th>
                  <th className="px-4 py-3 font-medium">Android Package ID</th>
                  <th className="px-4 py-3 font-medium">Store Listings</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-hairline bg-surface">
                {featuredPartnerBrands.map((brand) => (
                  <tr
                    key={brand.id}
                    className="transition-colors hover:bg-canvas/50"
                  >
                    <td className="px-4 py-3 font-medium text-ink">
                      {brand.name}
                    </td>
                    <td className="px-4 py-3 font-mono text-xs text-muted">
                      {brand.playStoreId}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex flex-wrap gap-3 font-mono text-xs">
                        <a
                          href={`${partnerPlatformSummary.playStoreBaseUrl}${brand.playStoreId}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-accent hover:underline"
                        >
                          <span>Play Store</span>
                          <ArrowUpRight className="h-3 w-3" />
                        </a>
                        {brand.appStoreId && (
                          <a
                            href={`${partnerPlatformSummary.appStoreBaseUrl}${brand.appStoreId}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-accent hover:underline"
                          >
                            <span>App Store</span>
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
      </section>
    </div>
  );
}
