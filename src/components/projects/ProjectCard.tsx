import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/content/projects";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { Tag } from "@/components/ui/Tag";
import { TiltSurface } from "@/components/ui/TiltSurface";
import { cn } from "@/lib/cn";

interface ProjectCardProps {
  project: Project;
  className?: string;
  /** Large cards show highlights and more technologies. */
  size?: "lg" | "md";
}

/**
 * Renders a clickable project summary card.
 *
 * @param props - Component props.
 * @param props.project - Project content to display.
 * @param props.className - Optional extra classes for layout composition.
 * @param props.size - Card density variant.
 * @returns A project card linking to the case-study route.
 */
export function ProjectCard({ project, className, size = "md" }: ProjectCardProps) {
  const large = size === "lg";
  const tech = large ? project.tech : project.tech.slice(0, 5);

  return (
    <TiltSurface className="h-full rounded-2xl">
      <SpotlightCard className={cn("flex h-full flex-col p-6 sm:p-8", className)}>
        <div className="flex items-center justify-between gap-4">
          <p className="font-mono text-[11px] tracking-wide text-subtle uppercase">{project.category}</p>
          <ArrowUpRight
            className="size-5 text-subtle transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
            aria-hidden="true"
          />
        </div>

        <h3 className={cn("mt-5 font-semibold tracking-tight text-ink", large ? "text-2xl sm:text-3xl" : "text-xl")}>
          <Link
            href={`/projects/${project.slug}`}
            className="after:absolute after:inset-0 after:z-10 after:rounded-2xl focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-accent"
          >
            {project.title}
          </Link>
        </h3>
        <p className="mt-1.5 text-sm text-accent">{project.tagline}</p>
        <p className={cn("mt-4 text-sm leading-relaxed text-pretty text-muted", !large && "line-clamp-3")}>{project.summary}</p>

        {large ? (
          <ul className="mt-6 space-y-2">
            {project.highlights.map((h) => (
              <li key={h} className="flex gap-3 text-sm text-ink/90">
                <span className="mt-2 size-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                {h}
              </li>
            ))}
          </ul>
        ) : null}

        <div className="mt-auto pt-7">
          <p className="mb-3 font-mono text-[11px] text-subtle">{project.context}</p>
          <ul className="flex flex-wrap gap-1.5" aria-label="Technologies">
            {tech.map((t) => (
              <li key={t}>
                <Tag>{t}</Tag>
              </li>
            ))}
          </ul>
        </div>
      </SpotlightCard>
    </TiltSurface>
  );
}
