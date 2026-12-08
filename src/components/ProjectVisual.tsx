import { useState } from 'react';
import {
  Activity,
  Bot,
  FileSearch,
  KeyRound,
  Lock,
  Network,
  ShieldCheck,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { ProjectItem } from '../types/portfolio';

interface ProjectVisualProps {
  project: ProjectItem;
  accentHex: string;
  aspectClass?: string;
}

/**
 * Renders either the high-resolution 3D conceptual artwork (for flagship projects 01-04)
 * or a bespoke, domain-authentic interactive conceptual interface mockup for projects 05-13.
 * Clearly marks conceptual visuals so they are never mistaken for fabricated screenshots.
 */
export function ProjectVisual({
  project,
  accentHex,
  aspectClass = 'aspect-[16/10]',
}: ProjectVisualProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (project.visualVariant === 'image-cover' && project.coverImage && !imgFailed) {
    return (
      <div
        className={`group/img relative w-full overflow-hidden rounded-xl border border-slate-800/90 bg-[#060911] ${aspectClass}`}
      >
        <img
          src={project.coverImage}
          alt={project.coverAlt ?? `${project.name} conceptual visualization`}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover object-center transition-transform duration-500 group-hover/img:scale-[1.03]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060911]/85 via-transparent to-[#060911]/20"
        />
        <div className="pointer-events-none absolute right-3 bottom-2.5 font-mono text-[10px] tracking-wide text-slate-300/90">
          Conceptual 3D Visualization
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative flex w-full flex-col justify-between overflow-hidden rounded-xl border border-slate-800/90 bg-[#060A14] p-4 ${aspectClass}`}
    >
      {/* Subtle blueprint grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            'radial-gradient(circle at 80% 20%, rgba(56, 189, 248, 0.08), transparent 55%)',
        }}
      />

      {renderConceptualMockup(project, accentHex)}

      <div className="relative z-10 flex items-center justify-between gap-2 border-t border-slate-800/80 pt-2 font-mono text-[10px] text-slate-400">
        <span>Conceptual Interface Visual</span>
        <span className="tabular-nums text-slate-500">Project {project.number}</span>
      </div>
    </div>
  );
}

function renderConceptualMockup(project: ProjectItem, accentHex: string) {
  switch (project.visualVariant) {
    case 'athena-agents':
      return (
        <div className="relative z-10 flex flex-1 flex-col justify-center gap-3">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-cyan-300">
              <Bot className="h-3.5 w-3.5" aria-hidden="true" />
              Multi-Agent Coordinator
            </span>
            <span className="font-mono text-[10px] text-slate-400">3 agents</span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {['Planner', 'Research', 'Verifier'].map((role) => (
              <div
                key={role}
                className="rounded-lg border border-slate-800 bg-slate-900/90 p-2.5 text-center"
              >
                <p className="font-mono text-[10px] text-violet-300">{role}</p>
                <div className="mt-1.5 h-1 w-full rounded bg-slate-800">
                  <div
                    className="h-1 w-2/3 rounded"
                    style={{ backgroundColor: accentHex }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      );

    case 'bughunter-policy':
      return (
        <div className="relative z-10 flex flex-1 flex-col justify-center gap-2.5">
          <div className="flex items-center justify-between text-[11px]">
            <span className="inline-flex items-center gap-1.5 font-mono text-rose-300">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              Policy Guardrail Gate
            </span>
            <span className="font-mono text-[10px] text-amber-300">
              Early-Stage Spec
            </span>
          </div>
          <div className="grid grid-cols-2 gap-2 font-mono text-[10px]">
            <div className="rounded-lg border border-rose-500/30 bg-rose-950/20 p-2.5 text-slate-200">
              Scope Lock: Enforced
            </div>
            <div className="rounded-lg border border-slate-800 bg-slate-900/90 p-2.5 text-slate-200">
              Human Approval: Required
            </div>
            <div className="col-span-2 rounded-lg border border-slate-800 bg-slate-900/70 px-2.5 py-2 text-slate-400">
              Emergency Stop · Evidence Log · Zero Scope Expansion
            </div>
          </div>
        </div>
      );

    case 'ctf-workspace':
      return (
        <div className="relative z-10 flex flex-1 flex-col justify-center gap-2 font-mono text-[11px]">
          <div className="flex items-center gap-1.5 text-rose-300">
            <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
            <span>CTF Challenge Organizer</span>
          </div>
          <div className="space-y-1.5 rounded-lg border border-slate-800 bg-slate-950/90 p-3 text-[10px] text-slate-300">
            <p>Web Exploitation · Notes &amp; Payloads</p>
            <p>Binary / Forensics · Artifact Checklist</p>
            <p className="text-slate-500">Browser Extension Companion</p>
          </div>
        </div>
      );

    case 'bandit-ast':
      return (
        <div className="relative z-10 flex flex-1 flex-col justify-center gap-2 font-mono text-[10px]">
          <div className="flex items-center justify-between text-rose-300">
            <span>Flask SAST · Bandit Inspection</span>
            <span className="text-slate-400">Remediated</span>
          </div>
          <div className="space-y-1.5 rounded-lg border border-slate-800 bg-slate-950 p-3 text-slate-300">
            <p className="text-rose-300">- finding: unsafe Flask config</p>
            <p className="text-emerald-300">+ patch: hardened route &amp; validation</p>
            <p className="text-slate-500">$ bandit -r app/ --severity-level medium</p>
          </div>
        </div>
      );

    case 'scapy-packets':
      return (
        <div className="relative z-10 flex flex-1 flex-col justify-center gap-2 font-mono text-[10px]">
          <div className="flex items-center gap-1.5 text-sky-300">
            <Network className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Scapy Packet Capture Flow</span>
          </div>
          <div className="space-y-1 rounded-lg border border-slate-800 bg-slate-950 p-3 text-slate-300">
            <p>TCP · Header Dissection · Port Analysis</p>
            <p>UDP / ICMP · Flow Observation</p>
            <p className="text-slate-500">scapy.sniff(prn=inspect_packet)</p>
          </div>
        </div>
      );

    case 'sarathi-core':
      return (
        <div className="relative z-10 flex flex-1 flex-col justify-center gap-2.5">
          <div className="flex items-center justify-between font-mono text-[11px] text-violet-300">
            <span className="inline-flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              SĀRATHI Companion Concept
            </span>
          </div>
          <div className="rounded-lg border border-violet-500/25 bg-violet-950/15 p-3 text-[11px] text-slate-300">
            Cloud AI Architecture · Permission-Aware Tasks · Cross-Platform Direction
          </div>
        </div>
      );

    case 'briefready-diff':
      return (
        <div className="relative z-10 flex flex-1 flex-col justify-center gap-2 font-mono text-[10px]">
          <div className="flex items-center gap-1.5 text-cyan-300">
            <FileSearch className="h-3.5 w-3.5" aria-hidden="true" />
            <span>BriefReady · Requirement Analyzer</span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-lg border border-slate-800 bg-slate-900/90 p-2.5 text-slate-300">
              Inconsistency Check
            </div>
            <div className="rounded-lg border border-slate-800 bg-slate-900/90 p-2.5 text-slate-300">
              Structured Brief
            </div>
          </div>
        </div>
      );

    case 'image-cipher':
      return (
        <div className="relative z-10 flex flex-1 flex-col justify-center gap-2 font-mono text-[10px]">
          <div className="flex items-center gap-1.5 text-cyan-300">
            <Lock className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Image Buffer Transformation</span>
          </div>
          <div className="grid grid-cols-4 gap-1.5">
            {['0x8F', '0x4A', '0xC2', '0x19'].map((byte) => (
              <div
                key={byte}
                className="rounded border border-slate-800 bg-slate-900/90 py-2 text-center text-slate-300 tabular-nums"
              >
                {byte}
              </div>
            ))}
          </div>
        </div>
      );

    case 'password-entropy':
      return (
        <div className="relative z-10 flex flex-1 flex-col justify-center gap-2.5 font-mono text-[10px]">
          <div className="flex items-center justify-between text-sky-300">
            <span className="inline-flex items-center gap-1.5">
              <KeyRound className="h-3.5 w-3.5" aria-hidden="true" />
              Local Heuristic Evaluator
            </span>
            <Activity className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
          </div>
          <div className="space-y-1.5 rounded-lg border border-slate-800 bg-slate-950 p-3 text-slate-300">
            <div className="h-1.5 w-full overflow-hidden rounded bg-slate-800">
              <div className="h-full w-3/4 rounded bg-cyan-400" />
            </div>
            <p className="text-slate-400">
              Composition · Pattern Check · Entropy Awareness
            </p>
          </div>
        </div>
      );

    default:
      return null;
  }
}
