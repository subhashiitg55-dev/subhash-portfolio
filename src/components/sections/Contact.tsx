import { Download, Mail, MessageCircle } from "lucide-react";
import { profile } from "@/content/profile";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { CopyButton } from "@/components/ui/CopyButton";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { Reveal } from "@/components/ui/Reveal";

/** Closing call to action with verified contact channels. */
export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="relative overflow-hidden py-28 sm:py-36">
      <div aria-hidden="true" className="bg-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000,transparent)]" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[360px] w-[640px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent-strong/15 blur-[120px]"
      />
      <Reveal className="relative mx-auto max-w-3xl px-5 text-center sm:px-8">
        <p className="font-mono text-xs tracking-[0.2em] text-accent uppercase">Contact</p>
        <h2 id="contact-heading" className="text-gradient mt-4 text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
          Have an interesting engineering problem?
        </h2>
        <p className="mt-5 text-lg text-muted">Let&apos;s discuss how to turn it into a reliable, production-ready system.</p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <ButtonLink href={`mailto:${profile.email}`}>
            <Mail className="size-4" aria-hidden="true" />
            {profile.email}
          </ButtonLink>
          <CopyButton value={profile.email} label="Copy email address" />
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
          <ButtonLink href={profile.whatsapp.href} external variant="secondary">
            <MessageCircle className="size-4" aria-hidden="true" /> WhatsApp {profile.whatsapp.number}
          </ButtonLink>
          <ButtonLink href={profile.links.linkedin} external variant="secondary">
            <LinkedInIcon className="size-4" /> LinkedIn
          </ButtonLink>
          <ButtonLink href={profile.links.github} external variant="secondary">
            <GitHubIcon className="size-4" /> GitHub
          </ButtonLink>
          <ButtonLink href={profile.resume.href} download={profile.resume.fileName} variant="secondary">
            <Download className="size-4" aria-hidden="true" /> Resume (PDF)
          </ButtonLink>
        </div>
      </Reveal>
    </section>
  );
}
