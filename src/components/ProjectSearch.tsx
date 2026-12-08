import { Search, X } from 'lucide-react';

interface ProjectSearchProps {
  query: string;
  onQueryChange: (value: string) => void;
  totalResults: number;
}

export function ProjectSearch({
  query,
  onQueryChange,
  totalResults,
}: ProjectSearchProps) {
  return (
    <div className="relative flex w-full items-center sm:max-w-sm">
      <Search
        className="pointer-events-none absolute left-3.5 h-4 w-4 text-slate-400"
        aria-hidden="true"
      />
      <input
        type="search"
        value={query}
        onChange={(e) => onQueryChange(e.target.value)}
        placeholder="Search projects, tools, or domains..."
        aria-label="Search projects by name, technology, or description"
        className="min-h-[42px] w-full rounded-xl border border-slate-800 bg-[#0A101D] py-2 pl-10 pr-20 text-sm text-white placeholder:text-slate-500 focus:border-cyan-500 focus:outline-none"
      />
      <div className="absolute right-2.5 flex items-center gap-1.5">
        {query && (
          <button
            type="button"
            onClick={() => onQueryChange('')}
            aria-label="Clear project search"
            className="inline-flex h-7 w-7 items-center justify-center rounded-md text-slate-400 hover:bg-slate-800 hover:text-white focus-visible:outline-2 focus-visible:outline-cyan-400"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        )}
        <span className="font-mono text-[11px] text-slate-500 tabular-nums">
          {totalResults}
        </span>
      </div>
    </div>
  );
}
