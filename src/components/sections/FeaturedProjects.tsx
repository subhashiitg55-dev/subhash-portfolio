import { projects } from "@/content/projects";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";

// Bento spans per project, in display order: two flagship rows, then a row per pair.
const spans = ["lg:col-span-4", "lg:col-span-2", "lg:col-span-3", "lg:col-span-3", "lg:col-span-3", "lg:col-span-3"];

/** Grid of project cards linking to their case studies. */
export function FeaturedProjects() {
  return (
    <Section
      id="work"
      eyebrow="Selected work"
      title="Systems I have built and shaped"
      description="Enterprise AI platforms, governed engineering tools, and reusable design systems built for real-world delivery."
    >
      <ul className="grid gap-4 lg:grid-cols-6">
        {projects.map((project, i) => (
          <li key={project.slug} className={spans[i] ?? "lg:col-span-3"}>
            <Reveal className="h-full" delay={(i % 2) * 0.08}>
              <ProjectCard project={project} size={i < 2 ? "lg" : "md"} />
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
