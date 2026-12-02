import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import request from 'supertest';
import app from '../src/app.js';
import { clearGitHubCache } from '../src/services/github.service.js';

describe('GitHub Intelligence API (/api/github/overview)', () => {
  const originalFetch = global.fetch;

  beforeEach(() => {
    clearGitHubCache();
  });

  afterEach(() => {
    global.fetch = originalFetch;
    vi.restoreAllMocks();
  });

  it('should aggregate GitHub profile, repos, PRs, and cache subsequent calls', async () => {
    const mockFetch = vi.fn().mockImplementation(async (url) => {
      const headers = new Headers({
        'x-ratelimit-limit': '60',
        'x-ratelimit-remaining': '58',
      });

      if (url.includes('/repos')) {
        return {
          ok: true,
          status: 200,
          headers,
          json: async () => [
            {
              id: 1,
              name: 'RecallOps-AI',
              full_name: 'Anushreer22/RecallOps-AI',
              description: 'Persistent incident memory',
              html_url: 'https://github.com/Anushreer22/RecallOps-AI',
              language: 'Python',
              topics: ['ai-agents'],
              stargazers_count: 5,
              forks_count: 1,
              open_issues_count: 0,
              fork: false,
              updated_at: '2026-11-01T00:00:00Z',
              pushed_at: '2026-11-01T00:00:00Z',
            },
          ],
        };
      }

      if (url.includes('/events/public')) {
        return {
          ok: true,
          status: 200,
          headers,
          json: async () => [
            {
              id: 'ev1',
              type: 'PushEvent',
              repo: { name: 'Anushreer22/RecallOps-AI' },
              created_at: '2026-11-01T00:00:00Z',
            },
          ],
        };
      }

      if (url.includes('/search/issues')) {
        return {
          ok: true,
          status: 200,
          headers,
          json: async () => ({
            total_count: 1,
            items: [
              {
                id: 101,
                number: 12,
                title: 'Fix memory rehydration',
                html_url: 'https://github.com/Anushreer22/RecallOps-AI/pull/12',
                repository_url: 'https://api.github.com/repos/Anushreer22/RecallOps-AI',
                closed_at: '2026-11-01T00:00:00Z',
                created_at: '2026-10-31T00:00:00Z',
              },
            ],
          }),
        };
      }

      return {
        ok: true,
        status: 200,
        headers,
        json: async () => ({
          login: 'Anushreer22',
          name: 'Anushree R',
          avatar_url: 'https://avatars.githubusercontent.com/u/1',
          html_url: 'https://github.com/Anushreer22',
          bio: 'AI & ML Student',
          public_repos: 12,
          followers: 10,
          following: 5,
        }),
      };
    });

    global.fetch = mockFetch;

    // First call hits GitHub API
    const res1 = await request(app).get('/api/github/overview');
    expect(res1.status).toBe(200);
    expect(res1.body.success).toBe(true);
    expect(res1.body.data.cached).toBe(false);
    expect(res1.body.data.repos).toHaveLength(1);
    expect(res1.body.data.mergedPRs).toHaveLength(1);
    expect(res1.body.data.contributionCalendar.available).toBe(false);

    // Second call uses in-memory cache
    const res2 = await request(app).get('/api/github/overview');
    expect(res2.status).toBe(200);
    expect(res2.body.data.cached).toBe(true);
  });

  it('should return 429 gracefully when GitHub API rate limit is exceeded', async () => {
    global.fetch = vi.fn().mockResolvedValue({
      ok: false,
      status: 403,
      headers: new Headers({
        'x-ratelimit-limit': '60',
        'x-ratelimit-remaining': '0',
      }),
      json: async () => ({ message: 'API rate limit exceeded' }),
    });

    const res = await request(app).get('/api/github/overview');
    expect(res.status).toBe(429);
    expect(res.body.success).toBe(false);
    expect(res.body.error).toContain('rate limit');
  });
});
