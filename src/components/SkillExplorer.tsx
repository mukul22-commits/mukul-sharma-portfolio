import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS, SKILL_GROUPS } from '../data/portfolio';
import { CareerMode } from '../types/portfolio';

interface SkillExplorerProps {
  activeMode: CareerMode;
  onSelectSkillForProjects: (skillName: string) => void;
  onOpenProjectById: (projectId: string) => void;
}

export function SkillExplorer({
  activeMode,
  onSelectSkillForProjects,
  onOpenProjectById,
}: SkillExplorerProps) {
  const [selectedGroupId, setSelectedGroupId] = useState<string>(SKILL_GROUPS[0].id);
  const [selectedSkillName, setSelectedSkillName] = useState<string>(
    SKILL_GROUPS[0].skills[0].name,
  );

  const activeGroup =
    SKILL_GROUPS.find((g) => g.id === selectedGroupId) ?? SKILL_GROUPS[0];
  const activeSkill =
    activeGroup.skills.find((s) => s.name === selectedSkillName) ??
    activeGroup.skills[0];

  const connectedProjects = PROJECTS.filter((p) =>
    activeSkill.relatedProjectIds.includes(p.id),
  );

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-b border-slate-800/70 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono text-xs text-slate-400">
              05. Technical Skills Explorer
            </p>
            <h2
              id="skills-heading"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-white text-balance sm:text-4xl"
            >
              Tools, Languages &amp; Practical Exposure
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-relaxed text-slate-400">
            Organized by practical application across projects, labs, and internships.
            Click any skill to inspect connected projects.
          </p>
        </div>

        {/* Category Tabs */}
        <div
          role="tablist"
          aria-label="Skill categories"
          className="mt-8 flex flex-wrap gap-2"
        >
          {SKILL_GROUPS.map((group) => {
            const isActive = group.id === activeGroup.id;
            return (
              <button
                key={group.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  setSelectedGroupId(group.id);
                  setSelectedSkillName(group.skills[0].name);
                }}
                className={`min-h-[40px] rounded-xl border px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-cyan-400 ${
                  isActive
                    ? 'border-transparent text-slate-950'
                    : 'border-slate-800 bg-[#0A101D] text-slate-300 hover:border-slate-700 hover:text-white'
                }`}
                style={
                  isActive ? { backgroundColor: activeMode.accentHex } : undefined
                }
              >
                {group.title}
              </button>
            );
          })}
        </div>

        {/* Skill Map & Connected Projects */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="rounded-2xl border border-slate-800/90 bg-[#0A101D] p-6 lg:col-span-7">
            <h3 className="font-display text-lg font-semibold text-white">
              {activeGroup.title}
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-slate-400 sm:text-sm">
              {activeGroup.description}
            </p>

            <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {activeGroup.skills.map((skill) => {
                const isSelected = skill.name === activeSkill.name;
                const isModeHighlighted = activeMode.highlightedSkills.some(
                  (h) => h.toLowerCase() === skill.name.toLowerCase(),
                );

                return (
                  <button
                    key={skill.name}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSelectedSkillName(skill.name)}
                    className={`flex min-h-[44px] items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left text-xs font-medium transition-colors sm:text-sm focus-visible:outline-2 focus-visible:outline-cyan-400 ${
                      isSelected
                        ? 'bg-[#101A2F] text-white'
                        : 'border-slate-800 bg-slate-900/50 text-slate-200 hover:border-slate-700 hover:text-white'
                    }`}
                    style={
                      isSelected
                        ? { borderColor: activeMode.accentHex }
                        : isModeHighlighted
                          ? { borderColor: `${activeMode.accentHex}44` }
                          : undefined
                    }
                  >
                    <span>{skill.name}</span>
                    <span className="font-mono text-[11px] text-slate-400 tabular-nums">
                      {skill.relatedProjectIds.length} proj
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Connected Projects Panel */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-800/90 bg-[#0A101D] p-6 lg:col-span-5">
            <div>
              <p className="font-mono text-xs text-slate-400">Skill Connection</p>
              <h3 className="mt-1.5 font-display text-xl font-semibold text-white">
                {activeSkill.name}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-400">
                Projects applying or exploring {activeSkill.name}:
              </p>

              <div className="mt-4 space-y-2.5">
                {connectedProjects.map((project) => (
                  <button
                    key={project.id}
                    type="button"
                    onClick={() => onOpenProjectById(project.id)}
                    className="flex min-h-[48px] w-full items-center justify-between gap-3 rounded-xl border border-slate-800 bg-slate-900/60 px-4 py-3 text-left transition-colors hover:border-slate-600 hover:bg-slate-900 focus-visible:outline-2 focus-visible:outline-cyan-400"
                  >
                    <div className="min-w-0">
                      <p className="truncate font-display text-sm font-semibold text-white">
                        {project.name}
                      </p>
                      <p className="truncate text-xs text-slate-400">
                        {project.category}
                      </p>
                    </div>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 text-slate-400"
                      aria-hidden="true"
                    />
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6 border-t border-slate-800/80 pt-4">
              <button
                type="button"
                onClick={() => onSelectSkillForProjects(activeSkill.name)}
                className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:border-slate-500 hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-cyan-400"
              >
                <span>Filter Project Directory by {activeSkill.name}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
