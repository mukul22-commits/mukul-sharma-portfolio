import { useState } from 'react';
import { Award, GraduationCap, ShieldCheck } from 'lucide-react';
import { CERTIFICATIONS_AND_ACHIEVEMENTS, PERSONAL_INFO } from '../data/portfolio';
import { CareerMode, CertificationItem } from '../types/portfolio';

interface AchievementsSectionProps {
  activeMode: CareerMode;
}

type CredentialFilter =
  | 'all'
  | 'certification'
  | 'hackerrank'
  | 'ctf-workshop'
  | 'candidate';

const CREDENTIAL_FILTERS: Array<{ id: CredentialFilter; label: string }> = [
  { id: 'all', label: 'All Credentials' },
  { id: 'certification', label: 'Certifications' },
  { id: 'hackerrank', label: 'HackerRank' },
  { id: 'ctf-workshop', label: 'CTFs & Workshops' },
  { id: 'candidate', label: 'ISC2 Candidate' },
];

export function AchievementsSection({ activeMode }: AchievementsSectionProps) {
  const [filter, setFilter] = useState<CredentialFilter>('all');

  const visibleItems: CertificationItem[] =
    filter === 'all'
      ? CERTIFICATIONS_AND_ACHIEVEMENTS
      : CERTIFICATIONS_AND_ACHIEVEMENTS.filter((item) => item.type === filter);

  return (
    <section
      id="achievements"
      aria-labelledby="achievements-heading"
      className="border-b border-slate-800/70 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono text-xs text-slate-400">
              08. Education, Certifications &amp; CTF Participation
            </p>
            <h2
              id="achievements-heading"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-white text-balance sm:text-4xl"
            >
              Credentials, Assessments &amp; Technical Events
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-relaxed text-slate-400">
            Verified practitioner certifications, HackerRank skill assessments, ISC2
            candidate membership status, and national/on-site CTF participation.
          </p>
        </div>

        {/* Clean Education Card (No CPI or marks) */}
        <div className="mt-8 rounded-2xl border border-slate-800/90 bg-[#0A101D] p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-slate-800 bg-slate-900">
                <GraduationCap
                  className="h-5 w-5"
                  style={{ color: activeMode.accentHex }}
                  aria-hidden="true"
                />
              </div>
              <div>
                <p className="font-mono text-xs text-slate-400">Education</p>
                <h3 className="mt-0.5 font-display text-lg font-semibold text-white">
                  {PERSONAL_INFO.education.institution}
                </h3>
                <p className="mt-1 text-sm text-slate-300">
                  {PERSONAL_INFO.education.degree} · Specialization:{' '}
                  {PERSONAL_INFO.education.specialization}
                </p>
              </div>
            </div>

            <div className="font-mono text-sm font-medium text-slate-300 tabular-nums sm:text-right">
              {PERSONAL_INFO.education.duration}
            </div>
          </div>
        </div>

        {/* Interactive Credential Filters */}
        <div
          role="tablist"
          aria-label="Filter certifications and achievements"
          className="mt-8 flex flex-wrap gap-2"
        >
          {CREDENTIAL_FILTERS.map((tab) => {
            const isActive = tab.id === filter;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setFilter(tab.id)}
                className={`min-h-[38px] rounded-xl border px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-cyan-400 ${
                  isActive
                    ? 'border-transparent text-slate-950'
                    : 'border-slate-800 bg-[#0A101D] text-slate-300 hover:border-slate-700 hover:text-white'
                }`}
                style={
                  isActive ? { backgroundColor: activeMode.accentHex } : undefined
                }
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Credentials Grid */}
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visibleItems.map((item) => {
            const isCandidate = item.type === 'candidate';
            return (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-800/90 bg-[#0A101D] p-5"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <span className="font-mono text-xs text-slate-400">
                      {item.issuer}
                    </span>
                    {item.type === 'certification' ? (
                      <ShieldCheck
                        className="h-4 w-4 shrink-0"
                        style={{ color: activeMode.accentHex }}
                        aria-hidden="true"
                      />
                    ) : (
                      <Award
                        className="h-4 w-4 shrink-0 text-slate-400"
                        aria-hidden="true"
                      />
                    )}
                  </div>

                  <h3 className="mt-2 font-display text-base font-semibold text-white">
                    {item.title}
                  </h3>

                  <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                    {item.dateOrPeriod}
                  </p>
                </div>

                <div className="mt-4 border-t border-slate-800/80 pt-3">
                  <p
                    className={`text-xs font-medium ${
                      isCandidate ? 'text-amber-300' : 'text-slate-300'
                    }`}
                  >
                    {item.statusNote}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
