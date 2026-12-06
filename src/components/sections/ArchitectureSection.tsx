import { ArchitectureExplorer } from "@/components/architecture/ArchitectureExplorer";
import { Section } from "@/components/ui/Section";

/** Home-page section wrapping the interactive architecture explorer. */
export function ArchitectureSection() {
  return (
    <Section
      id="architecture"
      eyebrow="System architecture"
      title="Explore the architecture"
      description="Three production-grade systems distilled from implementation documentation. Inspect each component, trace dependencies, and compare how architecture choices change by problem type."
    >
      <ArchitectureExplorer />
    </Section>
  );
}
