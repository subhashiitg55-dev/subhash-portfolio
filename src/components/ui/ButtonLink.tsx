import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "ghost";

interface ButtonLinkProps {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
  /** Opens in a new tab with safe rel attributes. */
  external?: boolean;
  /** Suggested file name; turns the link into a download. */
  download?: string;
  ariaLabel?: string;
}

const variants: Record<Variant, string> = {
  primary: "bg-ink text-canvas hover:bg-white shadow-[0_8px_24px_-12px_rgb(0_0_0/0.7)]",
  secondary: "border border-line-strong bg-surface/80 text-ink hover:border-accent/60 hover:bg-surface-2",
  ghost: "text-muted hover:text-ink",
};

/** Link styled as a button. Uses next/link for internal routes and a plain anchor otherwise. */
export function ButtonLink({ href, children, variant = "primary", className, external, download, ariaLabel }: ButtonLinkProps) {
  const classes = cn(
    "inline-flex h-11 items-center justify-center gap-2 rounded-full px-5 text-sm font-medium tracking-[-0.01em] transition-colors duration-200",
    variants[variant],
    className,
  );

  if (external || download || href.startsWith("mailto:")) {
    return (
      <a
        href={href}
        className={classes}
        aria-label={ariaLabel}
        download={download}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} aria-label={ariaLabel}>
      {children}
    </Link>
  );
}
