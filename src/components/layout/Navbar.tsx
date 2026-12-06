"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Download, Menu, X } from "lucide-react";
import { profile } from "@/content/profile";
import { cn } from "@/lib/cn";

const navItems = [
  { id: "work", label: "Work" },
  { id: "architecture", label: "Architecture" },
  { id: "philosophy", label: "Philosophy" },
  { id: "journey", label: "Journey" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
] as const;

/** Tracks which home-page section is currently in view so the matching nav link can be highlighted. */
function useActiveSection(enabled: boolean): string | null {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    if (!enabled) return;
    const sections = navItems.map((n) => document.getElementById(n.id)).filter((el): el is HTMLElement => el !== null);
    // A thin band in the upper-middle of the viewport decides the active section.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [enabled]);

  return enabled ? active : null;
}

/** Sticky top navigation with a mobile disclosure menu. */
export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const active = useActiveSection(isHome);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
        scrolled || open ? "border-b border-line bg-canvas/80 backdrop-blur-xl" : "border-b border-transparent",
      )}
    >
      <nav aria-label="Primary" className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <Link href="/" className="group flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <span
            aria-hidden="true"
            className="grid size-7 place-items-center rounded-md border border-line-strong bg-surface font-mono text-[11px] font-semibold text-ink transition-colors group-hover:border-accent/70"
          >
            SS
          </span>
          <span className="text-sm font-medium tracking-[-0.01em] text-ink">{profile.name}</span>
        </Link>

        <ul className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <li key={item.id}>
              <Link
                href={`/#${item.id}`}
                aria-current={active === item.id ? "true" : undefined}
                className={cn(
                  "rounded-full px-3 py-1.5 text-sm transition-colors",
                  active === item.id ? "bg-white/[0.07] text-ink" : "text-muted hover:text-ink",
                )}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href={profile.resume.href}
            download={profile.resume.fileName}
            className="hidden h-9 items-center gap-1.5 rounded-full border border-line-strong bg-surface/55 px-4 text-sm text-ink transition-colors hover:border-accent/60 sm:inline-flex"
          >
            <Download className="size-3.5" aria-hidden="true" />
            Resume
          </a>
          <button
            type="button"
            className="grid size-9 place-items-center rounded-full border border-line-strong text-ink md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-4" aria-hidden="true" /> : <Menu className="size-4" aria-hidden="true" />}
          </button>
        </div>
      </nav>

      <div id="mobile-menu" hidden={!open} className="border-t border-line md:hidden">
        <ul className="mx-auto flex max-w-6xl flex-col px-5 py-3">
          {navItems.map((item) => (
            <li key={item.id}>
              <Link href={`/#${item.id}`} className="block py-3 text-base text-muted hover:text-ink" onClick={() => setOpen(false)}>
                {item.label}
              </Link>
            </li>
          ))}
          <li>
            <a href={profile.resume.href} download={profile.resume.fileName} className="flex items-center gap-2 py-3 text-base text-ink">
              <Download className="size-4" aria-hidden="true" />
              Download resume
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
