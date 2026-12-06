import { profile } from "@/content/profile";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";

/** Site footer with identity and social links. */
export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div>
          <p className="text-sm text-ink">{profile.name}</p>
          <p className="mt-1 font-mono text-xs text-subtle">
            {profile.role} · {profile.location}
          </p>
        </div>
        <div className="flex items-center gap-4">
          <a
            href={profile.links.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="text-muted transition-colors hover:text-ink"
          >
            <GitHubIcon className="size-5" />
          </a>
          <a
            href={profile.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="text-muted transition-colors hover:text-ink"
          >
            <LinkedInIcon className="size-5" />
          </a>
          <a href={`mailto:${profile.email}`} className="font-mono text-xs text-muted transition-colors hover:text-ink">
            {profile.email}
          </a>
        </div>
      </div>
    </footer>
  );
}
