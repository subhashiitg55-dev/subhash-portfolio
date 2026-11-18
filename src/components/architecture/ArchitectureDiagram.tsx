"use client";

import { useCallback, useLayoutEffect, useMemo, useRef, useState } from "react";
import type { ArchNode, Architecture } from "@/content/architecture";
import { Tag } from "@/components/ui/Tag";
import { cn } from "@/lib/cn";

interface Box {
  left: number;
  right: number;
  top: number;
  bottom: number;
  cx: number;
  cy: number;
}

interface EdgePath {
  key: string;
  from: string;
  to: string;
  d: string;
  end: { x: number; y: number };
}

/** Converts a DOM rect into coordinates relative to the diagram container. */
function relativeBox(rect: DOMRect, origin: DOMRect): Box {
  const left = rect.left - origin.left;
  const top = rect.top - origin.top;
  return { left, top, right: left + rect.width, bottom: top + rect.height, cx: left + rect.width / 2, cy: top + rect.height / 2 };
}

/**
 * Builds a smooth connector between two node boxes.
 * Vertical flows use top/bottom anchors; nodes on the same row connect side to side.
 */
function connector(a: Box, b: Box): Pick<EdgePath, "d" | "end"> {
  const sameRow = b.top < a.bottom && b.bottom > a.top;
  if (sameRow) {
    const forward = b.cx >= a.cx;
    const x1 = forward ? a.right : a.left;
    const x2 = forward ? b.left : b.right;
    const mx = (x1 + x2) / 2;
    return { d: `M ${x1} ${a.cy} C ${mx} ${a.cy}, ${mx} ${b.cy}, ${x2} ${b.cy}`, end: { x: x2, y: b.cy } };
  }
  const down = b.top >= a.bottom;
  const y1 = down ? a.bottom : a.top;
  const y2 = down ? b.top : b.bottom;
  const my = (y1 + y2) / 2;
  return { d: `M ${a.cx} ${y1} C ${a.cx} ${my}, ${b.cx} ${my}, ${b.cx} ${y2}`, end: { x: b.cx, y: y2 } };
}

/**
 * Interactive layered architecture diagram.
 * Node positions come from the real DOM layout, so connectors stay correct at every breakpoint.
 * @param architecture - Layers, nodes and edges to render.
 * @param stacked - Always place the detail panel below the diagram (for narrow columns).
 */
export function ArchitectureDiagram({ architecture, stacked = false }: { architecture: Architecture; stacked?: boolean }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const nodeRefs = useRef(new Map<string, HTMLButtonElement>());
  const [paths, setPaths] = useState<EdgePath[]>([]);
  const [selected, setSelected] = useState(architecture.layers[0].nodes[0].id);
  const [hovered, setHovered] = useState<string | null>(null);
  const focusId = hovered ?? selected;

  const nodesById = useMemo(() => {
    const map = new Map<string, ArchNode>();
    for (const layer of architecture.layers) for (const node of layer.nodes) map.set(node.id, node);
    return map;
  }, [architecture]);

  const neighbours = useMemo(() => {
    const set = new Set<string>([focusId]);
    for (const e of architecture.edges) {
      if (e.from === focusId) set.add(e.to);
      if (e.to === focusId) set.add(e.from);
    }
    return set;
  }, [architecture, focusId]);

  const measure = useCallback(() => {
    const container = containerRef.current;
    if (!container) return;
    const origin = container.getBoundingClientRect();
    const next: EdgePath[] = [];
    for (const e of architecture.edges) {
      const a = nodeRefs.current.get(e.from);
      const b = nodeRefs.current.get(e.to);
      if (!a || !b) continue;
      next.push({ key: `${e.from}->${e.to}`, from: e.from, to: e.to, ...connector(relativeBox(a.getBoundingClientRect(), origin), relativeBox(b.getBoundingClientRect(), origin)) });
    }
    setPaths(next);
  }, [architecture]);

  useLayoutEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    // ResizeObserver fires once on observe, which also covers the initial measurement.
    const observer = new ResizeObserver(measure);
    observer.observe(container);
    // Web fonts can change node widths without resizing the container.
    let cancelled = false;
    void document.fonts.ready.then(() => !cancelled && measure());
    return () => {
      cancelled = true;
      observer.disconnect();
    };
  }, [measure]);

  const selectedNode = nodesById.get(selected);
  const connections = architecture.edges
    .filter((e) => e.from === selected || e.to === selected)
    .map((e) => (e.from === selected ? e.to : e.from));

  // Draw highlighted edges last so they sit above the idle ones.
  const orderedPaths = [...paths].sort((p, q) => Number(p.from === focusId || p.to === focusId) - Number(q.from === focusId || q.to === focusId));

  return (
    <div className={cn("grid gap-4", !stacked && "lg:grid-cols-[1fr_300px]")}>
      <div className="relative overflow-hidden rounded-2xl border border-line bg-surface/60 p-4 sm:p-6">
        <div aria-hidden="true" className="bg-grid pointer-events-none absolute inset-0 opacity-50" />
        <div ref={containerRef} className="relative">
          <svg aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full overflow-visible">
            {orderedPaths.map((p) => {
              const on = p.from === focusId || p.to === focusId;
              return (
                <g key={p.key}>
                  <path
                    d={p.d}
                    fill="none"
                    strokeWidth={on ? 1.5 : 1}
                    strokeDasharray={on ? "4 6" : undefined}
                    className={cn("transition-[stroke] duration-300", on ? "animate-dash stroke-accent" : "stroke-white/[0.07]")}
                  />
                  <circle cx={p.end.x} cy={p.end.y} r={on ? 2.5 : 1.5} className={on ? "fill-accent" : "fill-white/25"} />
                </g>
              );
            })}
          </svg>

          <ol className="relative flex flex-col gap-10" onMouseLeave={() => setHovered(null)}>
            {architecture.layers.map((layer) => (
              <li key={layer.label} className="flex flex-col gap-3 md:flex-row md:items-center">
                <p className="font-mono text-[10px] tracking-[0.18em] text-subtle uppercase md:w-28 md:shrink-0">{layer.label}</p>
                <ul className="flex flex-1 flex-wrap justify-center gap-3">
                  {layer.nodes.map((node) => {
                    const isSelected = node.id === selected;
                    const related = neighbours.has(node.id);
                    return (
                      <li key={node.id}>
                        <button
                          type="button"
                          ref={(el) => {
                            if (el) nodeRefs.current.set(node.id, el);
                            else nodeRefs.current.delete(node.id);
                          }}
                          aria-pressed={isSelected}
                          onClick={() => setSelected(node.id)}
                          onMouseEnter={() => setHovered(node.id)}
                          onFocus={() => setHovered(node.id)}
                          onBlur={() => setHovered(null)}
                          className={cn(
                            "relative min-w-36 rounded-xl border bg-surface-2 px-3.5 py-2.5 text-left transition-all duration-200",
                            node.external && "border-dashed",
                            isSelected
                              ? "border-accent bg-[#161a2b] shadow-[0_0_0_4px_rgb(128_136_255/0.12)]"
                              : related
                                ? "border-accent/45"
                                : "border-line-strong hover:border-white/30",
                            hovered && !related && "opacity-55",
                          )}
                        >
                          <span className="flex items-center gap-2 text-sm font-medium text-ink">
                            {node.label}
                            {node.status === "in-migration" ? (
                              <span className="size-1.5 rounded-full bg-caution" aria-label="In migration" />
                            ) : null}
                          </span>
                          <span className="mt-0.5 block font-mono text-[10.5px] text-muted">{node.sublabel}</span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <aside aria-live="polite" className="rounded-2xl border border-line bg-surface p-6">
        {selectedNode ? (
          <>
            <p className="font-mono text-[10px] tracking-[0.18em] text-subtle uppercase">
              {selectedNode.external ? "External system" : "Component"}
            </p>
            <h4 className="mt-3 text-lg font-semibold text-ink">{selectedNode.label}</h4>
            <p className="mt-1 font-mono text-xs text-accent">{selectedNode.sublabel}</p>
            <p className="mt-4 text-sm leading-relaxed text-muted">{selectedNode.details}</p>
            {selectedNode.status === "in-migration" ? (
              <p className="mt-3 font-mono text-[11px] text-caution">Status: in migration</p>
            ) : null}
            {selectedNode.tech?.length ? (
              <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Technologies">
                {selectedNode.tech.map((t) => (
                  <li key={t}>
                    <Tag>{t}</Tag>
                  </li>
                ))}
              </ul>
            ) : null}
            {connections.length ? (
              <div className="mt-6 border-t border-line pt-5">
                <p className="font-mono text-[10px] tracking-[0.18em] text-subtle uppercase">Connected to</p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {connections.map((id) => (
                    <li key={id}>
                      <button
                        type="button"
                        onClick={() => setSelected(id)}
                        className="rounded-full border border-line-strong px-2.5 py-1 text-xs text-muted transition-colors hover:border-accent/60 hover:text-ink"
                      >
                        {nodesById.get(id)?.label ?? id}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </>
        ) : null}
        <p className="mt-6 text-xs text-subtle">Select any component to inspect it.</p>
      </aside>
    </div>
  );
}
