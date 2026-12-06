export const REPO = 'WeCodeOpen/openspace';
export const REPO_URL = `https://github.com/${REPO}`;

// GitHub allows 60 unauthenticated API requests per hour per visitor IP,
// so responses are cached in sessionStorage for an hour.
const CACHE_TTL_MS = 60 * 60 * 1000;

export function readCache<T>(key: string): T | null {
  try {
    const raw = sessionStorage.getItem(key);
    if (!raw) return null;
    const { at, data } = JSON.parse(raw) as { at: number; data: T };
    return Date.now() - at < CACHE_TTL_MS ? data : null;
  } catch {
    return null;
  }
}

/** Fetches a GitHub API path for the repo, caching the (optionally transformed) result. */
export async function fetchGitHub<Raw, T = Raw>(
  path: string,
  cacheKey: string,
  signal: AbortSignal,
  transform: (raw: Raw) => T = (raw) => raw as unknown as T,
): Promise<T> {
  const res = await fetch(`https://api.github.com/repos/${REPO}${path}`, {
    signal,
    headers: { Accept: 'application/vnd.github+json' },
  });
  if (!res.ok) throw new Error(`GitHub API ${res.status}`);
  const data = transform((await res.json()) as Raw);
  try {
    sessionStorage.setItem(cacheKey, JSON.stringify({ at: Date.now(), data }));
  } catch {
    /* storage full or disabled — fine */
  }
  return data;
}
