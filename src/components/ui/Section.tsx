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
    <section id={id} aria-labelledby={headingId} className={cn("relative py-24 sm:py-32", className)}>
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="max-w-2xl">
          <p className="font-mono text-xs tracking-[0.2em] text-accent uppercase">{eyebrow}</p>
          <h2 id={headingId} className="mt-4 text-3xl font-semibold tracking-tight text-balance text-ink sm:text-4xl">
            {title}
          </h2>
          {description ? <p className="mt-4 text-base leading-relaxed text-pretty text-muted sm:text-lg">{description}</p> : null}
        </Reveal>
        <div className="mt-14">{children}</div>
      </div>
    </section>
  );
}
