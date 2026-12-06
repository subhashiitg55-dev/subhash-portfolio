import { Briefcase, GraduationCap, Users } from "lucide-react";
import { timeline, type TimelineEntry } from "@/content/experience";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";

const kindIcon: Record<TimelineEntry["kind"], typeof Briefcase> = {
  work: Briefcase,
  education: GraduationCap,
  leadership: Users,
};

/** Vertical timeline of roles, leadership and education, newest first. */
export function ExperienceTimeline() {
  return (
    <Section
      id="journey"
      eyebrow="Professional journey"
      title="From IIT Guwahati to enterprise AI platforms"
      description="Roles and dates exactly as on my resume."
    >
      <ol className="relative ml-3 border-l border-line">
        {timeline.map((entry, i) => {
          const Icon = kindIcon[entry.kind];
          return (
            <li key={`${entry.title}-${entry.period}`} className="relative pb-12 pl-10 last:pb-0">
              <span
                aria-hidden="true"
                className="absolute top-0 -left-[15px] grid size-[29px] place-items-center rounded-full border border-line-strong bg-canvas text-accent"
              >
                <Icon className="size-3.5" />
              </span>
              <Reveal delay={i * 0.04}>
                <p className="font-mono text-xs text-accent">{entry.period}</p>
                <h3 className="mt-2 text-lg font-semibold tracking-tight text-ink">{entry.title}</h3>
                <p className="mt-0.5 text-sm text-muted">
                  {entry.organization} · {entry.location}
                </p>
                {entry.points.length ? (
                  <ul className="mt-4 max-w-3xl space-y-2">
                    {entry.points.map((point) => (
                      <li key={point} className="flex gap-3 text-sm leading-relaxed text-muted">
                        <span className="mt-2 size-1 shrink-0 rounded-full bg-white/30" aria-hidden="true" />
                        {point}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </Reveal>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
