"use client";

import { Printer } from "lucide-react";

export function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex h-10 items-center gap-2 border border-hairline bg-surface px-4 text-xs font-medium text-ink transition-colors hover:border-ink cursor-pointer"
    >
      <Printer className="h-3.5 w-3.5" strokeWidth={1.7} />
      <span>Print Web CV</span>
    </button>
  );
}
