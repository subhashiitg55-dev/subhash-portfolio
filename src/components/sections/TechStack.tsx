import { skillGroups } from "@/content/skills";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";

/** Technology ecosystem grouped by discipline. */
export function TechStack() {
  return (
    <Section
      id="stack"
      eyebrow="Technical ecosystem"
      title="The stack behind the systems"
      description="Only tools I have used in production work or in the projects on this page."
    >
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group, i) => (
          <li key={group.title}>
            <Reveal className="h-full rounded-2xl border border-line bg-surface/60 p-6" delay={(i % 3) * 0.06}>
              <h3 className="text-base font-semibold text-ink">{group.title}</h3>
              <p className="mt-1 text-xs text-subtle">{group.description}</p>
              <ul className="mt-5 flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-md border border-line bg-white/[0.02] px-2.5 py-1.5 font-mono text-[11.5px] text-muted transition-colors duration-200 hover:border-accent/50 hover:bg-accent/10 hover:text-ink"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
