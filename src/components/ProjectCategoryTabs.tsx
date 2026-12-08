import { PROJECT_FILTERS } from '../data/portfolio';
import { CareerMode, ProjectCategory } from '../types/portfolio';

interface ProjectCategoryTabsProps {
  activeCategory: ProjectCategory;
  onSelectCategory: (category: ProjectCategory) => void;
  counts: Record<ProjectCategory, number>;
  activeMode: CareerMode;
}

export function ProjectCategoryTabs({
  activeCategory,
  onSelectCategory,
  counts,
  activeMode,
}: ProjectCategoryTabsProps) {
  return (
    <div
      role="tablist"
      aria-label="Filter projects by cybersecurity domain"
      className="flex flex-wrap items-center gap-1.5 rounded-xl border border-slate-800/80 bg-[#0A101D] p-1.5"
    >
      {PROJECT_FILTERS.map((category) => {
        const isActive = category === activeCategory;
        return (
          <button
            key={category}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onSelectCategory(category)}
            className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-cyan-400 ${
              isActive
                ? 'text-slate-950 font-semibold'
                : 'text-slate-300 hover:bg-slate-900 hover:text-white'
            }`}
            style={
              isActive ? { backgroundColor: activeMode.accentHex } : undefined
            }
          >
            <span>{category}</span>
            <span
              className={`font-mono text-[11px] tabular-nums ${
                isActive ? 'text-slate-900' : 'text-slate-500'
              }`}
            >
              {counts[category] ?? 0}
            </span>
          </button>
        );
      })}
    </div>
  );
}
