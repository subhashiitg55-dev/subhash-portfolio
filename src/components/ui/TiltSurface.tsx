"use client";

import { useEffect, useRef, type MouseEvent, type ReactNode } from "react";
import { cn } from "@/lib/cn";

interface TiltSurfaceProps {
  children: ReactNode;
  className?: string;
  /** Max rotation in degrees around each axis. */
  maxTilt?: number;
  /** Slight zoom to make depth more noticeable while hovering. */
  scale?: number;
}

/**
 * Adds a subtle mouse-driven 3D tilt and light sweep to a container.
 * Automatically disables on touch-only or reduced-motion environments.
 *
 * @param props - Component props.
 * @param props.children - The content rendered inside the 3D surface.
 * @param props.className - Optional extra classes for the root element.
 * @param props.maxTilt - Maximum tilt angle in degrees.
 * @param props.scale - Hover scale factor.
 * @returns A container with interactive 3D depth effects.
 */
export function TiltSurface({ children, className, maxTilt = 8, scale = 1.01 }: TiltSurfaceProps) {
  const ref = useRef<HTMLDivElement>(null);
  const enabledRef = useRef(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const hoverQuery = window.matchMedia("(hover: hover)");

    const updateMode = () => {
      enabledRef.current = !motionQuery.matches && hoverQuery.matches && window.innerWidth >= 768;
      if (!enabledRef.current) {
        const el = ref.current;
        if (!el) return;
        el.style.setProperty("--rx", "0deg");
        el.style.setProperty("--ry", "0deg");
        el.style.setProperty("--mx", "50%");
        el.style.setProperty("--my", "50%");
        el.style.setProperty("--s", "1");
      }
    };

    updateMode();
    window.addEventListener("resize", updateMode);
    motionQuery.addEventListener("change", updateMode);
    hoverQuery.addEventListener("change", updateMode);

    return () => {
      window.removeEventListener("resize", updateMode);
      motionQuery.removeEventListener("change", updateMode);
      hoverQuery.removeEventListener("change", updateMode);
    };
  }, []);

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!enabledRef.current) return;
    const el = ref.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    const ry = (px - 0.5) * maxTilt * 2;
    const rx = (0.5 - py) * maxTilt * 2;

    el.style.setProperty("--rx", `${rx.toFixed(2)}deg`);
    el.style.setProperty("--ry", `${ry.toFixed(2)}deg`);
    el.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
    el.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
    el.style.setProperty("--s", String(scale));
  };

  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
    el.style.setProperty("--mx", "50%");
    el.style.setProperty("--my", "50%");
    el.style.setProperty("--s", "1");
  };

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={cn("tilt-surface", className)}
      style={{
        transform: "perspective(1100px) rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg)) scale(var(--s,1))",
      }}
    >
      {children}
    </div>
  );
}
