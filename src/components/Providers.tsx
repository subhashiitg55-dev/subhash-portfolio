"use client";

import { MotionConfig } from "motion/react";
import type { ReactNode } from "react";

/** Client-side providers. `reducedMotion="user"` honours the OS reduced-motion setting for all motion components. */
export function Providers({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
