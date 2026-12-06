import { Award } from "lucide-react";
import { achievements } from "@/content/experience";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";

const focusAreas = [
  "AI systems",
  "Agentic architectures",
  "Full-stack engineering",
  "Developer infrastructure",
  "Enterprise software",
  "Scalable system design",
];

/** Short professional introduction, focus areas and recognition. */
export function About() {
  return (
    <Section id="about" eyebrow="About" title="An engineer who builds the system around the model">
      <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr]">
        <Reveal className="space-y-5 text-base leading-relaxed text-pretty text-muted sm:text-lg">
          <p>
            I am a Software Engineer in Bajaj Finserv&apos;s product engineering unit, working across full-stack systems and
            applied AI. I joined from the AI Engineer cohort and now build enterprise workflow automation products with
            strong execution, quality and governance.
          </p>
          <p>
            Most of my work sits where models meet production: LangGraph agents with routing and scoring gates, FastAPI
            services with tenant isolation and RBAC, Celery pipelines for long-running jobs, and engineering harnesses that
            make AI-generated code reliable enough for enterprise delivery.
          </p>
          <p>
            I studied at IIT Guwahati and I care deeply about the foundations that keep systems dependable at scale:
            observability, evidence-based release quality, security hardening, and team-wide adoption.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="space-y-8">
          <div>
            <h3 className="font-mono text-[11px] tracking-[0.18em] text-subtle uppercase">Focus areas</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {focusAreas.map((f) => (
                <li key={f} className="rounded-full border border-line-strong px-3 py-1.5 text-sm text-ink">
                  {f}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-mono text-[11px] tracking-[0.18em] text-subtle uppercase">Recognition</h3>
            <ul className="mt-4 space-y-3">
              {achievements.map((a) => (
                <li key={a} className="flex gap-3 text-sm leading-relaxed text-muted">
                  <Award className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
                  {a}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
