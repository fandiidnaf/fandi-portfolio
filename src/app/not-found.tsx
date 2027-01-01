import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <section className="blueprint-grid flex min-h-[60vh] items-center border-b border-hairline bg-canvas">
      <div className="mx-auto max-w-6xl px-6 py-20">
        <div className="max-w-xl space-y-6 border border-hairline bg-surface p-8 md:p-10">
          <p className="font-mono text-xs text-accent tabular-data">HTTP 404</p>
          <div className="space-y-2">
            <h1 className="text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              Page not found
            </h1>
            <p className="text-sm leading-relaxed text-muted sm:text-base">
              The route you requested does not exist or may have moved. Head
              back to the home page or browse shipped projects and open-source
              tools.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 pt-1">
            <Link
              href="/"
              className="inline-flex h-11 items-center gap-2 bg-accent px-5 text-sm font-medium text-white transition-colors hover:bg-accent-ink"
            >
              <ArrowLeft className="h-4 w-4" strokeWidth={1.7} />
              <span>Back to Home</span>
            </Link>
            <Link
              href="/work"
              className="inline-flex h-11 items-center gap-2 border border-hairline bg-canvas px-5 text-sm font-medium text-ink transition-colors hover:border-ink"
            >
              <span>Browse Work</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.7} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
