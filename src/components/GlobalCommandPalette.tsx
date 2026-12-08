import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Copy,
  FileDown,
  Search,
  Shield,
  Sparkles,
  X,
} from 'lucide-react';
import { CAREER_MODES, PERSONAL_INFO, PROJECTS } from '../data/portfolio';
import { CareerModeId, ProjectItem } from '../types/portfolio';
import { NAV_ITEMS } from './Navbar';

interface GlobalCommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (sectionId: string) => void;
  onSelectMode: (modeId: CareerModeId) => void;
  onOpenProject: (project: ProjectItem) => void;
  onOpenResume: () => void;
  reducedMotion: boolean;
  onToggleReducedMotion: () => void;
}

interface PaletteCommand {
  id: string;
  group: 'Navigation' | 'Identity Mode' | 'Projects' | 'Actions';
  label: string;
  hint: string;
  action: () => void;
}

export function GlobalCommandPalette({
  isOpen,
  onClose,
  onNavigate,
  onSelectMode,
  onOpenProject,
  onOpenResume,
  reducedMotion,
  onToggleReducedMotion,
}: GlobalCommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [copiedNotice, setCopiedNotice] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const commands = useMemo<PaletteCommand[]>(() => {
    const navCommands: PaletteCommand[] = NAV_ITEMS.map((item) => ({
      id: `nav-${item.id}`,
      group: 'Navigation',
      label: `Go to ${item.label}`,
      hint: `#${item.id}`,
      action: () => {
        onNavigate(item.id);
        onClose();
      },
    }));

    const modeCommands: PaletteCommand[] = CAREER_MODES.map((mode) => ({
      id: `mode-${mode.id}`,
      group: 'Identity Mode',
      label: `Switch focus to ${mode.title}`,
      hint: mode.tagline,
      action: () => {
        onSelectMode(mode.id);
        onClose();
      },
    }));

    const projectCommands: PaletteCommand[] = PROJECTS.map((project) => ({
      id: `project-${project.id}`,
      group: 'Projects',
      label: project.name,
      hint: `${project.category} · ${project.status}`,
      action: () => {
        onOpenProject(project);
        onClose();
      },
    }));

    const actionCommands: PaletteCommand[] = [
      {
        id: 'action-resume',
        group: 'Actions',
        label: 'Open Resume Track Selector',
        hint: 'Red Team · Blue Team · Engineer',
        action: () => {
          onClose();
          onOpenResume();
        },
      },
      {
        id: 'action-copy-email',
        group: 'Actions',
        label: `Copy Email (${PERSONAL_INFO.email})`,
        hint: 'Clipboard',
        action: () => {
          void navigator.clipboard?.writeText(PERSONAL_INFO.email);
          setCopiedNotice(true);
          window.setTimeout(() => {
            setCopiedNotice(false);
            onClose();
          }, 500);
        },
      },
      {
        id: 'action-reduced-motion',
        group: 'Actions',
        label: reducedMotion ? 'Enable Standard Motion' : 'Enable Reduced Motion',
        hint: 'Accessibility',
        action: () => {
          onToggleReducedMotion();
          onClose();
        },
      },
    ];

    return [...actionCommands, ...modeCommands, ...navCommands, ...projectCommands];
  }, [
    onClose,
    onNavigate,
    onOpenProject,
    onOpenResume,
    onSelectMode,
    onToggleReducedMotion,
    reducedMotion,
  ]);

  const filteredCommands = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (cmd) =>
        cmd.label.toLowerCase().includes(q) ||
        cmd.hint.toLowerCase().includes(q) ||
        cmd.group.toLowerCase().includes(q),
    );
  }, [commands, query]);

  useEffect(() => {
    if (!isOpen) return;
    setQuery('');
    setActiveIndex(0);
    const id = window.setTimeout(() => inputRef.current?.focus(), 10);
    return () => window.clearTimeout(id);
  }, [isOpen]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      } else if (event.key === 'ArrowDown') {
        event.preventDefault();
        setActiveIndex((prev) =>
          filteredCommands.length === 0 ? 0 : (prev + 1) % filteredCommands.length,
        );
      } else if (event.key === 'ArrowUp') {
        event.preventDefault();
        setActiveIndex((prev) =>
          filteredCommands.length === 0
            ? 0
            : (prev - 1 + filteredCommands.length) % filteredCommands.length,
        );
      } else if (event.key === 'Enter') {
        const selected = filteredCommands[activeIndex];
        if (selected) {
          event.preventDefault();
          selected.action();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex, filteredCommands, isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-16 sm:pt-24"
      role="dialog"
      aria-modal="true"
      aria-label="Global command palette"
    >
      <div
        className="fixed inset-0 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-xl overflow-hidden rounded-2xl border border-slate-800 bg-[#0A101D] shadow-2xl">
        <div className="flex items-center gap-3 border-b border-slate-800 px-4 py-3">
          <Search className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to section, search 13 projects, or switch focus..."
            aria-label="Search commands and projects"
            className="w-full bg-transparent text-sm text-white placeholder:text-slate-500 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-800 hover:text-white focus-visible:outline-2 focus-visible:outline-cyan-400"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="max-h-96 overflow-y-auto p-2" role="listbox">
          {filteredCommands.length === 0 ? (
            <p className="px-4 py-8 text-center text-xs text-slate-400">
              No matching commands or projects found.
            </p>
          ) : (
            filteredCommands.map((cmd, index) => {
              const isSelected = index === activeIndex;
              return (
                <button
                  key={cmd.id}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onMouseEnter={() => setActiveIndex(index)}
                  onClick={cmd.action}
                  className={`flex min-h-[42px] w-full items-center justify-between gap-3 rounded-xl px-3.5 py-2 text-left text-xs transition-colors ${
                    isSelected
                      ? 'bg-slate-800/90 text-white'
                      : 'text-slate-300 hover:bg-slate-900'
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    {cmd.group === 'Identity Mode' ? (
                      <Shield className="h-3.5 w-3.5 shrink-0 text-cyan-400" aria-hidden="true" />
                    ) : cmd.id === 'action-resume' ? (
                      <FileDown className="h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden="true" />
                    ) : cmd.id === 'action-copy-email' ? (
                      <Copy className="h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden="true" />
                    ) : cmd.group === 'Projects' ? (
                      <Sparkles className="h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden="true" />
                    ) : (
                      <ArrowRight className="h-3.5 w-3.5 shrink-0 text-slate-500" aria-hidden="true" />
                    )}
                    <span className="truncate font-medium">
                      {cmd.id === 'action-copy-email' && copiedNotice
                        ? 'Copied email address!'
                        : cmd.label}
                    </span>
                  </div>

                  <span className="shrink-0 truncate max-w-[190px] font-mono text-[11px] text-slate-500">
                    {cmd.hint}
                  </span>
                </button>
              );
            })
          )}
        </div>

        <div className="flex items-center justify-between border-t border-slate-800 px-4 py-2.5 font-mono text-[11px] text-slate-500">
          <span>Up/Down to navigate · Enter to run</span>
          <span>Esc to close</span>
        </div>
      </div>
    </div>
  );
}
