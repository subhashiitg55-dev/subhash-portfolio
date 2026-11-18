import { ArrowRight, Download, GraduationCap, MapPin } from "lucide-react";
import Image from "next/image";
import { profile } from "@/content/profile";
import { AgentGraph } from "@/components/hero/AgentGraph";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { Reveal } from "@/components/ui/Reveal";
import { TiltSurface } from "@/components/ui/TiltSurface";

const proofPoints = [
  { value: "12+", label: "production microservices shipped with the ReqEase team" },
  { value: "~157", label: "components in an evidence-gated UI library I own" },
  { value: "60%", label: "less manual BRD drafting with the AI Canvas" },
];

/**
 * Opening section with positioning, calls to action and visual system cues.
 *
 * @returns The hero section for the landing page.
 */
export function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
      <div aria-hidden="true" className="bg-grid mask-fade-b pointer-events-none absolute inset-0" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-[480px] w-[900px] -translate-x-1/2 rounded-full bg-accent-strong/20 blur-[120px]"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.3fr_1fr]">
        <Reveal>
          <p className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/70 px-3 py-1 font-mono text-[11px] text-muted">
            <span className="size-1.5 rounded-full bg-signal" aria-hidden="true" />
            {profile.role} · {profile.company}
          </p>

          <h1 id="hero-heading" className="mt-6 text-4xl leading-[1.05] font-semibold tracking-tight text-balance sm:text-6xl lg:text-5xl xl:text-[3.5rem]">
            <span className="sr-only">{profile.name} — </span>
            <span className="text-gradient">Engineering Intelligence.</span>
            <br />
            <span className="text-accent">Building What&apos;s Next.</span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-pretty text-muted">{profile.intro}</p>

          <div className="mt-9 flex flex-wrap gap-3">
            <ButtonLink href="/#work">
              View projects <ArrowRight className="size-4" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href={profile.resume.href} download={profile.resume.fileName} variant="secondary">
              <Download className="size-4" aria-hidden="true" /> Download resume
            </ButtonLink>
            <ButtonLink href="/#contact" variant="ghost">
              Contact me
            </ButtonLink>
          </div>

          <dl className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted">
            <div>
              <dt className="sr-only">Name</dt>
              <dd className="font-medium text-ink">{profile.name}</dd>
            </div>
            <div>
              <dt className="sr-only">Location</dt>
              <dd className="flex items-center gap-2">
                <MapPin className="size-4 text-subtle" aria-hidden="true" />
                {profile.location}
              </dd>
            </div>
            <div>
              <dt className="sr-only">Education</dt>
              <dd className="flex items-center gap-2">
                <GraduationCap className="size-4 text-subtle" aria-hidden="true" />
                {profile.education}
              </dd>
            </div>
            <div>
              <dt className="sr-only">Profiles</dt>
              <dd className="flex items-center gap-3">
                <a
                  href={profile.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="text-muted transition-colors hover:text-ink"
                >
                  <GitHubIcon className="size-[18px]" />
                </a>
                <a
                  href={profile.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="text-muted transition-colors hover:text-ink"
                >
                  <LinkedInIcon className="size-[18px]" />
                </a>
              </dd>
            </div>
          </dl>
        </Reveal>

        <Reveal delay={0.15} className="mx-auto w-full max-w-xl lg:max-w-none">
          <div className="mx-auto mb-6 w-full max-w-[17rem] sm:max-w-[19rem] md:max-w-[21rem] lg:max-w-[23rem] xl:max-w-[25rem]">
            <TiltSurface className="relative aspect-[2/3] overflow-hidden rounded-3xl border border-line-strong bg-surface/70 p-2">
              <Image
                src={profile.photo.src}
                alt={profile.photo.alt}
                width={profile.photo.width}
                height={profile.photo.height}
                priority
                sizes="(max-width: 640px) 88vw, (max-width: 768px) 70vw, (max-width: 1024px) 45vw, 400px"
                className="h-full w-full rounded-2xl object-cover object-[center_20%]"
              />
              <div className="pointer-events-none absolute inset-x-2 bottom-2 rounded-b-2xl bg-gradient-to-t from-black/65 to-transparent px-4 py-4 sm:py-6">
                <p className="text-xs font-medium text-white sm:text-sm">{profile.name}</p>
                <p className="text-[11px] text-white/85 sm:text-xs">AI Engineer · Software Engineer</p>
              </div>
            </TiltSurface>
          </div>

          <AgentGraph />
          <p className="mt-3 text-center font-mono text-[11px] text-subtle">Simplified ReqEase canvas routing</p>
        </Reveal>
      </div>

      <div className="relative mx-auto mt-20 max-w-6xl px-5 sm:px-8">
        <Reveal delay={0.25}>
          <ul className="grid divide-y divide-line rounded-2xl border border-line bg-surface/50 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {proofPoints.map((p) => (
              <li key={p.value} className="px-6 py-5">
                <p className="font-mono text-2xl font-medium text-ink">{p.value}</p>
                <p className="mt-1 text-sm text-muted">{p.label}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
