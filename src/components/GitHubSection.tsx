import { useCallback, useEffect, useState } from 'react';
import { ExternalLink, RefreshCw } from 'lucide-react';
import { GITHUB_FALLBACK_REPOS, PERSONAL_INFO } from '../data/portfolio';
import { CareerMode, GitHubRepoFallback } from '../types/portfolio';
import { isSafeExternalUrl } from '../utils/security';

interface GitHubSectionProps {
  activeMode: CareerMode;
}

interface CachedGitHubState {
  timestamp: number;
  publicReposCount: number | null;
  repos: GitHubRepoFallback[];
}

const CACHE_KEY = 'mukul_portfolio_gh_cache_v1';
const CACHE_TTL_MS = 30 * 60 * 1000;
const FEATURED_REPO_NAMES = ['VYOM-OS', 'CyberIntelX', 'sentinel-ids', 'athena-x'];

function isValidRepoPayload(item: unknown): item is {
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  topics?: unknown;
  updated_at?: string;
} {
  if (!item || typeof item !== 'object') return false;
  const obj = item as Record<string, unknown>;
  return (
    typeof obj.name === 'string' &&
    typeof obj.full_name === 'string' &&
    typeof obj.html_url === 'string' &&
    isSafeExternalUrl(obj.html_url)
  );
}

export function GitHubSection({ activeMode }: GitHubSectionProps) {
  const [repos, setRepos] = useState<GitHubRepoFallback[]>(GITHUB_FALLBACK_REPOS);
  const [publicReposCount, setPublicReposCount] = useState<number | null>(null);
  const [dataSource, setDataSource] = useState<'loading' | 'live' | 'cached' | 'fallback'>('loading');
  const [statusNote, setStatusNote] = useState<string>('Fetching public GitHub activity...');

  const loadGitHubData = useCallback(async (bypassCache = false) => {
    setDataSource('loading');
    setStatusNote('Loading public GitHub metadata...');

    if (!bypassCache) {
      try {
        const raw = window.localStorage.getItem(CACHE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as CachedGitHubState;
          if (
            parsed &&
            typeof parsed.timestamp === 'number' &&
            Date.now() - parsed.timestamp < CACHE_TTL_MS &&
            Array.isArray(parsed.repos) &&
            parsed.repos.length > 0
          ) {
            setRepos(parsed.repos);
            setPublicReposCount(parsed.publicReposCount ?? null);
            setDataSource('cached');
            setStatusNote('Showing cached public GitHub repository data (30m TTL).');
            return;
          }
        }
      } catch {
        // Ignore storage errors and proceed with fetch
      }
    }

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 7000);

    try {
      const [userRes, reposRes] = await Promise.all([
        fetch(`https://api.github.com/users/${PERSONAL_INFO.githubUsername}`, {
          signal: controller.signal,
          headers: { Accept: 'application/vnd.github+json' },
        }),
        fetch(
          `https://api.github.com/users/${PERSONAL_INFO.githubUsername}/repos?per_page=100&sort=updated`,
          {
            signal: controller.signal,
            headers: { Accept: 'application/vnd.github+json' },
          },
        ),
      ]);

      if (!userRes.ok || !reposRes.ok) {
        throw new Error(
          reposRes.status === 403
            ? 'GitHub public API rate limit reached; showing verified fallback data.'
            : 'GitHub public API unavailable; showing verified fallback data.',
        );
      }

      const userJson: unknown = await userRes.json();
      const reposJson: unknown = await reposRes.json();

      if (!Array.isArray(reposJson)) {
        throw new Error('Unexpected GitHub API payload; using verified fallback data.');
      }

      const validatedRepos = reposJson.filter(isValidRepoPayload);

      const mergedRepos: GitHubRepoFallback[] = FEATURED_REPO_NAMES.map((targetName) => {
        const liveMatch = validatedRepos.find(
          (r) => r.name.toLowerCase() === targetName.toLowerCase(),
        );
        const fallbackMatch = GITHUB_FALLBACK_REPOS.find(
          (f) => f.name.toLowerCase() === targetName.toLowerCase(),
        )!;

        if (!liveMatch) return fallbackMatch;

        const safeTopics = Array.isArray(liveMatch.topics)
          ? liveMatch.topics.filter((t): t is string => typeof t === 'string').slice(0, 5)
          : fallbackMatch.topics;

        return {
          name: liveMatch.name,
          fullName: liveMatch.full_name,
          description: liveMatch.description || fallbackMatch.description,
          htmlUrl: liveMatch.html_url,
          language: liveMatch.language || fallbackMatch.language,
          topics: safeTopics.length > 0 ? safeTopics : fallbackMatch.topics,
          updatedAt:
            typeof liveMatch.updated_at === 'string'
              ? liveMatch.updated_at.slice(0, 10)
              : null,
        };
      });

      const repoCount =
        userJson &&
        typeof userJson === 'object' &&
        typeof (userJson as Record<string, unknown>).public_repos === 'number'
          ? ((userJson as Record<string, unknown>).public_repos as number)
          : null;

      setRepos(mergedRepos);
      setPublicReposCount(repoCount);
      setDataSource('live');
      setStatusNote('Synced with public unauthenticated GitHub API.');

      try {
        const cachePayload: CachedGitHubState = {
          timestamp: Date.now(),
          publicReposCount: repoCount,
          repos: mergedRepos,
        };
        window.localStorage.setItem(CACHE_KEY, JSON.stringify(cachePayload));
      } catch {
        // Ignore storage quota errors
      }
    } catch (error) {
      setRepos(GITHUB_FALLBACK_REPOS);
      setPublicReposCount(null);
      setDataSource('fallback');
      setStatusNote(
        error instanceof Error
          ? error.message
          : 'Unable to reach GitHub API; displaying verified static repository summary.',
      );
    } finally {
      window.clearTimeout(timeoutId);
    }
  }, []);

  useEffect(() => {
    void loadGitHubData(false);
  }, [loadGitHubData]);

  return (
    <section
      id="github"
      aria-labelledby="github-heading"
      className="border-b border-slate-800/70 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono text-xs text-slate-400">
              10. GitHub &amp; Open-Source Activity
            </p>
            <h2
              id="github-heading"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-white text-balance sm:text-4xl"
            >
              Building in Public. Learning by Engineering.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => void loadGitHubData(true)}
              aria-label="Refresh public GitHub repository data"
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-800 bg-[#0A101D] px-3.5 py-2 text-xs font-medium text-slate-300 hover:border-slate-600 hover:text-white focus-visible:outline-2 focus-visible:outline-cyan-400"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${dataSource === 'loading' ? 'animate-spin' : ''}`}
                aria-hidden="true"
              />
              <span>Refresh</span>
            </button>

            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:border-slate-500 focus-visible:outline-2 focus-visible:outline-cyan-400"
            >
              <span>github.com/{PERSONAL_INFO.githubUsername}</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Data Source Transparency Line */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-800/80 bg-[#0A101D] px-4 py-3 text-xs text-slate-400">
          <span>{statusNote}</span>
          {publicReposCount !== null && (
            <span className="font-mono text-slate-300 tabular-nums">
              {publicReposCount} public repositories on profile
            </span>
          )}
        </div>

        {/* Selected Public Repositories */}
        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
          {repos.map((repo) => (
            <article
              key={repo.name}
              className="flex flex-col justify-between rounded-2xl border border-slate-800/90 bg-[#0A101D] p-6 transition-colors hover:border-slate-700"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-mono text-xs text-slate-400">
                      {repo.fullName}
                    </p>
                    <h3 className="mt-1 font-display text-lg font-semibold text-white">
                      {repo.name}
                    </h3>
                  </div>

                  {isSafeExternalUrl(repo.htmlUrl) && (
                    <a
                      href={repo.htmlUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${repo.name} repository on GitHub`}
                      className="inline-flex min-h-[38px] min-w-[38px] items-center justify-center rounded-lg border border-slate-800 text-slate-300 hover:border-slate-600 hover:text-white focus-visible:outline-2 focus-visible:outline-cyan-400"
                    >
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </a>
                  )}
                </div>

                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  {repo.description}
                </p>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-800/80 pt-4 text-xs text-slate-400">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className="font-medium text-slate-200"
                    style={{ color: activeMode.accentHex }}
                  >
                    {repo.language}
                  </span>
                  {repo.topics.length > 0 && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span>{repo.topics.join(' · ')}</span>
                    </>
                  )}
                </div>

                {repo.updatedAt && (
                  <span className="font-mono text-[11px] tabular-nums text-slate-500">
                    Updated {repo.updatedAt}
                  </span>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
