import env from '../config/env.js';

const memoryCache = new Map();

export function clearGitHubCache() {
  memoryCache.clear();
}

function getCached(key) {
  const entry = memoryCache.get(key);
  if (!entry) return null;
  if (Date.now() > entry.expiresAt) {
    return { stale: true, data: entry.data };
  }
  return { stale: false, data: entry.data };
}

function setCached(key, data, ttlMs = env.GITHUB_CACHE_TTL_MS) {
  memoryCache.set(key, {
    data,
    expiresAt: Date.now() + ttlMs,
    cachedAt: new Date().toISOString(),
  });
}

function buildGitHubHeaders() {
  const headers = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'ANUSHREE-OS-Portfolio-Backend',
  };
  if (env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${env.GITHUB_TOKEN}`;
  }
  return headers;
}

async function fetchGitHubJson(url, fetchImpl = fetch) {
  const response = await fetchImpl(url, {
    headers: buildGitHubHeaders(),
    signal: AbortSignal.timeout(10000),
  });

  const rateLimit = {
    limit: response.headers.get('x-ratelimit-limit')
      ? Number(response.headers.get('x-ratelimit-limit'))
      : null,
    remaining: response.headers.get('x-ratelimit-remaining')
      ? Number(response.headers.get('x-ratelimit-remaining'))
      : null,
    resetAt: response.headers.get('x-ratelimit-reset')
      ? new Date(Number(response.headers.get('x-ratelimit-reset')) * 1000).toISOString()
      : null,
  };

  if (response.status === 403 || response.status === 429) {
    const err = new Error('GitHub API rate limit exceeded');
    err.statusCode = 429;
    err.rateLimited = true;
    err.rateLimit = rateLimit;
    throw err;
  }

  if (!response.ok) {
    const err = new Error(`GitHub API error (${response.status})`);
    err.statusCode = response.status;
    err.rateLimit = rateLimit;
    throw err;
  }

  const data = await response.json();
  return { data, rateLimit };
}

export async function fetchContributionCalendar(username = env.GITHUB_USERNAME, fetchImpl = fetch) {
  if (!env.GITHUB_TOKEN) {
    return {
      available: false,
      reason: 'Server GITHUB_TOKEN is not configured; GraphQL contribution calendar requires authentication.',
      totalContributions: null,
      weeks: [],
    };
  }

  const query = `
    query($login: String!) {
      user(login: $login) {
        contributionsCollection {
          contributionCalendar {
            totalContributions
            weeks {
              contributionDays {
                date
                contributionCount
                color
              }
            }
          }
        }
      }
    }
  `;

  try {
    const res = await fetchImpl('https://api.github.com/graphql', {
      method: 'POST',
      headers: {
        ...buildGitHubHeaders(),
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ query, variables: { login: username } }),
      signal: AbortSignal.timeout(10000),
    });

    if (!res.ok) {
      return {
        available: false,
        reason: `GitHub GraphQL returned status ${res.status}`,
        totalContributions: null,
        weeks: [],
      };
    }

    const json = await res.json();
    const calendar = json?.data?.user?.contributionsCollection?.contributionCalendar;
    if (!calendar) {
      return {
        available: false,
        reason: 'Contribution calendar not returned by GitHub GraphQL',
        totalContributions: null,
        weeks: [],
      };
    }

    return {
      available: true,
      totalContributions: calendar.totalContributions,
      weeks: calendar.weeks || [],
    };
  } catch (err) {
    return {
      available: false,
      reason: err.message || 'Unable to fetch GraphQL contribution calendar',
      totalContributions: null,
      weeks: [],
    };
  }
}

export async function getGitHubOverview(username = env.GITHUB_USERNAME, fetchImpl = fetch) {
  const cacheKey = `overview:${username.toLowerCase()}`;
  const cached = getCached(cacheKey);
  if (cached && !cached.stale) {
    return { ...cached.data, cached: true };
  }

  try {
    const [profileRes, reposRes, eventsRes, prsRes, calendar] = await Promise.all([
      fetchGitHubJson(`https://api.github.com/users/${encodeURIComponent(username)}`, fetchImpl),
      fetchGitHubJson(
        `https://api.github.com/users/${encodeURIComponent(username)}/repos?per_page=100&sort=updated`,
        fetchImpl
      ),
      fetchGitHubJson(
        `https://api.github.com/users/${encodeURIComponent(username)}/events/public?per_page=20`,
        fetchImpl
      ).catch(() => ({ data: [], rateLimit: null })),
      fetchGitHubJson(
        `https://api.github.com/search/issues?q=author:${encodeURIComponent(username)}+type:pr+is:merged&sort=updated&order=desc&per_page=20`,
        fetchImpl
      ).catch(() => ({ data: { items: [], total_count: null }, rateLimit: null })),
      fetchContributionCalendar(username, fetchImpl),
    ]);

    const repos = Array.isArray(reposRes.data)
      ? reposRes.data.map((r) => ({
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
      : [];

    const recentActivity = Array.isArray(eventsRes.data)
      ? eventsRes.data.slice(0, 12).map((ev) => ({
          id: ev.id,
          type: ev.type,
          repoName: ev.repo?.name || '',
          createdAt: ev.created_at,
        }))
      : [];

    const mergedPRs = Array.isArray(prsRes.data?.items)
      ? prsRes.data.items.map((pr) => ({
          id: pr.id,
          number: pr.number,
          title: pr.title,
          htmlUrl: pr.html_url,
          repositoryUrl: pr.repository_url,
          repoFullName: pr.repository_url
            ? pr.repository_url.replace('https://api.github.com/repos/', '')
            : '',
          state: 'merged',
          closedAt: pr.closed_at,
          createdAt: pr.created_at,
        }))
      : [];

    const payload = {
      username,
      fetchedAt: new Date().toISOString(),
      rateLimit: reposRes.rateLimit || profileRes.rateLimit,
      profile: {
        login: profileRes.data.login,
        name: profileRes.data.name,
        avatarUrl: profileRes.data.avatar_url,
        htmlUrl: profileRes.data.html_url,
        bio: profileRes.data.bio,
        publicRepos: profileRes.data.public_repos,
        followers: profileRes.data.followers,
        following: profileRes.data.following,
      },
      repos,
      recentActivity,
      mergedPRs,
      mergedPRCount: typeof prsRes.data?.total_count === 'number' ? prsRes.data.total_count : null,
      contributionCalendar: calendar,
    };

    setCached(cacheKey, payload);
    return { ...payload, cached: false };
  } catch (err) {
    // Graceful stale-cache fallback if rate-limited or transient failure
    if (cached?.data) {
      return {
        ...cached.data,
        cached: true,
        stale: true,
        warning: err.message,
      };
    }
    throw err;
  }
}
