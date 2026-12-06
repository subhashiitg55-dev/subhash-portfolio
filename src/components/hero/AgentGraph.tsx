"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";
import { cn } from "@/lib/cn";

const branches = [
  { id: "generate", label: "generate", x: 62, log: "generateArtifact · KB in Markdown from BRD template" },
  { id: "score", label: "score ≥ 5", x: 154, log: "scoreArtifact · 10 dimensions, gate at 5" },
  { id: "cr", label: "raise CR", x: 246, log: "raiseCR · control token, no LLM call" },
  { id: "tests", label: "tests", x: 338, log: "testScenario · testCase · automationScript" },
] as const;

const ROUTER = { x: 200, y: 112 };
const BRANCH_Y = 204;
const SINK = { x: 200, y: 292 };
const NODE_W = 84;
const NODE_H = 30;

/** Cubic path between two points with vertical tangents, so edges read as a flow downwards. */
function curve(x1: number, y1: number, x2: number, y2: number): string {
  const my = (y1 + y2) / 2;
  return `M ${x1} ${y1} C ${x1} ${my}, ${x2} ${my}, ${x2} ${y2}`;
}

/**
 * Animated, simplified view of an enterprise AI canvas intent router.
 * Cycles through branches; holds still when the user prefers reduced motion.
 */
export function AgentGraph() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (reduce) return;
    const timer = window.setInterval(() => setActive((i) => (i + 1) % branches.length), 2200);
    return () => window.clearInterval(timer);
  }, [reduce]);

  const current = branches[active];

  return (
    <figure className="relative overflow-hidden rounded-2xl border border-line bg-surface/80 shadow-[0_0_0_1px_rgb(255_255_255/0.02),0_30px_80px_-20px_rgb(95_104_246/0.25)]">
      <div className="flex items-center justify-between border-b border-line px-4 py-3">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="size-2.5 rounded-full bg-white/10" />
          <span className="size-2.5 rounded-full bg-white/10" />
          <span className="size-2.5 rounded-full bg-white/10" />
        </div>
        <span className="font-mono text-[11px] text-subtle">canvas · langgraph</span>
        <span className="flex items-center gap-1.5 font-mono text-[11px] text-signal">
          <span className="size-1.5 rounded-full bg-signal" aria-hidden="true" />
          routing
        </span>
      </div>

      <svg
        viewBox="0 0 400 330"
        className="block w-full"
        role="img"
        aria-label="Diagram: a requirement enters an intent router, which sends it to one of four nodes — generate, score, raise CR or test artifacts — and every thread is checkpointed in MongoDB."
      >
        <defs>
          <linearGradient id="hero-node" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1a1d27" />
            <stop offset="100%" stopColor="#11131a" />
          </linearGradient>
        </defs>

        <path d={curve(200, 50, ROUTER.x, ROUTER.y - NODE_H / 2)} className="fill-none stroke-accent/70" strokeWidth={1.25} />

        {branches.map((b, i) => {
          const on = i === active;
          return (
            <g key={b.id}>
              <path
                d={curve(ROUTER.x, ROUTER.y + NODE_H / 2, b.x, BRANCH_Y - NODE_H / 2)}
                className={cn("fill-none transition-[stroke] duration-500", on ? "animate-dash stroke-accent" : "stroke-white/12")}
                strokeWidth={1.25}
                strokeDasharray={on ? "4 6" : undefined}
              />
              <path
                d={curve(b.x, BRANCH_Y + NODE_H / 2, SINK.x, SINK.y - NODE_H / 2)}
                className={cn("fill-none transition-[stroke] duration-500", on ? "animate-dash stroke-accent/80" : "stroke-white/8")}
                strokeWidth={1.25}
                strokeDasharray={on ? "4 6" : undefined}
              />
            </g>
          );
        })}

        <GraphNode x={200} y={34} label="requirement" variant="input" />
        <GraphNode x={ROUTER.x} y={ROUTER.y} label="intent router" variant="router" />
        {branches.map((b, i) => (
          <GraphNode key={b.id} x={b.x} y={BRANCH_Y} label={b.label} variant={i === active ? "active" : "idle"} />
        ))}
        <GraphNode x={SINK.x} y={SINK.y} label="checkpoint · mongodb" variant="sink" width={150} />
      </svg>

      <figcaption className="border-t border-line px-4 py-3 font-mono text-[11px] leading-relaxed">
        <span className="text-accent">›</span>{" "}
        <span className="text-muted" aria-live="off">
          {current.log}
        </span>
        <span className="ml-0.5 inline-block h-3 w-1.5 translate-y-0.5 animate-blink bg-accent/80" aria-hidden="true" />
      </figcaption>
    </figure>
  );
}

interface GraphNodeProps {
  x: number;
  y: number;
  label: string;
  variant: "input" | "router" | "idle" | "active" | "sink";
  width?: number;
}

/** A labelled rounded node centred on (x, y). */
function GraphNode({ x, y, label, variant, width = NODE_W }: GraphNodeProps) {
  const isHot = variant === "active" || variant === "router";
  return (
    <g transform={`translate(${x - width / 2} ${y - NODE_H / 2})`}>
      <rect
        width={width}
        height={NODE_H}
        rx={8}
        fill="url(#hero-node)"
        className={cn(
          "transition-[stroke] duration-500",
          isHot ? "stroke-accent" : variant === "sink" || variant === "input" ? "stroke-white/20" : "stroke-white/10",
        )}
        strokeWidth={1}
        strokeDasharray={variant === "input" ? "3 3" : undefined}
      />
      <text
        x={width / 2}
        y={NODE_H / 2 + 3.5}
        textAnchor="middle"
        className={cn(
          "font-mono text-[10px] transition-[fill] duration-500",
          isHot ? "fill-ink" : variant === "idle" ? "fill-subtle" : "fill-muted",
        )}
      >
        {label}
      </text>
    </g>
  );
}
