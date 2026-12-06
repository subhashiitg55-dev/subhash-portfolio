"use client";

import { useEffect } from "react";

/**
 * Global ambient AI-inspired background layer.
 * Designed to stay subtle so content remains the visual priority.
 *
 * @returns Decorative fixed background layers for the entire site.
 */
export function AiAtmosphere() {
  useEffect(() => {
    if (typeof window === "undefined") return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const root = document.documentElement;

    const update = (x: number, y: number) => {
      root.style.setProperty("--atm-x", `${x.toFixed(2)}%`);
      root.style.setProperty("--atm-y", `${y.toFixed(2)}%`);
    };

    const onMove = (event: MouseEvent) => {
      if (reduceMotion.matches) return;
      const x = (event.clientX / window.innerWidth) * 100;
      const y = (event.clientY / window.innerHeight) * 100;
      update(x, y);
    };

    // Start near the center so the background has shape before first mouse move.
    update(52, 40);
    window.addEventListener("mousemove", onMove, { passive: true });

    return () => {
      window.removeEventListener("mousemove", onMove);
    };
  }, []);

  return (
    <div aria-hidden="true" className="ai-atmosphere">
      <div className="ai-atmosphere__mesh" />
      <div className="ai-atmosphere__orb ai-atmosphere__orb--one" />
      <div className="ai-atmosphere__orb ai-atmosphere__orb--two" />
      <div className="ai-atmosphere__noise" />
    </div>
  );
}
