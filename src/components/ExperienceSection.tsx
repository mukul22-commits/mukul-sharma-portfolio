import { useState } from 'react';
import { ArrowUpRight, Briefcase, Calendar } from 'lucide-react';
import { EXPERIENCES, PROJECTS } from '../data/portfolio';
import { CareerMode } from '../types/portfolio';
import { ProjectVisual } from './ProjectVisual';

interface ExperienceSectionProps {
  activeMode: CareerMode;
  onOpenProjectById: (projectId: string) => void;
}

export function ExperienceSection({
  activeMode,
  onOpenProjectById,
}: ExperienceSectionProps) {
  const [selectedExpId, setSelectedExpId] = useState<string>(EXPERIENCES[0].id);

  const activeExp =
    EXPERIENCES.find((e) => e.id === selectedExpId) ?? EXPERIENCES[0];
  const linkedProjects = PROJECTS.filter((p) =>
    activeExp.relatedProjectIds.includes(p.id),
  );
  const leadProject = linkedProjects[0];

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-b border-slate-800/70 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono text-xs text-slate-400">
              07. Professional Experience
            </p>
            <h2
              id="experience-heading"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-white text-balance sm:text-4xl"
            >
              Internships &amp; Applied Security Work
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-relaxed text-slate-400">
            Hands-on internship roles across threat intelligence, network security,
            application code review, and responsive frontend development.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            {EXPERIENCES.map((exp, index) => {
              const isSelected = exp.id === selectedExpId;
              const isModeMatch = exp.domain === activeMode.id;

              return (
                <div key={exp.id} className="relative pl-7">
                  {index < EXPERIENCES.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="absolute top-6 bottom-0 left-[9px] w-px bg-slate-800"
                    />
                  )}
                  <span
                    aria-hidden="true"
                    className="absolute top-5 left-0 h-5 w-5 rounded-full border-2 bg-[#060911] transition-colors"
                    style={{
                      borderColor: isSelected
                        ? activeMode.accentHex
                        : isModeMatch
                          ? `${activeMode.accentHex}88`
                          : '#334155',
                    }}
                  />

                  <button
                    type="button"
                    onClick={() => setSelectedExpId(exp.id)}
                    aria-expanded={isSelected}
                    className={`w-full rounded-2xl border p-5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-cyan-400 ${
                      isSelected
                        ? 'bg-[#0E1628] text-white'
                        : 'border-slate-800/90 bg-[#0A101D] text-slate-300 hover:border-slate-700'
                    }`}
                    style={
                      isSelected
                        ? { borderColor: activeMode.accentHex }
                        : undefined
                    }
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-display text-lg font-semibold text-white">
                        {exp.organization}
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-400 tabular-nums">
                        <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                        {exp.duration}
                      </span>
                    </div>

                    <div className="mt-1 flex flex-wrap items-center justify-between gap-2">
                      <p
                        className="text-xs font-semibold sm:text-sm"
                        style={{ color: activeMode.accentHex }}
                      >
                        {exp.role}
                      </p>
                      <span className="font-mono text-[11px] text-slate-400">
                        {exp.visualCaption}
                      </span>
                    </div>

                    <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                      {exp.summary}
                    </p>
                  </button>
                </div>
              );
            })}
          </div>

          {/* Sticky Visual Role Breakdown Panel */}
          <div className="lg:col-span-5">
            <div className="sticky top-20 space-y-5 rounded-2xl border border-slate-800/90 bg-[#0A101D] p-6 sm:p-7">
              <div className="flex items-center justify-between gap-3 border-b border-slate-800/80 pb-4">
                <div>
                  <p className="font-mono text-xs text-slate-400">
                    Role Breakdown
                  </p>
                  <h3 className="mt-1 font-display text-xl font-semibold text-white">
                    {activeExp.organization}
                  </h3>
                  <p className="mt-0.5 text-xs text-slate-400">
                    {activeExp.role} · {activeExp.duration}
                  </p>
                </div>
                <Briefcase
                  className="h-5 w-5 shrink-0 text-slate-400"
                  aria-hidden="true"
                />
              </div>

              {leadProject && (
                <ProjectVisual
                  project={leadProject}
                  accentHex={activeMode.accentHex}
                  aspectClass="aspect-[16/9]"
                />
              )}

              <div>
                <h4 className="font-mono text-xs text-slate-400">
                  Responsibilities &amp; Work
                </h4>
                <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-slate-200">
                  {activeExp.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                        style={{ backgroundColor: activeMode.accentHex }}
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {linkedProjects.length > 0 && (
                <div className="border-t border-slate-800/80 pt-5">
                  <h4 className="font-mono text-xs text-slate-400">
                    Related Projects
                  </h4>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {linkedProjects.map((project) => (
                      <button
                        key={project.id}
                        type="button"
                        onClick={() => onOpenProjectById(project.id)}
                        className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900/80 px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-slate-600 hover:text-white focus-visible:outline-2 focus-visible:outline-cyan-400"
                      >
                        <span>{project.name}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
