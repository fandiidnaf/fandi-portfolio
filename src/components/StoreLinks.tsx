import { ArrowUpRight } from "lucide-react";

interface StoreLinksProps {
  playStore?: string;
  appStore?: string;
  website?: string;
  compact?: boolean;
}

export function StoreLinks({
  playStore,
  appStore,
  website,
  compact = false,
}: StoreLinksProps) {
  if (!playStore && !appStore && !website) return null;

  const baseClass = compact
    ? "inline-flex items-center gap-1 border border-hairline bg-canvas px-2.5 py-1 font-mono text-xs text-ink transition-colors hover:border-accent hover:text-accent"
    : "inline-flex items-center gap-1.5 border border-hairline bg-surface px-3 py-1.5 text-xs font-medium text-ink transition-colors hover:border-accent hover:text-accent";

  return (
    <div className="flex flex-wrap gap-2">
      {playStore && (
        <a
          href={playStore}
          target="_blank"
          rel="noopener noreferrer"
          className={baseClass}
        >
          <span>Google Play</span>
          <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
        </a>
      )}
      {appStore && (
        <a
          href={appStore}
          target="_blank"
          rel="noopener noreferrer"
          className={baseClass}
        >
          <span>App Store</span>
          <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
        </a>
      )}
      {website && (
        <a
          href={website}
          target="_blank"
          rel="noopener noreferrer"
          className={baseClass}
        >
          <span>Website</span>
          <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
        </a>
      )}
    </div>
  );
}
