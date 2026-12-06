import { ArrowDown, ArrowUpRight, Download } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { profile } from "@/content/profile";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";

const proofPoints = [
  { value: "12+", label: "Production microservices" },
  { value: "~157", label: "Design system components" },
  { value: "60%", label: "Less manual drafting" },
];

/**
 * Opening section with positioning, calls to action and visual system cues.
 *
 * @returns The hero section for the landing page.
 */
export function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="hero-stage relative isolate overflow-hidden">
      <Image src={profile.photo.src} alt={profile.photo.alt} fill priority sizes="100vw" className="hero-portrait object-cover" />
      <div aria-hidden="true" className="hero-shade absolute inset-0" />
      <div aria-hidden="true" className="hero-grid absolute inset-0" />
      <div className="hero-content relative mx-auto flex max-w-[1440px] flex-col px-5 sm:px-8 lg:px-14">
        <div className="hero-meta flex items-center justify-between gap-4 font-mono text-[10px] uppercase text-white/65 sm:text-xs">
          <span>Independent thinking. Enterprise impact.</span>
          <span className="hidden sm:inline">Pune, India / 18.5204° N</span>
        </div>
        <div className="hero-main">
          <p className="hero-kicker font-mono text-[11px] uppercase text-white/75 sm:text-xs">
            <span className="hero-status" aria-hidden="true" />
            AI &amp; software engineer <span className="mx-2 text-white/30">/</span> {profile.company}
          </p>
          <h1 id="hero-heading" className="hero-title mt-6 uppercase text-white">
            <span>Subhash</span>
            <span>Salunkhe<span className="hero-period">.</span></span>
          </h1>
          <p className="hero-description mt-6 max-w-xl text-sm leading-relaxed text-white/75 sm:text-base">{profile.intro}</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link href="/#work" className="hero-primary inline-flex items-center gap-6 px-5 py-3.5 text-sm font-semibold">
              Explore my work <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
            <a href={profile.resume.href} download={profile.resume.fileName} className="hero-secondary inline-flex items-center gap-3 px-5 py-3.5 text-sm font-medium">
              <Download className="size-4" aria-hidden="true" /> Resume
            </a>
          </div>
        </div>
        <div className="hero-bottom flex flex-wrap items-end justify-between gap-8">
          <div className="flex flex-wrap gap-x-8 gap-y-4 sm:gap-x-12">
            {proofPoints.map((point) => (
              <div key={point.value}>
                <p className="font-mono text-xl font-medium text-white sm:text-2xl">{point.value}</p>
                <p className="mt-1 font-mono text-[10px] uppercase text-white/55">{point.label}</p>
              </div>
            ))}
          </div>
          <div className="flex items-center gap-5 text-white/70">
            <a href={profile.links.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" className="transition-colors hover:text-white"><GitHubIcon className="size-4" /></a>
            <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" className="transition-colors hover:text-white"><LinkedInIcon className="size-4" /></a>
            <Link href="/#work" aria-label="Scroll to selected work" className="hero-scroll grid size-10 place-items-center"><ArrowDown className="size-4" aria-hidden="true" /></Link>
          </div>
        </div>
      </div>
    </section>
  );
}
