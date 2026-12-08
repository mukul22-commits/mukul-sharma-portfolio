import { ArrowRight, ArrowUpRight, Cpu, ShieldAlert, ShieldCheck } from 'lucide-react';
import { CAREER_MODES, DOMAIN_PATHWAYS, PROJECTS } from '../data/portfolio';
import { CareerModeId } from '../types/portfolio';

interface CybersecurityExplorerProps {
  activeModeId: CareerModeId;
  onSelectMode: (modeId: CareerModeId) => void;
  onSelectProject: (projectId: string) => void;
}

const PATH_ICONS = {
  'red-team': ShieldAlert,
  'blue-team': ShieldCheck,
  engineer: Cpu,
};

export function CybersecurityExplorer({
  activeModeId,
  onSelectMode,
  onSelectProject,
}: CybersecurityExplorerProps) {
  const activePathway =
    DOMAIN_PATHWAYS.find((p) => p.id === activeModeId) ?? DOMAIN_PATHWAYS[0];
  const activeMode =
    CAREER_MODES.find((m) => m.id === activeModeId) ?? CAREER_MODES[0];
  const relatedProjects = PROJECTS.filter((project) =>
    activePathway.relatedProjectIds.includes(project.id),
  );

  return (
    <section
      id="cybersecurity"
      aria-labelledby="cybersecurity-heading"
      className="border-b border-slate-800/70 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono text-xs text-slate-400">
              02. Complete Cybersecurity Domain Explorer
            </p>
            <h2
              id="cybersecurity-heading"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-white text-balance sm:text-4xl"
            >
              Three Equal Pillars Across Offense, Defense &amp; Engineering
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-relaxed text-slate-400">
            Select a career pathway below to inspect areas of interest, technical tooling,
            explanatory architecture, and practical projects.
          </p>
        </div>

        {/* Three Pathway Selector Tabs */}
        <div
          role="tablist"
          aria-label="Cybersecurity pathways"
          className="mt-8 grid grid-cols-1 gap-3 md:grid-cols-3"
        >
          {DOMAIN_PATHWAYS.map((pathway) => {
            const modeMeta =
              CAREER_MODES.find((m) => m.id === pathway.id) ?? CAREER_MODES[0];
            const Icon = PATH_ICONS[pathway.id];
            const isSelected = pathway.id === activePathway.id;

            return (
              <button
                key={pathway.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => onSelectMode(pathway.id)}
                className={`flex min-h-[56px] items-center justify-between gap-3 rounded-xl border px-4 py-3.5 text-left transition-all duration-150 focus-visible:outline-2 focus-visible:outline-cyan-400 ${
                  isSelected
                    ? 'bg-[#0E1628] text-white'
                    : 'border-slate-800/90 bg-[#0A101D] text-slate-300 hover:border-slate-700 hover:text-white'
                }`}
                style={
                  isSelected ? { borderColor: modeMeta.accentHex } : undefined
                }
              >
                <div className="flex items-center gap-3 min-w-0">
                  <Icon
                    className="h-5 w-5 shrink-0"
                    style={{ color: isSelected ? modeMeta.accentHex : '#94A3B8' }}
                    aria-hidden="true"
                  />
                  <span className="truncate font-display text-sm font-semibold">
                    {pathway.label}
                  </span>
                </div>
                <span className="font-mono text-xs text-slate-400 shrink-0 tabular-nums">
                  {pathway.relatedProjectIds.length} projects
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Pathway Deep View */}
        <div className="mt-6 rounded-2xl border border-slate-800/90 bg-[#0A101D] p-6 sm:p-8">
          <div className="border-b border-slate-800/80 pb-6">
            <p
              className="font-mono text-xs font-medium"
              style={{ color: activeMode.accentHex }}
            >
              {activePathway.label}
            </p>
            <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-white text-balance sm:text-3xl">
              {activePathway.headline}
            </h3>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-base">
              {activePathway.description}
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Areas of Interest */}
            <div className="lg:col-span-5">
              <h4 className="font-mono text-xs font-medium text-slate-400">
                Areas of Interest &amp; Exploration
              </h4>
              <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {activePathway.areasOfInterest.map((area) => (
                  <li
                    key={area}
                    className="flex items-center gap-2 text-xs text-slate-200 sm:text-sm"
                  >
                    <span
                      className="h-1.5 w-1.5 shrink-0 rounded-full"
                      style={{ backgroundColor: activeMode.accentHex }}
                      aria-hidden="true"
                    />
                    <span>{area}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Technologies & Related Projects */}
            <div className="space-y-6 lg:col-span-7">
              <div>
                <h4 className="font-mono text-xs font-medium text-slate-400">
                  Technologies &amp; Tools
                </h4>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-200">
                  {activePathway.technologies.join(' · ')}
                </p>
              </div>

              <div>
                <h4 className="font-mono text-xs font-medium text-slate-400">
                  Related Projects
                </h4>
                <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {relatedProjects.map((project) => (
                    <button
                      key={project.id}
                      type="button"
                      onClick={() => onSelectProject(project.id)}
                      className="flex min-h-[44px] flex-col items-start justify-between rounded-xl border border-slate-800 bg-slate-900/60 p-3.5 text-left transition-colors hover:border-slate-600 hover:bg-slate-900 focus-visible:outline-2 focus-visible:outline-cyan-400"
                    >
                      <div className="flex w-full items-center justify-between gap-2">
                        <span className="font-display text-sm font-semibold text-white">
                          {project.name}
                        </span>
                        <ArrowUpRight
                          className="h-4 w-4 shrink-0 text-slate-400"
                          aria-hidden="true"
                        />
                      </div>
                      <span className="mt-1 text-xs text-slate-400">
                        {project.status}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Blue Team Explanatory Security Investigation Workflow */}
          {activePathway.workflowSteps && (
            <div className="mt-8 border-t border-slate-800/80 pt-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h4 className="font-display text-base font-semibold text-white">
                  {activePathway.workflowTitle}
                </h4>
                <span className="text-xs text-slate-400">
                  Explanatory DFIR Pipeline
                </span>
              </div>
              {activePathway.workflowNote && (
                <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                  {activePathway.workflowNote}
                </p>
              )}

              <ol className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-3 lg:grid-cols-6">
                {activePathway.workflowSteps.map((step, index) => (
                  <li
                    key={step}
                    className="flex items-center justify-between gap-2 rounded-lg border border-slate-800 bg-slate-900/70 px-3 py-2.5 text-xs font-medium text-slate-200"
                  >
                    <div className="flex items-center gap-2">
                      <span
                        className="font-mono text-[11px] tabular-nums"
                        style={{ color: activeMode.accentHex }}
                      >
                        0{index + 1}
                      </span>
                      <span>{step}</span>
                    </div>
                    {index < activePathway.workflowSteps!.length - 1 && (
                      <ArrowRight
                        className="hidden h-3.5 w-3.5 shrink-0 text-slate-500 lg:block"
                        aria-hidden="true"
                      />
                    )}
                  </li>
                ))}
              </ol>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
