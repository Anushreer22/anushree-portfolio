import { getCachedItem, setCachedItem } from './cache';

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/+$/, '');
const DEFAULT_USERNAME = 'Anushreer22';

async function fetchPublicGitHubFallback(username) {
  const headers = { Accept: 'application/vnd.github+json' };

  const [profileRes, reposRes, eventsRes, prsRes] = await Promise.all([
    fetch(`https://api.github.com/users/${encodeURIComponent(username)}`, { headers }),
    fetch(`https://api.github.com/users/${encodeURIComponent(username)}/repos?per_page=100&sort=updated`, { headers }),
    fetch(`https://api.github.com/users/${encodeURIComponent(username)}/events/public?per_page=20`, { headers }).catch(() => null),
    fetch(`https://api.github.com/search/issues?q=author:${encodeURIComponent(username)}+type:pr+is:merged&sort=updated&order=desc&per_page=20`, { headers }).catch(() => null),
  ]);

  if (profileRes.status === 403 || profileRes.status === 429 || reposRes.status === 403 || reposRes.status === 429) {
    const err = new Error('GitHub public API rate limit exceeded. Try again in a few minutes or configure GITHUB_TOKEN on the backend.');
    err.rateLimited = true;
    throw err;
  }

  if (!profileRes.ok || !reposRes.ok) {
    throw new Error(`Unable to load GitHub data (status ${reposRes.status || profileRes.status})`);
  }

  const [profileData, reposData] = await Promise.all([profileRes.json(), reposRes.json()]);
  const eventsData = eventsRes && eventsRes.ok ? await eventsRes.json() : [];
  const prsData = prsRes && prsRes.ok ? await prsRes.json() : { items: [], total_count: null };

  return {
    username,
    source: 'github-public-rest',
    fetchedAt: new Date().toISOString(),
    rateLimit: {
      limit: reposRes.headers.get('x-ratelimit-limit') ? Number(reposRes.headers.get('x-ratelimit-limit')) : null,
      remaining: reposRes.headers.get('x-ratelimit-remaining') ? Number(reposRes.headers.get('x-ratelimit-remaining')) : null,
    },
    profile: {
      login: profileData.login,
      name: profileData.name,
      avatarUrl: profileData.avatar_url,
      htmlUrl: profileData.html_url,
      bio: profileData.bio,
      publicRepos: profileData.public_repos,
      followers: profileData.followers,
      following: profileData.following,
    },
    repos: Array.isArray(reposData)
      ? reposData.map((r) => ({
          id: r.id,
          name: r.name,
          fullName: r.full_name,
          description: r.description,
          htmlUrl: r.html_url,
          homepage: r.homepage || null,
          language: r.language,
          topics: Array.isArray(r.topics) ? r.topics : [],
          stars: r.stargazers_count || 0,
          forks: r.forks_count || 0,
          openIssues: r.open_issues_count || 0,
          fork: Boolean(r.fork),
          updatedAt: r.updated_at,
          pushedAt: r.pushed_at,
        }))
      : [],
    recentActivity: Array.isArray(eventsData)
      ? eventsData.slice(0, 12).map((ev) => ({
          id: ev.id,
          type: ev.type,
          repoName: ev.repo?.name || '',
          createdAt: ev.created_at,
        }))
      : [],
    mergedPRs: Array.isArray(prsData.items)
      ? prsData.items.map((pr) => ({
          id: pr.id,
          number: pr.number,
          title: pr.title,
          htmlUrl: pr.html_url,
          repoFullName: pr.repository_url
            ? pr.repository_url.replace('https://api.github.com/repos/', '')
            : '',
          state: 'merged',
          closedAt: pr.closed_at,
          createdAt: pr.created_at,
        }))
      : [],
    mergedPRCount: typeof prsData.total_count === 'number' ? prsData.total_count : null,
    contributionCalendar: {
      available: false,
      reason: 'Contribution calendar requires server-side GITHUB_TOKEN via /api/github/overview.',
      totalContributions: null,
      weeks: [],
    },
  };
}

export async function fetchGitHubOverview(username = DEFAULT_USERNAME, { forceRefresh = false } = {}) {
  const cacheKey = `overview_${username.toLowerCase()}`;
  if (!forceRefresh) {
    const cached = getCachedItem(cacheKey);
    if (cached) return { ...cached, clientCached: true };
  }

  // 1. Try server-side proxy first (protects GITHUB_TOKEN & uses server cache)
  if (API_BASE_URL) {
    try {
      const res = await fetch(`${API_BASE_URL}/api/github/overview`);
      if (res.ok) {
        const json = await res.json();
        if (json?.success && json.data) {
          const result = { ...json.data, source: 'backend-api' };
          setCachedItem(cacheKey, result);
          return result;
        }
      }
      if (res.status === 429) {
        const errJson = await res.json().catch(() => ({}));
        const err = new Error(errJson.error || 'GitHub API rate limit reached on server.');
        err.rateLimited = true;
        throw err;
      }
    } catch (err) {
      if (err.rateLimited) throw err;
      // Backend offline — fall through to public GitHub REST API
    }
  }

  // 2. Graceful fallback to public GitHub REST API (no private tokens)
  const fallbackData = await fetchPublicGitHubFallback(username);
  setCachedItem(cacheKey, fallbackData);
  return fallbackData;
}
