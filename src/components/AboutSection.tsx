import { useState } from 'react';
import { ArrowUpRight, GraduationCap, MapPin, Shield } from 'lucide-react';
import { JOURNEY_PATHS, PERSONAL_INFO, PROJECTS } from '../data/portfolio';
import { CareerMode } from '../types/portfolio';

interface AboutSectionProps {
  activeMode: CareerMode;
  onSelectProject: (projectId: string) => void;
}

export function AboutSection({ activeMode, onSelectProject }: AboutSectionProps) {
  const [selectedPathId, setSelectedPathId] = useState<string>(JOURNEY_PATHS[0].id);
  const selectedPath =
    JOURNEY_PATHS.find((p) => p.id === selectedPathId) ?? JOURNEY_PATHS[0];
  const connectedProjects = PROJECTS.filter((p) =>
    selectedPath.projectIds.includes(p.id),
  );

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-slate-800/70 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Narrative + Personal Identity Card */}
          <div className="lg:col-span-5">
            <p className="font-mono text-xs text-slate-400">01. About &amp; Technical Journey</p>
            <h2
              id="about-heading"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-white text-balance sm:text-4xl"
            >
              Beyond a Single Domain.
            </h2>

            <div className="mt-5 space-y-4 text-sm leading-relaxed text-slate-300 sm:text-base">
              <p>
                I am pursuing a B.Tech in Computer Science and Engineering with a
                specialization in Cyber Security and AI at GLA University (2024–2028).
              </p>
              <p>
                My journey is driven by curiosity about how digital systems are built, how
                vulnerabilities emerge, how threats can be investigated, and how secure
                engineering makes software more reliable.
              </p>
              <p>
                I believe cybersecurity should never be treated as an isolated add-on. The
                strongest engineering combines offensive awareness, defensive visibility,
                and security-conscious architecture from the start.
              </p>
            </div>

            {/* Clean Personal & Academic Identity Card */}
            <div className="mt-8 rounded-2xl border border-slate-800/90 bg-[#0A101D] p-6">
              <div className="flex items-start justify-between gap-4 border-b border-slate-800/80 pb-4">
                <div>
                  <h3 className="font-display text-lg font-semibold text-white">
                    {PERSONAL_INFO.name}
                  </h3>
                  <p className="mt-0.5 text-xs text-slate-400">
                    {PERSONAL_INFO.primaryHeadline}
                  </p>
                </div>
                <Shield
                  className="h-5 w-5 shrink-0"
                  style={{ color: activeMode.accentHex }}
                  aria-hidden="true"
                />
              </div>

              <dl className="mt-4 space-y-3 text-xs sm:text-sm">
                <div className="flex items-start justify-between gap-4">
                  <dt className="text-slate-400">University</dt>
                  <dd className="text-right font-medium text-slate-200">
                    {PERSONAL_INFO.education.institution}
                  </dd>
                </div>
                <div className="flex items-start justify-between gap-4">
                  <dt className="text-slate-400">Degree</dt>
                  <dd className="text-right font-medium text-slate-200">
                    {PERSONAL_INFO.education.degree}
                  </dd>
                </div>
                <div className="flex items-start justify-between gap-4">
                  <dt className="text-slate-400">Specialization</dt>
                  <dd className="text-right font-medium text-slate-200">
                    {PERSONAL_INFO.education.specialization}
                  </dd>
                </div>
                <div className="flex items-start justify-between gap-4">
                  <dt className="text-slate-400">Duration</dt>
                  <dd className="font-mono text-right text-slate-200 tabular-nums">
                    {PERSONAL_INFO.education.duration}
                  </dd>
                </div>
                <div className="flex items-start justify-between gap-4">
                  <dt className="text-slate-400">Base</dt>
                  <dd className="inline-flex items-center gap-1.5 text-right text-slate-200">
                    <MapPin className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                    <span>{PERSONAL_INFO.location}</span>
                  </dd>
                </div>
              </dl>

              <div className="mt-5 flex items-center gap-2 border-t border-slate-800/80 pt-4 text-xs text-slate-400">
                <GraduationCap className="h-4 w-4 text-slate-400" aria-hidden="true" />
                <span>
                  Focus: Offensive Security · Defensive DFIR · AI &amp; Secure Engineering
                </span>
              </div>
            </div>
          </div>

          {/* Right: 10-Path Interactive Technical Journey */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div className="rounded-2xl border border-slate-800/90 bg-[#0A101D] p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/80 pb-4">
                <div>
                  <h3 className="font-display text-lg font-semibold text-white">
                    Interactive Technical Journey
                  </h3>
                  <p className="mt-1 text-xs text-slate-400">
                    Select any discipline below to inspect related interests, tools, and projects.
                  </p>
                </div>
                <span className="font-mono text-xs text-slate-400 tabular-nums">
                  10 exploration paths
                </span>
              </div>

              <div
                role="tablist"
                aria-label="Technical journey paths"
                className="mt-5 flex flex-wrap gap-2"
              >
                {JOURNEY_PATHS.map((path) => {
                  const isSelected = path.id === selectedPath.id;
                  return (
                    <button
                      key={path.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => setSelectedPathId(path.id)}
                      className={`min-h-[38px] rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-cyan-400 ${
                        isSelected
                          ? 'border-transparent text-slate-950 font-semibold'
                          : 'border-slate-800 bg-slate-900/70 text-slate-300 hover:border-slate-700 hover:text-white'
                      }`}
                      style={
                        isSelected ? { backgroundColor: activeMode.accentHex } : undefined
                      }
                    >
                      {path.title}
                    </button>
                  );
                })}
              </div>

              {/* Selected Path Details */}
              <div className="mt-6 border-t border-slate-800/80 pt-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="font-display text-xl font-semibold text-white">
                    {selectedPath.title}
                  </h4>
                  <span className="font-mono text-xs text-slate-400">
                    {selectedPath.mode === 'red-team'
                      ? 'Offensive Track'
                      : selectedPath.mode === 'blue-team'
                        ? 'Defensive / DFIR Track'
                        : 'Engineering & AI Track'}
                  </span>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  {selectedPath.summary}
                </p>

                <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <p className="font-mono text-xs text-slate-400">Focus Areas</p>
                    <ul className="mt-2.5 space-y-1.5 text-sm text-slate-200">
                      {selectedPath.interests.map((interest) => (
                        <li key={interest} className="flex items-center gap-2">
                          <span
                            className="h-1 w-1 rounded-full bg-slate-400"
                            aria-hidden="true"
                          />
                          <span>{interest}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <p className="font-mono text-xs text-slate-400">
                      Technologies &amp; Exposure
                    </p>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-200">
                      {selectedPath.technologies.join(' · ')}
                    </p>
                  </div>
                </div>

                <div className="mt-6 border-t border-slate-800/80 pt-5">
                  <p className="font-mono text-xs text-slate-400">Connected Projects</p>
                  <div className="mt-3 flex flex-wrap gap-2.5">
                    {connectedProjects.map((project) => (
                      <button
                        key={project.id}
                        type="button"
                        onClick={() => onSelectProject(project.id)}
                        className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900/90 px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-slate-600 hover:text-white focus-visible:outline-2 focus-visible:outline-cyan-400"
                      >
                        <span>{project.name}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
