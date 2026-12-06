import { useEffect, useState } from 'react';
import { GithubIcon } from './GithubIcon';
import { REPO, fetchGitHub, readCache } from '../lib/github';

const CACHE_KEY = 'openspace:contributors';
const MAX_AVATARS = 8;

type Contributor = {
  login: string;
  avatar_url: string;
  html_url: string;
  contributions: number;
  type: string;
};

export function Contributors() {
  const [contributors, setContributors] = useState<Contributor[] | null>(() =>
    readCache<Contributor[]>(CACHE_KEY),
  );

  useEffect(() => {
    if (contributors) return;
    const controller = new AbortController();
    fetchGitHub<Contributor[]>('/contributors?per_page=100', CACHE_KEY, controller.signal, (data) =>
      data.filter((c) => c.type !== 'Bot'),
    )
      .then(setContributors)
      .catch(() => {
        /* network error or rate limit: section just stays hidden */
      });
    return () => controller.abort();
  }, [contributors]);

  if (!contributors || contributors.length === 0) return null;

  const shown = contributors.slice(0, MAX_AVATARS);
  const extra = contributors.length - shown.length;
  const count = contributors.length;

  return (
    <div className="flex flex-wrap items-center gap-3 animate-snippet-in">
      <div className="flex items-center -space-x-2">
        {shown.map((c) => (
          <a
            key={c.login}
            href={c.html_url}
            target="_blank"
            rel="noopener noreferrer"
            title={`${c.login} · ${c.contributions} contribution${c.contributions === 1 ? '' : 's'}`}
            className="relative rounded-full ring-2 ring-[#fafafa] transition-transform duration-200 hover:-translate-y-0.5 hover:z-10"
          >
            <img
              src={`${c.avatar_url}&s=64`}
              alt={c.login}
              loading="lazy"
              className="w-8 h-8 rounded-full bg-zinc-200"
            />
          </a>
        ))}
        {extra > 0 && (
          <a
            href={`https://github.com/${REPO}/graphs/contributors`}
            target="_blank"
            rel="noopener noreferrer"
            className="relative w-8 h-8 rounded-full ring-2 ring-[#fafafa] bg-zinc-900 text-white text-[10px] font-mono font-semibold flex items-center justify-center"
          >
            +{extra}
          </a>
        )}
      </div>

      <div className="text-xs text-zinc-600 leading-tight">
        <a
          href={`https://github.com/${REPO}/graphs/contributors`}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-zinc-900 hover:underline"
        >
          {count} contributor{count === 1 ? '' : 's'}
        </a>{' '}
        building openspace in the open.
        <a
          href={`https://github.com/${REPO}`}
          target="_blank"
          rel="noopener noreferrer"
          className="ml-1.5 inline-flex items-center gap-1 font-medium text-zinc-900 hover:underline"
        >
          <GithubIcon className="w-3 h-3" />
          Become one
        </a>
      </div>
    </div>
  );
}
