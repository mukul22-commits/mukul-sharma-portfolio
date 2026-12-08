import { ShieldAlert, ShieldCheck, Cpu } from 'lucide-react';
import { CAREER_MODES } from '../data/portfolio';
import { CareerModeId } from '../types/portfolio';

interface CareerModeSwitcherProps {
  activeModeId: CareerModeId;
  onSelectMode: (modeId: CareerModeId) => void;
}

const MODE_ICONS = {
  'red-team': ShieldAlert,
  'blue-team': ShieldCheck,
  engineer: Cpu,
};

export function CareerModeSwitcher({
  activeModeId,
  onSelectMode,
}: CareerModeSwitcherProps) {
  return (
    <div role="tablist" aria-label="Identity focus mode" className="grid grid-cols-1 gap-3 sm:grid-cols-3">
      {CAREER_MODES.map((mode) => {
        const isActive = mode.id === activeModeId;
        const Icon = MODE_ICONS[mode.id];

        return (
          <button
            key={mode.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onSelectMode(mode.id)}
            className={`group flex min-h-[44px] flex-col items-start rounded-xl border p-4 text-left transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 ${
              isActive
                ? 'bg-[#0E1628] text-white shadow-lg'
                : 'border-slate-800/90 bg-[#0A101D]/80 text-slate-300 hover:border-slate-700 hover:bg-[#0D1526]'
            }`}
            style={
              isActive
                ? {
                    borderColor: mode.accentHex,
                    boxShadow: `0 0 0 1px ${mode.accentHex}33`,
                  }
                : undefined
            }
          >
            <div className="flex w-full items-center justify-between gap-2">
              <span className="font-mono text-xs font-medium text-slate-400 tabular-nums">
                {mode.code}
              </span>
              <Icon
                className="h-4 w-4 shrink-0 transition-colors"
                style={{ color: isActive ? mode.accentHex : '#94A3B8' }}
                aria-hidden="true"
              />
            </div>

            <span className="mt-2 font-display text-sm font-semibold tracking-tight text-white whitespace-nowrap">
              {mode.title}
            </span>
            <span className="mt-1 text-xs leading-relaxed text-slate-400">
              {mode.tagline}
            </span>
          </button>
        );
      })}
    </div>
  );
}
