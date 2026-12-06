import { useEffect, useState } from 'react';
import { Star, CircleDot, type LucideIcon } from 'lucide-react';
import { REPO_URL, fetchGitHub, readCache } from '../lib/github';

const CACHE_KEY = 'openspace:repo-stats';

type RepoStatsData = {
  stars: number;
  openIssues: number;
};

type RepoResponse = {
  stargazers_count: number;
  open_issues_count: number;
};

const compact = new Intl.NumberFormat('en', { notation: 'compact', maximumFractionDigits: 1 });

export function RepoStats() {
  const [stats, setStats] = useState<RepoStatsData | null>(() =>
    readCache<RepoStatsData>(CACHE_KEY),
  );
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (stats) return;
    const controller = new AbortController();
    fetchGitHub<RepoResponse, RepoStatsData>('', CACHE_KEY, controller.signal, (r) => ({
      stars: r.stargazers_count,
      // GitHub counts open pull requests as issues too; label reflects that.
      openIssues: r.open_issues_count,
    }))
      .then(setStats)
      .catch((err) => {
        if (err?.name !== 'AbortError') setFailed(true);
      });
    return () => controller.abort();
  }, [stats]);

  if (failed) return null;

  const items: { icon: LucideIcon; label: string; value: string | null; href: string }[] = [
    {
      icon: Star,
      label: 'Stars',
      value: stats && compact.format(stats.stars),
      href: `${REPO_URL}/stargazers`,
    },
    {
      icon: CircleDot,
      label: 'Open issues & PRs',
      value: stats && compact.format(stats.openIssues),
      href: `${REPO_URL}/issues`,
    },
  ];

  return (
    <div
      className="grid grid-cols-2 gap-3 max-w-sm"
      aria-busy={!stats}
      aria-label="Live GitHub repository stats"
    >
      {items.map(({ icon: Icon, label, value, href }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="group rounded-xl border border-zinc-200 bg-white px-3.5 py-3 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-zinc-900 hover:shadow-md"
        >
          <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-zinc-500">
            <Icon className="w-3.5 h-3.5 transition-colors group-hover:text-zinc-900" />
            <span className="truncate">{label}</span>
          </div>
          {value === null ? (
            <div className="mt-1.5 h-5 w-12 rounded bg-zinc-100 animate-pulse" />
          ) : (
            <div className="mt-1 text-base font-bold tracking-tight text-zinc-900 animate-snippet-in">
              {value}
            </div>
          )}
        </a>
      ))}
    </div>
  );
}
