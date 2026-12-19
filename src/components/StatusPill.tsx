import type { ProjectStatus } from "@/data/projects";

const STATUS_STYLES: Record<ProjectStatus, string> = {
  published: "border-live/30 bg-live-bg text-live",
  "in-development": "border-wip/30 bg-wip-bg text-wip",
  enterprise: "border-hairline bg-subtle text-muted",
};

export function StatusPill({
  status,
  label,
}: {
  status: ProjectStatus;
  label: string;
}) {
  return (
    <span
      className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap border px-2.5 py-0.5 font-mono text-xs ${STATUS_STYLES[status]}`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          status === "published"
            ? "bg-live"
            : status === "in-development"
              ? "bg-wip"
              : "bg-muted"
        }`}
        aria-hidden="true"
      />
      <span>{label}</span>
    </span>
  );
}
