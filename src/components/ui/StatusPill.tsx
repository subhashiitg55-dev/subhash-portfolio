import type { CapabilityStatus } from "@/content/projects";
import { cn } from "@/lib/cn";

const styles: Record<CapabilityStatus, { label: string; dot: string; text: string }> = {
  live: { label: "Live", dot: "bg-signal", text: "text-signal" },
  "in-migration": { label: "In migration", dot: "bg-caution", text: "text-caution" },
};

/** Coloured status indicator so live and in-progress capabilities are never confused. */
export function StatusPill({ status, className }: { status: CapabilityStatus; className?: string }) {
  const s = styles[status];
  return (
    <span className={cn("inline-flex items-center gap-1.5 font-mono text-[11px] tracking-wide uppercase", s.text, className)}>
      <span className={cn("size-1.5 rounded-full", s.dot)} aria-hidden="true" />
      {s.label}
    </span>
  );
}
