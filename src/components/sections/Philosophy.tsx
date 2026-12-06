import { principles } from "@/content/philosophy";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";

/** Engineering principles, each paired with evidence from real work. */
export function Philosophy() {
  return (
    <Section
      id="philosophy"
      eyebrow="Principles"
      title="How I think about engineering"
      description="Six operating principles, each grounded in work I have delivered in real enterprise environments."
    >
      <ol className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-2 lg:grid-cols-3">
        {principles.map((p, i) => (
          <li key={p.title} className="group bg-canvas">
            <Reveal className="flex h-full flex-col p-7" delay={(i % 3) * 0.06}>
              <span className="font-mono text-xs text-subtle transition-colors group-hover:text-accent">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-5 text-lg font-semibold tracking-tight text-balance text-ink">{p.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{p.detail}</p>
              <p className="mt-auto border-t border-line pt-4 font-mono text-[11px] leading-relaxed text-subtle">
                <span className="text-accent">in practice → </span>
                {p.evidence}
              </p>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
