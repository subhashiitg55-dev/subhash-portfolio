import { RotateCcw } from "lucide-react";
import type { TitledDetail } from "@/content/projects";

interface WorkflowStepsProps {
  steps: TitledDetail[];
  loopNote?: string;
}

/** Numbered end-to-end workflow. Reads as a list for assistive tech, as a connected track visually. */
export function WorkflowSteps({ steps, loopNote }: WorkflowStepsProps) {
  return (
    <div>
      {/* Negative margins collapse cell borders into the outer frame, so a partial last row leaves no gaps. */}
      <div className="overflow-hidden rounded-2xl border border-line bg-surface">
        <ol className="-mr-px -mb-px grid sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <li key={step.title} className="group relative border-r border-b border-line p-5 transition-colors hover:bg-surface-2">
              <span className="font-mono text-[11px] text-accent">{String(i + 1).padStart(2, "0")}</span>
              <p className="mt-3 text-sm font-medium text-ink">{step.title}</p>
              <p className="mt-1 text-xs leading-relaxed text-muted">{step.detail}</p>
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-accent transition-transform duration-300 group-hover:scale-x-100"
              />
            </li>
          ))}
        </ol>
      </div>
      {loopNote ? (
        <p className="mt-4 flex items-center gap-2 font-mono text-xs text-muted">
          <RotateCcw className="size-3.5 text-accent" aria-hidden="true" />
          {loopNote}
        </p>
      ) : null}
    </div>
  );
}
