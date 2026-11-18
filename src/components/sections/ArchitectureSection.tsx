import { ArchitectureExplorer } from "@/components/architecture/ArchitectureExplorer";
import { Section } from "@/components/ui/Section";

/** Home-page section wrapping the interactive architecture explorer. */
export function ArchitectureSection() {
  return (
    <Section
      id="architecture"
      eyebrow="System architecture"
      title="Explore the architecture"
      description="Three systems, drawn from their documentation. Hover or select a component to trace its connections; switch systems with the tabs or arrow keys."
    >
      <ArchitectureExplorer />
    </Section>
  );
}
