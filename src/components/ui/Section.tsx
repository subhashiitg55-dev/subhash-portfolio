import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Reveal } from "./Reveal";

interface SectionProps {
  id: string;
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  children: ReactNode;
  className?: string;
}

/** Page section with a consistent heading block and an anchor id for navigation. */
export function Section({ id, eyebrow, title, description, children, className }: SectionProps) {
  const headingId = `${id}-heading`;
  return (
    <section id={id} aria-labelledby={headingId} className={cn("relative border-t border-line py-20 sm:py-28", className)}>
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="max-w-2xl">
          <p className="font-mono text-xs text-accent uppercase">/ {eyebrow}</p>
          <h2 id={headingId} className="mt-4 text-3xl font-semibold text-balance text-ink sm:text-4xl md:text-[2.55rem]">
            {title}
          </h2>
          {description ? <p className="mt-5 text-base leading-relaxed text-pretty text-muted sm:text-lg">{description}</p> : null}
        </Reveal>
        <div className="mt-16">{children}</div>
      </div>
    </section>
  );
}
