import type { ReactNode } from "react";
import type { Architecture } from "@/content/architecture";
import type { Project } from "@/content/projects";
import { ArchitectureDiagram } from "@/components/architecture/ArchitectureDiagram";
import { WorkflowSteps } from "@/components/projects/WorkflowSteps";
import { Reveal } from "@/components/ui/Reveal";
import { StatusPill } from "@/components/ui/StatusPill";
import { Tag } from "@/components/ui/Tag";

interface Block {
  id: string;
  title: string;
  content: ReactNode;
}

/** Bulleted list used by several case-study blocks. */
function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-[15px] leading-relaxed text-muted">
          <span className="mt-2.5 size-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
          {item}
        </li>
      ))}
    </ul>
  );
}

/** Grid of titled cards for challenges, decisions and implementation details. */
function DetailGrid({ items }: { items: { title: string; detail: string }[] }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-surface">
      <ul className="-mr-px -mb-px grid sm:grid-cols-2">
        {items.map((item) => (
          <li key={item.title} className="border-r border-b border-line p-5">
            <h4 className="text-sm font-semibold text-ink">{item.title}</h4>
            <p className="mt-2 text-sm leading-relaxed text-muted">{item.detail}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Turns case-study data into the ordered blocks; optional blocks are skipped when there is no evidence for them. */
function buildBlocks(project: Project, architecture?: Architecture): Block[] {
  const cs = project.caseStudy;
  const blocks: (Block | null)[] = [
    {
      id: "overview",
      title: "Overview",
      content: (
        <div className="space-y-4 text-[15px] leading-relaxed text-muted">
          {cs.overview.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      ),
    },
    {
      id: "problem",
      title: "Problem",
      content: (
        <div className="space-y-4 text-[15px] leading-relaxed text-muted">
          {cs.problem.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      ),
    },
    { id: "challenges", title: "Engineering challenges", content: <DetailGrid items={cs.challenges} /> },
    {
      id: "architecture",
      title: "Architecture",
      content: (
        <div className="space-y-6">
          {architecture ? (
            <>
              <ArchitectureDiagram architecture={architecture} stacked />
              <p className="font-mono text-[11px] text-subtle">Source: {architecture.source}</p>
            </>
          ) : null}
          <Bullets items={cs.architectureNotes} />
        </div>
      ),
    },
    { id: "decisions", title: "Technology decisions", content: <DetailGrid items={cs.decisions} /> },
    cs.workflow
      ? { id: "workflow", title: "System workflow", content: <WorkflowSteps steps={cs.workflow.steps} loopNote={cs.workflow.loopNote} /> }
      : null,
    { id: "implementation", title: "Key implementation details", content: <DetailGrid items={cs.implementation} /> },
    { id: "security", title: "Security & scalability", content: <Bullets items={cs.security} /> },
    { id: "contributions", title: "My contributions", content: <Bullets items={cs.contributions} /> },
    {
      id: "outcomes",
      title: "Outcomes",
      content: (
        <div className="space-y-5">
          {cs.outcomes.length ? (
            <ul className="grid gap-4 sm:grid-cols-2">
              {cs.outcomes.map((m) => (
                <li key={m.label} className="rounded-2xl border border-line bg-surface p-5">
                  <p className="font-mono text-3xl font-medium text-ink">{m.value}</p>
                  <p className="mt-2 text-sm text-muted">{m.label}</p>
                </li>
              ))}
            </ul>
          ) : null}
          {cs.outcomeNote ? <p className="text-sm text-subtle">{cs.outcomeNote}</p> : null}
          {!cs.outcomes.length && !cs.outcomeNote ? (
            <p className="text-sm text-subtle">A learning project; no production metrics to report.</p>
          ) : null}
        </div>
      ),
    },
  ];
  return blocks.filter((b): b is Block => b !== null);
}

/**
 * Full case study: header, sticky table of contents and numbered sections.
 * @param project - Project content.
 * @param architecture - Optional interactive diagram for the architecture block.
 */
export function CaseStudy({ project, architecture }: { project: Project; architecture?: Architecture }) {
  const blocks = buildBlocks(project, architecture);
  const capabilities = project.caseStudy.capabilities;

  return (
    <>
      <header className="mt-10 max-w-3xl">
        <p className="font-mono text-xs tracking-[0.2em] text-accent uppercase">{project.category}</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-balance text-ink sm:text-5xl">{project.title}</h1>
        <p className="mt-3 text-lg text-accent">{project.tagline}</p>
        <p className="mt-6 text-lg leading-relaxed text-pretty text-muted">{project.summary}</p>
      </header>

      <dl className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3">
        <div className="bg-surface p-5">
          <dt className="font-mono text-[10px] tracking-[0.18em] text-subtle uppercase">Role</dt>
          <dd className="mt-2 text-sm text-ink">{project.role}</dd>
        </div>
        <div className="bg-surface p-5">
          <dt className="font-mono text-[10px] tracking-[0.18em] text-subtle uppercase">Context</dt>
          <dd className="mt-2 text-sm text-ink">{project.context}</dd>
        </div>
        <div className="bg-surface p-5">
          <dt className="font-mono text-[10px] tracking-[0.18em] text-subtle uppercase">Stack</dt>
          <dd className="mt-2">
            <ul className="flex flex-wrap gap-1.5">
              {project.tech.map((t) => (
                <li key={t}>
                  <Tag>{t}</Tag>
                </li>
              ))}
            </ul>
          </dd>
        </div>
      </dl>

      {capabilities?.length ? (
        <section aria-label="Capability status" className="mt-4 rounded-2xl border border-line bg-surface/60 p-5">
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {capabilities.map((c) => (
              <li key={c.label} className="flex items-start justify-between gap-3 text-sm text-ink/90">
                {c.label}
                <StatusPill status={c.status} className="shrink-0 pt-0.5" />
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <div className="mt-20 grid gap-12 lg:grid-cols-[200px_1fr]">
        <nav aria-label="Case study sections" className="hidden lg:block">
          <ol className="sticky top-28 space-y-2.5 border-l border-line pl-4">
            {blocks.map((b, i) => (
              <li key={b.id}>
                <a href={`#${b.id}`} className="flex gap-2 text-sm text-muted transition-colors hover:text-ink">
                  <span className="font-mono text-[11px] text-subtle">{String(i + 1).padStart(2, "0")}</span>
                  {b.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="min-w-0 space-y-20">
          {blocks.map((b, i) => (
            <section key={b.id} id={b.id} aria-labelledby={`${b.id}-title`}>
              <Reveal>
                <h2 id={`${b.id}-title`} className="flex items-baseline gap-3 text-2xl font-semibold tracking-tight text-ink">
                  <span className="font-mono text-sm text-accent">{String(i + 1).padStart(2, "0")}</span>
                  {b.title}
                </h2>
                <div className="mt-6">{b.content}</div>
              </Reveal>
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
