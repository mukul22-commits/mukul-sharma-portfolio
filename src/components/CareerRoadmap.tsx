import { useState } from 'react';
import { Info } from 'lucide-react';
import { ROADMAP_TRACKS } from '../data/portfolio';
import { CareerMode, CareerModeId } from '../types/portfolio';

interface CareerRoadmapProps {
  activeMode: CareerMode;
  onSelectMode: (modeId: CareerModeId) => void;
}

export function CareerRoadmap({ activeMode, onSelectMode }: CareerRoadmapProps) {
  const activeTrack =
    ROADMAP_TRACKS.find((t) => t.id === activeMode.id) ?? ROADMAP_TRACKS[0];
  const [selectedStageIndex, setSelectedStageIndex] = useState<number>(0);

  const clampedIndex = Math.min(
    selectedStageIndex,
    activeTrack.stages.length - 1,
  );
  const activeStage = activeTrack.stages[clampedIndex];

  return (
    <section
      id="roadmap"
      aria-labelledby="roadmap-heading"
      className="border-b border-slate-800/70 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono text-xs text-slate-400">
              09. Interactive Career &amp; Learning Roadmap
            </p>
            <h2
              id="roadmap-heading"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-white text-balance sm:text-4xl"
            >
              Structured Skill Progression Across Three Tracks
            </h2>
          </div>

          <div className="flex items-start gap-2 rounded-xl border border-slate-800 bg-[#0A101D] px-4 py-2.5 text-xs text-slate-300">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
            <span>
              Personal learning and career-interest roadmap — not a completed
              certification pathway.
            </span>
          </div>
        </div>

        {/* Track Selector */}
        <div
          role="tablist"
          aria-label="Career learning roadmap tracks"
          className="mt-8 flex flex-wrap gap-2"
        >
          {ROADMAP_TRACKS.map((track) => {
            const isSelected = track.id === activeTrack.id;
            return (
              <button
                key={track.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => {
                  onSelectMode(track.id);
                  setSelectedStageIndex(0);
                }}
                className={`min-h-[40px] rounded-xl border px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-cyan-400 ${
                  isSelected
                    ? 'border-transparent text-slate-950'
                    : 'border-slate-800 bg-[#0A101D] text-slate-300 hover:border-slate-700 hover:text-white'
                }`}
                style={
                  isSelected ? { backgroundColor: activeMode.accentHex } : undefined
                }
              >
                {track.title}
              </button>
            );
          })}
        </div>

        {/* Stages Stepper + Inspector */}
        <div className="mt-6 rounded-2xl border border-slate-800/90 bg-[#0A101D] p-6 sm:p-8">
          <div className="border-b border-slate-800/80 pb-4">
            <h3 className="font-display text-xl font-semibold text-white">
              {activeTrack.title}
            </h3>
            <p className="mt-1 text-xs text-slate-400 sm:text-sm">
              {activeTrack.subtitle}
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {activeTrack.stages.map((stage, idx) => {
              const isStageActive = idx === clampedIndex;
              return (
                <button
                  key={stage.stage}
                  type="button"
                  aria-pressed={isStageActive}
                  onClick={() => setSelectedStageIndex(idx)}
                  className={`flex min-h-[76px] flex-col justify-between rounded-xl border p-4 text-left transition-colors focus-visible:outline-2 focus-visible:outline-cyan-400 ${
                    isStageActive
                      ? 'bg-[#101A2F] text-white'
                      : 'border-slate-800 bg-slate-900/50 text-slate-300 hover:border-slate-700 hover:text-white'
                  }`}
                  style={
                    isStageActive
                      ? { borderColor: activeMode.accentHex }
                      : undefined
                  }
                >
                  <span
                    className="font-mono text-xs tabular-nums"
                    style={{
                      color: isStageActive ? activeMode.accentHex : '#64748B',
                    }}
                  >
                    Stage {stage.stage}
                  </span>
                  <span className="mt-1.5 font-display text-sm font-semibold text-white">
                    {stage.title}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-6 border-t border-slate-800/80 pt-5">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <p className="font-mono text-xs text-slate-400">
                  Stage {activeStage.stage} Focus
                </p>
                <h4 className="mt-1 font-display text-lg font-semibold text-white">
                  {activeStage.title}
                </h4>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-300">
                  {activeStage.focus}
                </p>
              </div>
              <div className="shrink-0">
                <p className="font-mono text-xs text-slate-400">Related Tools</p>
                <p className="mt-1.5 text-sm font-medium text-slate-200">
                  {activeStage.tools.join(' · ')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
