import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { getArchitecture } from "@/content/architecture";
import { getProject, projects } from "@/content/projects";
import { CaseStudy } from "@/components/projects/CaseStudy";

/**
 * This route reads URL params at the page boundary for metadata and content.
 * Keep instant mode disabled here to avoid URL-data-outside-Suspense warnings.
 */
export const instant = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: { title: project.title, description: project.summary, url: `/projects/${project.slug}`, type: "article" },
  };
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = projects.findIndex((p) => p.slug === project.slug);
  const next = projects[(index + 1) % projects.length];
  const architecture = project.caseStudy.architecture ? getArchitecture(project.caseStudy.architecture) : undefined;

  return (
    <article className="pt-28 pb-24 sm:pt-36">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Link href="/#work" className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-ink">
          <ArrowLeft className="size-4" aria-hidden="true" /> All work
        </Link>

        <CaseStudy project={project} architecture={architecture} />

        <nav aria-label="Next case study" className="mt-24 border-t border-line pt-10">
          <Link href={`/projects/${next.slug}`} className="group flex items-center justify-between gap-6">
            <span>
              <span className="font-mono text-[11px] tracking-[0.18em] text-subtle uppercase">Next case study</span>
              <span className="mt-2 block text-2xl font-semibold tracking-tight text-ink transition-colors group-hover:text-accent">
                {next.title}
              </span>
              <span className="mt-1 block text-sm text-muted">{next.tagline}</span>
            </span>
            <ArrowRight className="size-6 shrink-0 text-subtle transition-all group-hover:translate-x-1 group-hover:text-accent" aria-hidden="true" />
          </Link>
        </nav>
      </div>
    </article>
  );
}
