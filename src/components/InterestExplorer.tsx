import { INTEREST_DOMAINS } from '../data/portfolio';
import { CareerMode } from '../types/portfolio';

interface InterestExplorerProps {
  activeMode: CareerMode;
}

export function InterestExplorer({ activeMode }: InterestExplorerProps) {
  return (
    <section
      aria-labelledby="interests-heading"
      className="border-b border-slate-800/70 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono text-xs text-slate-400">
              06. Technical Curiosity &amp; Future Direction
            </p>
            <h2
              id="interests-heading"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-white text-balance sm:text-4xl"
            >
              What I Am Curious About. What I Want to Build.
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-relaxed text-slate-400">
            These represent genuine areas of ongoing exploration and future engineering
            direction, rather than claims of completed mastery.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {INTEREST_DOMAINS.map((domain) => {
            const isModeMatch = domain.mode === activeMode.id;
            return (
              <div
                key={domain.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-800/90 bg-[#0A101D] p-5 transition-colors"
                style={
                  isModeMatch
                    ? { borderColor: `${activeMode.accentHex}55` }
                    : undefined
                }
              >
                <div>
                  <h3 className="font-display text-base font-semibold text-white">
                    {domain.title}
                  </h3>
                  <ul className="mt-3.5 space-y-1.5 text-xs leading-relaxed text-slate-300">
                    {domain.items.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span
                          className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-slate-500"
                          style={
                            isModeMatch
                              ? { backgroundColor: activeMode.accentHex }
                              : undefined
                          }
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
