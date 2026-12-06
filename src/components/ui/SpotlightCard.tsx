"use client";

import type { MouseEvent, ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Card surface with a soft accent glow that follows the pointer. Purely decorative. */
export function SpotlightCard({ children, className }: { children: ReactNode; className?: string }) {
  // CSS variables avoid a React re-render per mouse move.
  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <div
      onMouseMove={onMove}
      className={cn(
        "group relative overflow-hidden rounded-2xl border border-line bg-surface/88 transition-colors duration-300 hover:border-line-strong",
        "before:pointer-events-none before:absolute before:inset-0 before:opacity-0 before:transition-opacity before:duration-300 hover:before:opacity-100",
        "before:bg-[radial-gradient(420px_circle_at_var(--mx)_var(--my),rgb(54_198_211/0.11),transparent_60%)]",
        className,
      )}
    >
      {children}
    </div>
  );
}
