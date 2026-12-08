import { useEffect, useState } from 'react';
import { ArrowRight, Info } from 'lucide-react';
import { ARCHITECTURE_PIPELINES, PROJECTS } from '../data/portfolio';
import { CareerMode } from '../types/portfolio';
import { ProjectVisual } from './ProjectVisual';

interface ArchitectureLabProps {
  activeMode: CareerMode;
  selectedArchitectureId: string;
  onSelectArchitectureId: (id: string) => void;
}

export function ArchitectureLab({
  activeMode,
  selectedArchitectureId,
  onSelectArchitectureId,
}: ArchitectureLabProps) {
  const activePipeline =
    ARCHITECTURE_PIPELINES.find((p) => p.id === selectedArchitectureId) ??
    ARCHITECTURE_PIPELINES[0];
  const [selectedStageId, setSelectedStageId] = useState<string>(
    activePipeline.stages[0].id,
  );

  useEffect(() => {
    setSelectedStageId(activePipeline.stages[0].id);
  }, [activePipeline]);

  const activeStage =
    activePipeline.stages.find((s) => s.id === selectedStageId) ??
    activePipeline.stages[0];

  const linkedProject = PROJECTS.find((p) => p.id === activePipeline.projectId);

  return (
    <section
      id="architecture-lab"
      aria-labelledby="architecture-lab-heading"
      className="border-b border-slate-800/70 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono text-xs text-slate-400">
              04. Interactive Project Architecture Lab
            </p>
            <h2
              id="architecture-lab-heading"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-white text-balance sm:text-4xl"
            >
              System Pipelines &amp; Security Boundaries
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-relaxed text-slate-400">
            Select a system blueprint and click any stage node to inspect data flow,
            verification controls, and honest conceptual scope.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Select project architecture"
          className="mt-8 flex flex-wrap gap-2"
        >
          {ARCHITECTURE_PIPELINES.map((pipeline) => {
            const isSelected = pipeline.id === activePipeline.id;
            return (
              <button
                key={pipeline.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => onSelectArchitectureId(pipeline.id)}
                className={`min-h-[40px] rounded-xl border px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-cyan-400 ${
                  isSelected
                    ? 'border-transparent text-slate-950'
                    : 'border-slate-800 bg-[#0A101D] text-slate-300 hover:border-slate-700 hover:text-white'
                }`}
                style={
                  isSelected ? { backgroundColor: activeMode.accentHex } : undefined
                }
              >
                {pipeline.projectName}
              </button>
            );
          })}
        </div>

        <div className="mt-6 rounded-2xl border border-slate-800/90 bg-[#0A101D] p-6 sm:p-8">
          <div className="grid grid-cols-1 items-center gap-6 border-b border-slate-800/80 pb-6 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <h3 className="font-display text-2xl font-semibold text-white">
                {activePipeline.projectName}
              </h3>
              <p className="mt-1.5 text-xs text-slate-300 sm:text-sm">
                {activePipeline.subtitle}
              </p>
              <div className="mt-3 flex items-start gap-2 text-xs text-slate-400">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                <span>{activePipeline.honestyDisclaimer}</span>
              </div>
            </div>

            {linkedProject && (
              <div className="lg:col-span-4">
                <ProjectVisual
                  project={linkedProject}
                  accentHex={activeMode.accentHex}
                  aspectClass="aspect-[16/9]"
                />
              </div>
            )}
          </div>

          {/* Interactive Flow Nodes */}
          <div
            className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-6"
          >
            {activePipeline.stages.map((stage, idx) => {
              const isStageActive = stage.id === activeStage.id;
              return (
                <div key={stage.id} className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedStageId(stage.id)}
                    aria-pressed={isStageActive}
                    className={`flex min-h-[82px] w-full flex-col justify-between rounded-xl border p-3.5 text-left transition-all duration-150 focus-visible:outline-2 focus-visible:outline-cyan-400 ${
                      isStageActive
                        ? 'bg-[#101A2F] text-white'
                        : 'border-slate-800 bg-slate-900/60 text-slate-300 hover:border-slate-700 hover:text-white'
                    }`}
                    style={
                      isStageActive
                        ? { borderColor: activeMode.accentHex }
                        : undefined
                    }
                  >
                    <span
                      className="font-mono text-[11px] tabular-nums"
                      style={{
                        color: isStageActive ? activeMode.accentHex : '#64748B',
                      }}
                    >
                      0{idx + 1}
                    </span>
                    <span className="mt-1 font-display text-xs font-semibold leading-snug text-white">
                      {stage.label}
                    </span>
                  </button>
                  {idx < activePipeline.stages.length - 1 && (
                    <ArrowRight
                      className="hidden h-4 w-4 shrink-0 text-slate-600 lg:block"
                      aria-hidden="true"
                    />
                  )}
                </div>
              );
            })}
          </div>

          {/* Stage Detail Panel */}
          <div className="mt-6 border-t border-slate-800/80 pt-6">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <p className="font-mono text-xs text-slate-400">
                  Selected Stage · {activeStage.role}
                </p>
                <h4 className="mt-1.5 font-display text-lg font-semibold text-white">
                  {activeStage.label}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  {activeStage.details}
                </p>
              </div>
              <div className="lg:col-span-4">
                <p className="font-mono text-xs text-slate-400">
                  Controls &amp; Technologies
                </p>
                <ul className="mt-2.5 space-y-1.5 text-sm text-slate-200">
                  {activeStage.controls.map((control) => (
                    <li key={control} className="flex items-center gap-2">
                      <span
                        className="h-1.5 w-1.5 rounded-full"
                        style={{ backgroundColor: activeMode.accentHex }}
                        aria-hidden="true"
                      />
                      <span>{control}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
