import { useEffect, useRef, useState } from 'react';
import { FileDown, Info, Mail, X } from 'lucide-react';
import { PERSONAL_INFO, RESUME_TRACKS } from '../data/portfolio';
import { CareerMode, CareerModeId } from '../types/portfolio';

interface ResumeModalProps {
  isOpen: boolean;
  initialTrackId: CareerModeId;
  activeMode: CareerMode;
  onClose: () => void;
}

export function ResumeModal({
  isOpen,
  initialTrackId,
  activeMode,
  onClose,
}: ResumeModalProps) {
  const [selectedTrackId, setSelectedTrackId] = useState<CareerModeId>(initialTrackId);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setSelectedTrackId(initialTrackId);
  }, [initialTrackId, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
        return;
      }

      if (event.key === 'Tab' && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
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
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const selectedTrack =
    RESUME_TRACKS.find((t) => t.id === selectedTrackId) ?? RESUME_TRACKS[0];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
    >
      <div
        className="fixed inset-0 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      <div
        ref={dialogRef}
        className="relative z-10 max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-800 bg-[#0A101D] p-6 shadow-2xl sm:p-8"
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-800/80 pb-5">
          <div>
            <p className="font-mono text-xs text-slate-400">
              Role-Aligned Resume Tracks
            </p>
            <h2
              id="resume-modal-title"
              className="mt-1 font-display text-2xl font-bold text-white"
            >
              Download Resume
            </h2>
            <p className="mt-1 text-xs text-slate-400">
              Select the cybersecurity or engineering track relevant to your role.
            </p>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close resume selector"
            className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg border border-slate-800 bg-slate-900 text-slate-300 hover:border-slate-600 hover:text-white focus-visible:outline-2 focus-visible:outline-cyan-400"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Three Track Options */}
        <div
          role="tablist"
          aria-label="Resume tracks"
          className="mt-6 grid grid-cols-1 gap-2.5"
        >
          {RESUME_TRACKS.map((track) => {
            const isSelected = track.id === selectedTrack.id;
            return (
              <button
                key={track.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedTrackId(track.id)}
                className={`flex min-h-[56px] flex-col items-start rounded-xl border p-4 text-left transition-colors focus-visible:outline-2 focus-visible:outline-cyan-400 ${
                  isSelected
                    ? 'bg-[#101A2F] text-white'
                    : 'border-slate-800 bg-slate-900/50 text-slate-300 hover:border-slate-700'
                }`}
                style={
                  isSelected ? { borderColor: activeMode.accentHex } : undefined
                }
              >
                <span className="font-display text-sm font-semibold text-white">
                  {track.title}
                </span>
                <span className="mt-0.5 text-xs text-slate-400">
                  {track.subtitle}
                </span>
              </button>
            );
          })}
        </div>

        {/* Track Details & Download / Placeholder Notice */}
        <div className="mt-6 space-y-4 rounded-xl border border-slate-800/80 bg-[#060911] p-5">
          <div>
            <p className="font-mono text-xs text-slate-400">Track Summary</p>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
              {selectedTrack.focusSummary}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <p className="font-mono text-xs text-slate-400">Highlighted Work</p>
              <ul className="mt-1.5 space-y-1 text-xs text-slate-200">
                {selectedTrack.highlightedProjects.map((item) => (
                  <li key={item}>· {item}</li>
                ))}
              </ul>
            </div>
            <div>
              <p className="font-mono text-xs text-slate-400">Key Tools</p>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                {selectedTrack.keyTools.join(' · ')}
              </p>
            </div>
          </div>

          {selectedTrack.pdfPath ? (
            <div className="pt-2">
              <a
                href={selectedTrack.pdfPath}
                download
                className="inline-flex min-h-[42px] items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold text-slate-950"
                style={{ backgroundColor: activeMode.accentHex }}
              >
                <FileDown className="h-4 w-4" aria-hidden="true" />
                <span>Download {selectedTrack.title} PDF</span>
              </a>
            </div>
          ) : (
            <div className="flex items-start gap-3 rounded-xl border border-amber-500/30 bg-amber-500/5 p-3.5 text-xs leading-relaxed text-amber-200">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
              <div>
                <p className="font-semibold">Resume PDF Placeholder</p>
                <p className="mt-0.5 text-amber-100/80">
                  {selectedTrack.placeholderNote}
                </p>
                <a
                  href={`mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
                    `Resume Request: ${selectedTrack.title}`,
                  )}`}
                  className="mt-2.5 inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-amber-400/40 bg-amber-500/10 px-3 py-1.5 text-xs font-medium text-amber-100 hover:bg-amber-500/20"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Request {selectedTrack.title} Resume via Email</span>
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
