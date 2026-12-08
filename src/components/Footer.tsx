import { ArrowUp } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolio';

interface FooterProps {
  reducedMotion: boolean;
  onToggleReducedMotion: () => void;
  highContrastGrid: boolean;
  onToggleHighContrastGrid: () => void;
  onOpenCommandPalette: () => void;
}

export function Footer({
  reducedMotion,
  onToggleReducedMotion,
  highContrastGrid,
  onToggleHighContrastGrid,
  onOpenCommandPalette,
}: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
  };

  return (
    <footer className="border-t border-slate-800/80 bg-[#050810] py-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div>
          <p className="font-display text-sm font-semibold text-white">
            {PERSONAL_INFO.name}
          </p>
          <p className="mt-1 text-xs text-slate-400">
            {PERSONAL_INFO.primaryHeadline} · {PERSONAL_INFO.shortLocation}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={onToggleReducedMotion}
            aria-pressed={reducedMotion}
            className="min-h-[38px] rounded-lg border border-slate-800 bg-slate-900/70 px-3 py-1.5 text-xs font-medium text-slate-300 hover:border-slate-700 hover:text-white focus-visible:outline-2 focus-visible:outline-cyan-400"
          >
            Reduced Motion: {reducedMotion ? 'On' : 'Off'}
          </button>

          <button
            type="button"
            onClick={onToggleHighContrastGrid}
            aria-pressed={highContrastGrid}
            className="min-h-[38px] rounded-lg border border-slate-800 bg-slate-900/70 px-3 py-1.5 text-xs font-medium text-slate-300 hover:border-slate-700 hover:text-white focus-visible:outline-2 focus-visible:outline-cyan-400"
          >
            Grid Contrast: {highContrastGrid ? 'High' : 'Subtle'}
          </button>

          <button
            type="button"
            onClick={onOpenCommandPalette}
            className="min-h-[38px] rounded-lg border border-slate-800 bg-slate-900/70 px-3 py-1.5 font-mono text-xs text-slate-300 hover:border-slate-700 hover:text-white focus-visible:outline-2 focus-visible:outline-cyan-400"
          >
            Command Palette (Ctrl+K)
          </button>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3.5 py-1.5 text-xs font-semibold text-white hover:border-slate-500 focus-visible:outline-2 focus-visible:outline-cyan-400"
          >
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Top</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
