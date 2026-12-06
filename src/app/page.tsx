import { About } from "@/components/sections/About";
import { ArchitectureSection } from "@/components/sections/ArchitectureSection";
import { Contact } from "@/components/sections/Contact";
import { ExperienceTimeline } from "@/components/sections/ExperienceTimeline";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { Hero } from "@/components/sections/Hero";
import { Philosophy } from "@/components/sections/Philosophy";
import { TechStack } from "@/components/sections/TechStack";
import { profile, siteUrl } from "@/content/profile";

// Static, trusted data only — safe to inline as JSON-LD.
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.role,
  worksFor: { "@type": "Organization", name: "Bajaj Finserv" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "Indian Institute of Technology Guwahati" },
  address: { "@type": "PostalAddress", addressLocality: "Pune", addressCountry: "IN" },
  email: `mailto:${profile.email}`,
  url: siteUrl,
  sameAs: [profile.links.github, profile.links.linkedin],
};

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }} />
      <Hero />
      <FeaturedProjects />
      <ArchitectureSection />
      <TechStack />
      <Philosophy />
      <ExperienceTimeline />
      <About />
      <Contact />
    </>
  );
}
