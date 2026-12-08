import { useMemo } from 'react';
import { ArrowUpRight, ExternalLink, Layers } from 'lucide-react';
import { PROJECT_FILTERS, PROJECTS } from '../data/portfolio';
import { CareerMode, ProjectCategory, ProjectItem } from '../types/portfolio';
import { isSafeExternalUrl } from '../utils/security';
import { ProjectCategoryTabs } from './ProjectCategoryTabs';
import { ProjectSearch } from './ProjectSearch';
import { ProjectVisual } from './ProjectVisual';

interface ProjectsSectionProps {
  activeCategory: ProjectCategory;
  onSelectCategory: (category: ProjectCategory) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  activeMode: CareerMode;
  highlightedSkill: string | null;
  onClearSkillHighlight: () => void;
  onOpenProject: (project: ProjectItem) => void;
  onInspectArchitecture: (architectureId: string) => void;
}

export function ProjectsSection({
  activeCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  activeMode,
  highlightedSkill,
  onClearSkillHighlight,
  onOpenProject,
  onInspectArchitecture,
}: ProjectsSectionProps) {
  const categoryCounts = useMemo(() => {
    const counts = {} as Record<ProjectCategory, number>;
    PROJECT_FILTERS.forEach((cat) => {
      if (cat === 'All Projects') {
        counts[cat] = PROJECTS.length;
      } else {
        counts[cat] = PROJECTS.filter((p) =>
          p.filterCategories.includes(cat),
        ).length;
      }
    });
    return counts;
  }, []);

  const filteredProjects = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    return PROJECTS.filter((project) => {
      const matchesCategory =
        activeCategory === 'All Projects' ||
        project.filterCategories.includes(activeCategory);

      if (!matchesCategory) return false;

      if (highlightedSkill) {
        const skillMatch =
          project.technologies.some((t) =>
            t.toLowerCase().includes(highlightedSkill.toLowerCase()),
          ) ||
          project.engineeringAreas.some((a) =>
            a.toLowerCase().includes(highlightedSkill.toLowerCase()),
          ) ||
          project.fullDescription
            .toLowerCase()
            .includes(highlightedSkill.toLowerCase());
        if (!skillMatch) return false;
      }

      if (!normalizedQuery) return true;

      return (
        project.name.toLowerCase().includes(normalizedQuery) ||
        project.category.toLowerCase().includes(normalizedQuery) ||
        project.shortDescription.toLowerCase().includes(normalizedQuery) ||
        project.technologies.some((tech) =>
          tech.toLowerCase().includes(normalizedQuery),
        ) ||
        project.engineeringAreas.some((area) =>
          area.toLowerCase().includes(normalizedQuery),
        )
      );
    });
  }, [activeCategory, searchQuery, highlightedSkill]);

  const isEditorialBento =
    activeCategory === 'All Projects' &&
    !searchQuery.trim() &&
    !highlightedSkill;

  const getSpanClass = (project: ProjectItem): string => {
    if (!isEditorialBento) return 'md:col-span-6 lg:col-span-4';
    if (project.id === 'vyom-os') return 'md:col-span-12 lg:col-span-7';
    if (project.id === 'cyberintelx') return 'md:col-span-12 lg:col-span-5';
    if (project.featuredLayout === 'wide') return 'md:col-span-6 lg:col-span-6';
    return 'md:col-span-6 lg:col-span-4';
  };

  const getAspectClass = (project: ProjectItem): string => {
    if (!isEditorialBento) return 'aspect-[16/10]';
    if (project.id === 'vyom-os') return 'aspect-[16/9]';
    if (project.id === 'cyberintelx') return 'aspect-[16/10] lg:aspect-[4/3]';
    if (project.featuredLayout === 'wide') return 'aspect-[16/10]';
    return 'aspect-[16/10]';
  };

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-b border-slate-800/70 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono text-xs text-slate-400">
              03. Visual Project Gallery
            </p>
            <h2
              id="projects-heading"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-white text-balance sm:text-4xl"
            >
              Security Platforms, Forensics Tools &amp; AI Environments
            </h2>
          </div>

          <ProjectSearch
            query={searchQuery}
            onQueryChange={onSearchChange}
            totalResults={filteredProjects.length}
          />
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <ProjectCategoryTabs
            activeCategory={activeCategory}
            onSelectCategory={onSelectCategory}
            counts={categoryCounts}
            activeMode={activeMode}
          />
        </div>

        {highlightedSkill && (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-800 bg-slate-900/70 px-4 py-2.5 text-xs">
            <span className="text-slate-300">
              Showing projects connected to skill:{' '}
              <strong className="text-white">{highlightedSkill}</strong>
            </span>
            <button
              type="button"
              onClick={onClearSkillHighlight}
              className="font-medium text-cyan-400 hover:underline focus-visible:outline-2 focus-visible:outline-cyan-400"
            >
              Clear skill filter
            </button>
          </div>
        )}

        {/* Asymmetric Editorial Gallery */}
        {filteredProjects.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-slate-800 bg-[#0A101D] p-10 text-center">
            <p className="font-display text-lg font-semibold text-white">
              No projects match your current filter
            </p>
            <p className="mt-2 text-sm text-slate-400">
              Try clearing your search query or switching back to All Projects.
            </p>
            <button
              type="button"
              onClick={() => {
                onSelectCategory('All Projects');
                onSearchChange('');
                onClearSkillHighlight();
              }}
              className="mt-5 inline-flex min-h-[40px] items-center rounded-lg border border-slate-700 bg-slate-900 px-4 py-2 text-xs font-medium text-white hover:border-slate-500"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-12">
            {filteredProjects.map((project) => {
              const hasGitHub = isSafeExternalUrl(project.githubUrl);
              const isModeMatch = project.relatedModes.includes(activeMode.id);
              const isFlagship =
                isEditorialBento &&
                (project.featuredLayout === 'hero' ||
                  project.featuredLayout === 'wide');

              return (
                <article
                  key={project.id}
                  className={`${getSpanClass(
                    project,
                  )} flex flex-col justify-between rounded-2xl border border-slate-800/90 bg-[#0A101D] p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-700 sm:p-6`}
                  style={
                    isModeMatch
                      ? { borderColor: `${activeMode.accentHex}4D` }
                      : undefined
                  }
                >
                  <div>
                    <ProjectVisual
                      project={project}
                      accentHex={activeMode.accentHex}
                      aspectClass={getAspectClass(project)}
                    />

                    <div className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-400">
                      <span className="font-mono tabular-nums text-slate-300">
                        {project.number}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{project.status}</span>
                    </div>

                    <h3
                      className={`mt-2 font-display font-semibold tracking-tight text-white ${
                        isFlagship ? 'text-2xl' : 'text-xl'
                      }`}
                    >
                      {project.name}
                    </h3>

                    <p className="mt-1 text-xs font-medium text-slate-400">
                      {project.category}
                    </p>

                    <p className="mt-3 text-sm leading-relaxed text-slate-300">
                      {project.shortDescription}
                    </p>

                    {project.metaBadge && (
                      <p className="mt-2.5 text-xs font-medium text-slate-400">
                        {project.metaBadge}
                      </p>
                    )}
                  </div>

                  <div className="mt-6 border-t border-slate-800/80 pt-4">
                    <p className="text-xs leading-relaxed text-slate-400">
                      {project.technologies.join(' · ')}
                    </p>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => onOpenProject(project)}
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900/90 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:border-slate-500 hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-cyan-400"
                      >
                        <span>Inspect Project</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>

                      <div className="flex items-center gap-2">
                        {project.architectureId && (
                          <button
                            type="button"
                            onClick={() =>
                              onInspectArchitecture(project.architectureId!)
                            }
                            aria-label={`Inspect ${project.name} architecture`}
                            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-800 px-3 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-slate-700 hover:text-white focus-visible:outline-2 focus-visible:outline-cyan-400"
                          >
                            <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Architecture</span>
                          </button>
                        )}

                        {hasGitHub && (
                          <a
                            href={project.githubUrl!}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`View ${project.name} on GitHub`}
                            className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg border border-slate-800 text-slate-300 transition-colors hover:border-slate-600 hover:text-white focus-visible:outline-2 focus-visible:outline-cyan-400"
                          >
                            <ExternalLink className="h-4 w-4" aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
