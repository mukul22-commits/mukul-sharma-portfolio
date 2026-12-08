import { useEffect, useRef } from 'react';
import { ExternalLink, Layers, ShieldAlert, X } from 'lucide-react';
import { CareerMode, ProjectItem } from '../types/portfolio';
import { isSafeExternalUrl } from '../utils/security';
import { ProjectVisual } from './ProjectVisual';

interface ProjectModalProps {
  project: ProjectItem | null;
  activeMode: CareerMode;
  onClose: () => void;
  onInspectArchitecture: (architectureId: string) => void;
}

export function ProjectModal({
  project,
  activeMode,
  onClose,
  onInspectArchitecture,
}: ProjectModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!project) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
        return;
      }

      if (event.key === 'Tab' && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])',
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      previouslyFocused?.focus();
    };
  }, [project, onClose]);

  if (!project) return null;

  const hasVerifiedGitHub = isSafeExternalUrl(project.githubUrl);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
    >
      <div
        className="fixed inset-0 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      <div
        ref={dialogRef}
        className="relative z-10 max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-slate-800 bg-[#0A101D] p-6 shadow-2xl sm:p-8"
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-800/80 pb-5">
          <div>
            <p className="font-mono text-xs text-slate-400">
              Project {project.number} · {project.category}
            </p>
            <h3
              id="project-modal-title"
              className="mt-1.5 font-display text-2xl font-bold tracking-tight text-white"
            >
              {project.name}
            </h3>
            <p className="mt-1.5 text-xs font-medium text-slate-300">
              Status: {project.status}
              {project.metaBadge ? ` · ${project.metaBadge}` : ''}
            </p>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex min-h-[40px] min-w-[40px] shrink-0 items-center justify-center rounded-lg border border-slate-800 bg-slate-900 text-slate-300 transition-colors hover:border-slate-600 hover:text-white focus-visible:outline-2 focus-visible:outline-cyan-400"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-6 space-y-6">
          {/* Featured Project Visual Preview */}
          <ProjectVisual
            project={project}
            accentHex={activeMode.accentHex}
            aspectClass="aspect-[16/9]"
          />

          <div>
            <h4 className="font-mono text-xs text-slate-400">Overview</h4>
            <p className="mt-2 text-sm leading-relaxed text-slate-200 sm:text-base">
              {project.fullDescription}
            </p>
          </div>

          <div>
            <h4 className="font-mono text-xs text-slate-400">Key Engineering Areas</h4>
            <ul className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {project.engineeringAreas.map((area) => (
                <li
                  key={area}
                  className="flex items-start gap-2 text-xs leading-relaxed text-slate-200 sm:text-sm"
                >
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                    style={{ backgroundColor: activeMode.accentHex }}
                    aria-hidden="true"
                  />
                  <span>{area}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-xs text-slate-400">Technology Stack</h4>
            <p className="mt-2 text-sm text-slate-200">
              {project.technologies.join(' · ')}
            </p>
          </div>

          {project.integrityNote && (
            <div className="flex items-start gap-3 rounded-xl border border-slate-800 bg-slate-900/70 p-4 text-xs leading-relaxed text-slate-300">
              <ShieldAlert
                className="mt-0.5 h-4 w-4 shrink-0 text-amber-400"
                aria-hidden="true"
              />
              <div>
                <p className="font-medium text-slate-200">Project Scope &amp; Status Note</p>
                <p className="mt-0.5 text-slate-400">{project.integrityNote}</p>
              </div>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-800/80 pt-5">
            <div className="flex flex-wrap items-center gap-3">
              {hasVerifiedGitHub ? (
                <a
                  href={project.githubUrl!}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold text-slate-950 transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-white"
                  style={{ backgroundColor: activeMode.accentHex }}
                >
                  <span>View GitHub Repository</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ) : (
                <span className="text-xs text-slate-500">
                  Public repository link not configured
                </span>
              )}

              {project.architectureId && (
                <button
                  type="button"
                  onClick={() => {
                    const archId = project.architectureId!;
                    onClose();
                    onInspectArchitecture(archId);
                  }}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-4 py-2 text-xs font-medium text-white hover:border-slate-500 focus-visible:outline-2 focus-visible:outline-cyan-400"
                >
                  <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Inspect Architecture Flow</span>
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={onClose}
              className="min-h-[40px] rounded-lg border border-slate-800 px-4 py-2 text-xs font-medium text-slate-300 hover:bg-slate-900 hover:text-white focus-visible:outline-2 focus-visible:outline-cyan-400"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
