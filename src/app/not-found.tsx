import { ButtonLink } from "@/components/ui/ButtonLink";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[70vh] max-w-xl flex-col items-center justify-center px-5 pt-24 text-center">
      <p className="font-mono text-xs tracking-[0.2em] text-accent uppercase">404</p>
      <h1 className="mt-4 text-3xl font-semibold tracking-tight text-ink">This route isn&apos;t in the graph.</h1>
      <p className="mt-3 text-muted">The page you are looking for doesn&apos;t exist or has moved.</p>
      <div className="mt-8 flex gap-3">
        <ButtonLink href="/">Back home</ButtonLink>
        <ButtonLink href="/#work" variant="secondary">
          View projects
        </ButtonLink>
      </div>
    </section>
  );
}
