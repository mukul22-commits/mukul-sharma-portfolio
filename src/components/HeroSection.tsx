import { ArrowRight, Command, FileDown, Mail, MapPin } from 'lucide-react';
import { PERSONAL_INFO, PORTFOLIO_CONFIG, PROJECTS } from '../data/portfolio';
import { CareerMode, CareerModeId } from '../types/portfolio';
import { CareerModeSwitcher } from './CareerModeSwitcher';
import { HeroNetworkCanvas } from './HeroNetworkCanvas';

interface HeroSectionProps {
  activeMode: CareerMode;
  onSelectMode: (modeId: CareerModeId) => void;
  onExploreDomain: (sectionId: string) => void;
  onOpenResume: () => void;
  onOpenCommandPalette: () => void;
  onSelectProject: (projectId: string) => void;
  reducedMotion: boolean;
}

export function HeroSection({
  activeMode,
  onSelectMode,
  onExploreDomain,
  onOpenResume,
  onOpenCommandPalette,
  onSelectProject,
  reducedMotion,
}: HeroSectionProps) {
  const modeProjects = PROJECTS.filter((p) =>
    activeMode.featuredProjectIds.includes(p.id),
  );

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-slate-800/70 pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24"
    >
      {/* Subtle ambient backdrop shifted by active mode */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-0 h-96 w-96 rounded-full opacity-20 blur-3xl transition-colors duration-500"
        style={{ backgroundColor: activeMode.accentHex }}
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Primary Identity & Mode Controls */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-slate-400">
                <span className="font-mono tracking-wider text-slate-300">
                  Cybersecurity · AI · Software Engineering
                </span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                  {PERSONAL_INFO.shortLocation}
                </span>
                {PORTFOLIO_CONFIG.availability.showNotice && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="text-slate-300">
                      {PORTFOLIO_CONFIG.availability.label}
                    </span>
                  </>
                )}
              </div>

              <p className="mt-5 font-display text-lg font-semibold tracking-tight text-slate-200 sm:text-xl">
                {PERSONAL_INFO.name}{' '}
                <span className="font-normal text-slate-400">
                  — {PERSONAL_INFO.primaryHeadline}
                </span>
              </p>

              <h1
                id="hero-heading"
                className="mt-3 max-w-3xl font-display text-3xl font-bold tracking-tight text-white text-balance sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1]"
              >
                {PERSONAL_INFO.heroHeadline}
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300">
                {activeMode.description}
              </p>

              {/* Primary & Secondary CTAs */}
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onExploreDomain(activeMode.targetSection)}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold text-slate-950 transition-transform duration-150 hover:brightness-110 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  style={{ backgroundColor: activeMode.accentHex }}
                >
                  <span>{activeMode.ctaLabel}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={onOpenResume}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-700 bg-slate-900/80 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:border-slate-500 hover:bg-slate-800 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
                >
                  <FileDown className="h-4 w-4" aria-hidden="true" />
                  <span>Download Resume</span>
                </button>

                <button
                  type="button"
                  onClick={() => onExploreDomain('contact')}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-800 bg-transparent px-4 py-2.5 text-sm font-medium text-slate-300 transition-colors hover:border-slate-700 hover:text-white whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Contact Me</span>
                </button>

                <button
                  type="button"
                  onClick={onOpenCommandPalette}
                  aria-label="Open command palette (Ctrl+K)"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-800/90 bg-[#0A101D] px-3.5 py-2.5 font-mono text-xs text-slate-300 transition-colors hover:border-slate-600 hover:text-white whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
                >
                  <Command className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Ctrl+K</span>
                </button>
              </div>
            </div>

            {/* Interactive Three-Mode Selector */}
            <div className="mt-10">
              <div className="mb-3 flex items-center justify-between text-xs text-slate-400">
                <span>Select Identity Focus</span>
                <span className="font-mono text-slate-500">
                  Syncs visualization, skills &amp; project highlights
                </span>
              </div>
              <CareerModeSwitcher
                activeModeId={activeMode.id}
                onSelectMode={onSelectMode}
              />
            </div>
          </div>

          {/* Right Column: Dynamic Cybersecurity Network Topology */}
          <div className="flex flex-col justify-between gap-4 lg:col-span-5">
            <HeroNetworkCanvas mode={activeMode} reducedMotion={reducedMotion} />

            {/* Mode-linked Highlight Strip */}
            <div className="rounded-xl border border-slate-800/90 bg-[#0A101D]/85 p-4">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-slate-300">
                  Active Focus · {activeMode.title}
                </span>
                <span className="font-mono text-slate-400 tabular-nums">
                  {modeProjects.length} connected projects
                </span>
              </div>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {modeProjects.map((project) => (
                  <button
                    key={project.id}
                    type="button"
                    onClick={() => onSelectProject(project.id)}
                    className="min-h-[36px] rounded-lg border border-slate-800 bg-slate-900/90 px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-slate-600 hover:text-white focus-visible:outline-2 focus-visible:outline-cyan-400"
                  >
                    {project.name}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
