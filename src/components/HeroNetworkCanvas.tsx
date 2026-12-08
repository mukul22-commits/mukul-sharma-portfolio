import { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { CareerMode } from '../types/portfolio';

interface HeroNetworkCanvasProps {
  mode: CareerMode;
  reducedMotion: boolean;
}

interface NodePos {
  x: number;
  y: number;
  label: string;
}

const BASE_COORDS: Array<{ rx: number; ry: number }> = [
  { rx: 0.2, ry: 0.24 },
  { rx: 0.5, ry: 0.16 },
  { rx: 0.8, ry: 0.26 },
  { rx: 0.78, ry: 0.68 },
  { rx: 0.5, ry: 0.82 },
  { rx: 0.22, ry: 0.7 },
];

const EDGES: Array<[number, number]> = [
  [0, 1],
  [1, 2],
  [2, 3],
  [3, 4],
  [4, 5],
  [5, 0],
  [0, 6],
  [1, 6],
  [2, 6],
  [3, 6],
  [4, 6],
  [5, 6],
];

export function HeroNetworkCanvas({ mode, reducedMotion }: HeroNetworkCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);
  const pointerRef = useRef<{ x: number; y: number } | null>(null);

  const shouldAnimate = !reducedMotion && !isPaused;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId = 0;
    let tick = 0;

    const renderFrame = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      const width = Math.max(rect.width, 280);
      const height = Math.max(rect.height, 260);

      if (canvas.width !== Math.round(width * dpr) || canvas.height !== Math.round(height * dpr)) {
        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
      }

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, width, height);

      // Subtle radial glow behind center core
      const gradient = ctx.createRadialGradient(
        width * 0.5,
        height * 0.5,
        8,
        width * 0.5,
        height * 0.5,
        width * 0.48,
      );
      gradient.addColorStop(0, `${mode.accentHex}24`);
      gradient.addColorStop(0.55, `${mode.secondaryHex}0D`);
      gradient.addColorStop(1, 'rgba(6, 9, 17, 0)');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);

      // Build nodes (6 perimeter nodes + 1 central core node)
      const nodes: NodePos[] = BASE_COORDS.map((coord, idx) => {
        const driftX = shouldAnimate ? Math.sin(tick * 0.014 + idx * 1.3) * 5 : 0;
        const driftY = shouldAnimate ? Math.cos(tick * 0.012 + idx * 1.7) * 5 : 0;
        return {
          x: coord.rx * width + driftX,
          y: coord.ry * height + driftY,
          label: mode.networkNodes[idx] ?? `Node ${idx + 1}`,
        };
      });

      nodes.push({
        x: width * 0.5,
        y: height * 0.5,
        label: mode.shortTitle,
      });

      // Check pointer proximity
      let activeIdx = -1;
      if (pointerRef.current) {
        const px = pointerRef.current.x;
        const py = pointerRef.current.y;
        nodes.forEach((node, idx) => {
          const dist = Math.hypot(node.x - px, node.y - py);
          if (dist < 34) {
            activeIdx = idx;
          }
        });
      }

      // Draw connecting edges
      EDGES.forEach(([a, b], edgeIndex) => {
        const nodeA = nodes[a];
        const nodeB = nodes[b];
        const isHighlighted = activeIdx === a || activeIdx === b;

        ctx.beginPath();
        ctx.moveTo(nodeA.x, nodeA.y);
        ctx.lineTo(nodeB.x, nodeB.y);
        ctx.strokeStyle = isHighlighted ? `${mode.accentHex}CC` : 'rgba(148, 163, 184, 0.22)';
        ctx.lineWidth = isHighlighted ? 1.6 : 1;
        ctx.stroke();

        // Moving signal pulse along edges when animation is enabled
        if (shouldAnimate && edgeIndex % 2 === 0) {
          const progress = ((tick * 0.008 + edgeIndex * 0.21) % 1);
          const sx = nodeA.x + (nodeB.x - nodeA.x) * progress;
          const sy = nodeA.y + (nodeB.y - nodeA.y) * progress;
          ctx.beginPath();
          ctx.arc(sx, sy, 2.2, 0, Math.PI * 2);
          ctx.fillStyle = mode.accentHex;
          ctx.fill();
        }
      });

      // Draw nodes and crisp labels
      nodes.forEach((node, idx) => {
        const isCore = idx === 6;
        const isHovered = activeIdx === idx;
        const radius = isCore ? 10 : isHovered ? 7 : 5;

        ctx.beginPath();
        ctx.arc(node.x, node.y, radius + 5, 0, Math.PI * 2);
        ctx.fillStyle = isCore || isHovered ? `${mode.accentHex}2A` : 'rgba(15, 23, 42, 0.7)';
        ctx.fill();

        ctx.beginPath();
        ctx.arc(node.x, node.y, radius, 0, Math.PI * 2);
        ctx.fillStyle = isCore ? mode.accentHex : isHovered ? mode.secondaryHex : '#0F172A';
        ctx.fill();
        ctx.lineWidth = 1.5;
        ctx.strokeStyle = isCore || isHovered ? '#F8FAFC' : mode.accentHex;
        ctx.stroke();

        // Label
        ctx.font = isCore
          ? '600 12px "Outfit", sans-serif'
          : '500 11px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillStyle = isCore || isHovered ? '#F8FAFC' : '#CBD5E1';
        const labelY = isCore ? node.y + 26 : node.y < height * 0.45 ? node.y - 14 : node.y + 22;
        ctx.fillText(node.label, node.x, labelY);
      });

      ctx.restore();

      if (shouldAnimate) {
        tick += 1;
        animationFrameId = window.requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();
    const handleResize = () => renderFrame();
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (animationFrameId) {
        window.cancelAnimationFrame(animationFrameId);
      }
    };
  }, [mode, shouldAnimate]);

  const handlePointerMove = (event: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    pointerRef.current = { x, y };

    const width = rect.width;
    const height = rect.height;
    let found: string | null = null;
    BASE_COORDS.forEach((coord, idx) => {
      const dist = Math.hypot(coord.rx * width - x, coord.ry * height - y);
      if (dist < 32) {
        found = mode.networkNodes[idx] ?? null;
      }
    });
    if (Math.hypot(width * 0.5 - x, height * 0.5 - y) < 32) {
      found = `${mode.title} Core`;
    }
    setHoveredNode(found);
  };

  const handlePointerLeave = () => {
    pointerRef.current = null;
    setHoveredNode(null);
  };

  return (
    <div className="relative flex h-full min-h-[340px] flex-col justify-between overflow-hidden rounded-2xl border border-slate-800/90 bg-[#0A101D]/90 p-5">
      <div className="flex items-center justify-between gap-4 border-b border-slate-800/80 pb-3">
        <div>
          <p className="font-mono text-xs text-slate-400">Architecture Topology</p>
          <h2 className="font-display text-sm font-semibold text-white">
            {mode.networkTitle}
          </h2>
        </div>

        <button
          type="button"
          onClick={() => setIsPaused((prev) => !prev)}
          disabled={reducedMotion}
          aria-label={isPaused ? 'Resume network visualization' : 'Pause network visualization'}
          className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900/90 px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-slate-700 hover:text-white disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-cyan-400"
        >
          {isPaused || reducedMotion ? (
            <>
              <Play className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{reducedMotion ? 'Static' : 'Paused'}</span>
            </>
          ) : (
            <>
              <Pause className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Pause</span>
            </>
          )}
        </button>
      </div>

      <div className="relative flex-1 py-2">
        <canvas
          ref={canvasRef}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          aria-label={`${mode.networkTitle} interactive security topology`}
          className="h-full min-h-[240px] w-full cursor-crosshair"
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-800/80 pt-3 text-xs text-slate-400">
        <span>
          {hoveredNode
            ? `Inspecting node: ${hoveredNode}`
            : 'Hover nodes to inspect topology connections'}
        </span>
        <span className="font-mono tabular-nums text-slate-500">
          {mode.networkNodes.length} nodes · {mode.shortTitle}
        </span>
      </div>
    </div>
  );
}
