import { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { PORTFOLIO_ASSETS } from '../data/portfolio';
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
  { rx: 0.19, ry: 0.23 },
  { rx: 0.5, ry: 0.14 },
  { rx: 0.81, ry: 0.25 },
  { rx: 0.79, ry: 0.72 },
  { rx: 0.5, ry: 0.85 },
  { rx: 0.21, ry: 0.72 },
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
  const [tilt, setTilt] = useState<{ rx: number; ry: number }>({ rx: 0, ry: 0 });
  const [imageError, setImageError] = useState(false);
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

      // Subtle atmospheric ambient halo tinted by selected mode
      const gradient = ctx.createRadialGradient(
        width * 0.5,
        height * 0.5,
        10,
        width * 0.5,
        height * 0.5,
        width * 0.52,
      );
      gradient.addColorStop(0, `${mode.accentHex}2C`);
      gradient.addColorStop(0.55, `${mode.secondaryHex}10`);
      gradient.addColorStop(1, 'rgba(6, 9, 17, 0)');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);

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

      let activeIdx = -1;
      if (pointerRef.current) {
        const px = pointerRef.current.x;
        const py = pointerRef.current.y;
        nodes.forEach((node, idx) => {
          if (Math.hypot(node.x - px, node.y - py) < 36) {
            activeIdx = idx;
          }
        });
      }

      // Draw network edges and traveling data pulses
      EDGES.forEach(([a, b], edgeIndex) => {
        const nodeA = nodes[a];
        const nodeB = nodes[b];
        const isHighlighted = activeIdx === a || activeIdx === b;

        ctx.beginPath();
        ctx.moveTo(nodeA.x, nodeA.y);
        ctx.lineTo(nodeB.x, nodeB.y);
        ctx.strokeStyle = isHighlighted ? `${mode.accentHex}E6` : `${mode.accentHex}44`;
        ctx.lineWidth = isHighlighted ? 1.8 : 1;
        ctx.stroke();

        if (shouldAnimate && edgeIndex % 2 === 0) {
          const progress = (tick * 0.0085 + edgeIndex * 0.21) % 1;
          const sx = nodeA.x + (nodeB.x - nodeA.x) * progress;
          const sy = nodeA.y + (nodeB.y - nodeA.y) * progress;
          ctx.beginPath();
          ctx.arc(sx, sy, 2.4, 0, Math.PI * 2);
          ctx.fillStyle = '#F8FAFC';
          ctx.fill();
        }
      });

      // Draw interactive nodes & labels with dark backdrop pill for legibility over 3D render
      nodes.forEach((node, idx) => {
        const isCore = idx === 6;
        const isHovered = activeIdx === idx;
        const radius = isCore ? 10 : isHovered ? 7 : 5;

        ctx.beginPath();
        ctx.arc(node.x, node.y, radius + 6, 0, Math.PI * 2);
        ctx.fillStyle = isCore || isHovered ? `${mode.accentHex}38` : 'rgba(6, 9, 17, 0.72)';
        ctx.fill();

        ctx.beginPath();
        ctx.arc(node.x, node.y, radius, 0, Math.PI * 2);
        ctx.fillStyle = isCore ? mode.accentHex : isHovered ? mode.secondaryHex : '#0B1220';
        ctx.fill();
        ctx.lineWidth = 1.5;
        ctx.strokeStyle = isCore || isHovered ? '#F8FAFC' : mode.accentHex;
        ctx.stroke();

        const labelText = node.label;
        ctx.font = isCore
          ? '600 12px "Outfit", sans-serif'
          : '500 11px "JetBrains Mono", monospace';
        const textWidth = ctx.measureText(labelText).width;
        const labelY = isCore ? node.y + 26 : node.y < height * 0.45 ? node.y - 14 : node.y + 22;

        ctx.fillStyle = 'rgba(6, 9, 17, 0.82)';
        ctx.fillRect(node.x - textWidth / 2 - 6, labelY - 10, textWidth + 12, 15);

        ctx.textAlign = 'center';
        ctx.fillStyle = isCore || isHovered ? '#FFFFFF' : '#E2E8F0';
        ctx.fillText(labelText, node.x, labelY + 1);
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

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    pointerRef.current = { x, y };

    if (!reducedMotion) {
      const nx = (x / rect.width - 0.5) * 2;
      const ny = (y / rect.height - 0.5) * 2;
      setTilt({ rx: -ny * 4, ry: nx * 4 });
    }

    let found: string | null = null;
    BASE_COORDS.forEach((coord, idx) => {
      if (Math.hypot(coord.rx * rect.width - x, coord.ry * rect.height - y) < 34) {
        found = mode.networkNodes[idx] ?? null;
      }
    });
    if (Math.hypot(rect.width * 0.5 - x, rect.height * 0.5 - y) < 34) {
      found = `${mode.title} Core`;
    }
    setHoveredNode(found);
  };

  const handlePointerLeave = () => {
    pointerRef.current = null;
    setHoveredNode(null);
    setTilt({ rx: 0, ry: 0 });
  };

  return (
    <div
      className="relative flex h-full min-h-[380px] flex-col justify-between overflow-hidden rounded-2xl border border-slate-800/90 bg-[#070B15] shadow-2xl transition-transform duration-200 ease-out"
      style={
        reducedMotion
          ? undefined
          : {
              transform: `perspective(1200px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
            }
      }
    >
      {/* Top Bar */}
      <div className="relative z-20 flex items-center justify-between gap-4 border-b border-slate-800/80 bg-[#070B15]/80 px-5 py-3.5 backdrop-blur-md">
        <div>
          <p className="font-mono text-[11px] text-slate-400">
            Interactive 3D Security Topology
          </p>
          <h2 className="font-display text-sm font-semibold text-white">
            {mode.networkTitle}
          </h2>
        </div>

        <button
          type="button"
          onClick={() => setIsPaused((prev) => !prev)}
          disabled={reducedMotion}
          aria-label={isPaused ? 'Resume network visualization' : 'Pause network visualization'}
          className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-900/90 px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-slate-500 hover:text-white disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-cyan-400"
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

      {/* Layered 3D Sphere Artwork + Interactive Canvas */}
      <div
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="relative flex-1 cursor-crosshair overflow-hidden"
      >
        {!imageError && (
          <img
            src={PORTFOLIO_ASSETS.heroCyberCore}
            alt="3D architectural cybersecurity intelligence sphere with glowing orbital network filaments"
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-55 transition-opacity duration-500"
          />
        )}

        {/* Domain color tint overlay + readability scrim */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-colors duration-500"
          style={{
            background: `radial-gradient(circle at center, ${mode.accentHex}24 0%, rgba(6, 9, 17, 0.72) 75%)`,
          }}
        />

        <canvas
          ref={canvasRef}
          aria-label={`${mode.networkTitle} interactive security topology`}
          className="relative z-10 h-full min-h-[260px] w-full"
        />
      </div>

      {/* Mode Terminal / Architecture Telemetry Readout */}
      <div className="relative z-20 border-t border-slate-800/80 bg-[#070B15]/90 px-5 py-3.5 backdrop-blur-md">
        <div className="space-y-1 font-mono text-[11px] text-slate-300">
          {mode.terminalPreview.map((line) => (
            <p key={line} className="truncate">
              <span style={{ color: mode.accentHex }}>›</span> {line}
            </p>
          ))}
        </div>

        <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-800/70 pt-2.5 text-xs text-slate-400">
          <span>
            {hoveredNode
              ? `Inspecting node: ${hoveredNode}`
              : 'Move pointer across nodes to inspect connections'}
          </span>
          <span className="font-mono tabular-nums text-slate-400">
            {mode.networkNodes.length} nodes · {mode.shortTitle}
          </span>
        </div>
      </div>
    </div>
  );
}
