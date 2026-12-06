"use client";

import Link from "next/link";
import { useId, useState, type KeyboardEvent } from "react";
import { ArrowRight } from "lucide-react";
import { architectures } from "@/content/architecture";
import { ArchitectureDiagram } from "@/components/architecture/ArchitectureDiagram";
import { TiltSurface } from "@/components/ui/TiltSurface";
import { cn } from "@/lib/cn";

/**
 * Tabbed explorer that switches between documented system architectures.
 *
 * @returns Interactive architecture tabs and diagram panel.
 */
export function ArchitectureExplorer() {
  const [index, setIndex] = useState(0);
  const baseId = useId();
  const current = architectures[index];

  // WAI-ARIA tabs pattern: arrow keys move between tabs, Home/End jump to the ends.
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const last = architectures.length - 1;
    const map: Record<string, number> = {
      ArrowRight: index === last ? 0 : index + 1,
      ArrowLeft: index === 0 ? last : index - 1,
      Home: 0,
      End: last,
    };
    if (!(e.key in map)) return;
    e.preventDefault();
    setIndex(map[e.key]);
    document.getElementById(`${baseId}-tab-${map[e.key]}`)?.focus();
  };

  return (
    <div>
      <div
        role="tablist"
        aria-label="Systems"
        onKeyDown={onKeyDown}
        className="inline-flex max-w-full gap-1 overflow-x-auto rounded-full border border-line bg-surface p-1"
      >
        {architectures.map((a, i) => (
          <button
            key={a.id}
            id={`${baseId}-tab-${i}`}
            role="tab"
            type="button"
            aria-selected={i === index}
            aria-controls={`${baseId}-panel`}
            tabIndex={i === index ? 0 : -1}
            onClick={() => setIndex(i)}
            className={cn(
              "shrink-0 rounded-full px-4 py-2 text-sm whitespace-nowrap transition-colors",
              i === index ? "bg-white/[0.08] text-ink" : "text-muted hover:text-ink",
            )}
          >
            {a.title}
          </button>
        ))}
      </div>

      <div id={`${baseId}-panel`} role="tabpanel" aria-labelledby={`${baseId}-tab-${index}`} className="mt-8">
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <p className="max-w-2xl text-sm leading-relaxed text-muted">{current.summary}</p>
          <Link
            href={`/projects/${current.projectSlug}`}
            className="inline-flex shrink-0 items-center gap-1.5 text-sm text-accent transition-colors hover:text-ink"
          >
            Read the case study <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
        {/* Keyed so selection and measurements reset per system. */}
        <TiltSurface className="rounded-2xl">
          <ArchitectureDiagram key={current.id} architecture={current} />
        </TiltSurface>
        <p className="mt-4 font-mono text-[11px] text-subtle">Source: {current.source}</p>
      </div>
    </div>
  );
}
