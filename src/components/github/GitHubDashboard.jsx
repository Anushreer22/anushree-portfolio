import { useState, useEffect, useMemo } from 'react';
import {
  Github,
  Star,
  GitFork,
  RefreshCw,
  AlertCircle,
  GitPullRequest,
  Activity,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { fetchGitHubOverview } from '../../lib/github/client';
import { projects } from '../../data/projects';
import ContributionHeatmap from './ContributionHeatmap';

const PAGE_SIZE = 6;

export default function GitHubDashboard({ compact = false }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [languageFilter, setLanguageFilter] = useState('ALL');
  const [topicFilter, setTopicFilter] = useState('ALL');
  const [sortBy, setSortBy] = useState('updated');
  const [onlySelected, setOnlySelected] = useState(false);
  const [page, setPage] = useState(1);

  const selectedRepoNames = useMemo(() => {
    const names = new Set();
    projects.forEach((p) => {
      if (p.githubUrl) {
        const parts = p.githubUrl.replace(/\/+$/, '').split('/');
        const repoName = parts[parts.length - 1];
        if (repoName) names.add(repoName.toLowerCase());
      }
    });
    return names;
  }, []);

  const loadData = async (forceRefresh = false) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetchGitHubOverview('Anushreer22', { forceRefresh });
      setData(res);
    } catch (err) {
      setError(err.message || 'Failed to load GitHub data.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData(false);
  }, []);

  const languages = useMemo(() => {
    if (!data?.repos) return [];
    const set = new Set();
    data.repos.forEach((r) => {
      if (r.language) set.add(r.language);
    });
    return Array.from(set).sort();
  }, [data]);

  const topics = useMemo(() => {
    if (!data?.repos) return [];
    const set = new Set();
    data.repos.forEach((r) => r.topics?.forEach((t) => set.add(t)));
    return Array.from(set).sort();
  }, [data]);

  const filteredRepos = useMemo(() => {
    if (!data?.repos) return [];
    let list = data.repos.filter((repo) => {
      if (languageFilter !== 'ALL' && repo.language !== languageFilter) return false;
      if (topicFilter !== 'ALL' && !repo.topics?.includes(topicFilter)) return false;
      if (onlySelected && !selectedRepoNames.has(repo.name.toLowerCase())) return false;
      return true;
    });

    if (sortBy === 'stars') {
      list = [...list].sort((a, b) => b.stars - a.stars);
    } else {
      list = [...list].sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));
    }
    return list;
  }, [data, languageFilter, topicFilter, onlySelected, sortBy, selectedRepoNames]);

  const totalPages = Math.max(1, Math.ceil(filteredRepos.length / PAGE_SIZE));
  const paginatedRepos = filteredRepos.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  useEffect(() => {
    setPage(1);
  }, [languageFilter, topicFilter, onlySelected, sortBy]);

  if (loading) {
    return (
      <div className="space-y-4 animate-pulse" aria-label="Loading GitHub intelligence">
        <div className="h-24 rounded-xl bg-[#111923] border border-[#26332F]" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-32 rounded-xl bg-[#111923] border border-[#26332F]" />
          ))}
        </div>
      </div>
    );
  }

  if (error && !data) {
    return (
      <div className="rounded-xl bg-[#111923] border border-rose-500/35 p-6 space-y-3" role="alert">
        <div className="flex items-center gap-2 text-rose-300 font-mono text-xs">
          <AlertCircle size={16} /> GITHUB API NOTICE
        </div>
        <p className="text-sm text-[#A6B6B0]">{error}</p>
        <div className="flex flex-wrap gap-3 pt-1">
          <button
            type="button"
            onClick={() => loadData(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#16A078] text-[#090D12] font-mono text-xs font-semibold"
          >
            <RefreshCw size={13} /> Retry
          </button>
          <a
            href="https://github.com/Anushreer22"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#151E27] border border-[#26332F] text-xs font-mono text-[#F2F5F4]"
          >
            Open GitHub Directly <ExternalLink size={13} />
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {/* Profile Summary Header */}
      {data?.profile && (
        <div className="rounded-xl bg-[#111923] border border-[#26332F] p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <img
              src={data.profile.avatarUrl}
              alt={data.profile.login}
              className="h-12 w-12 rounded-xl border border-[#16A078]/60"
            />
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-heading text-base sm:text-lg font-bold text-[#F2F5F4]">
                  {data.profile.name || data.profile.login}
                </h3>
                <span className="font-mono text-[11px] text-[#5CE0AD]">@{data.profile.login}</span>
              </div>
              <p className="text-xs text-[#A6B6B0]">
                {data.profile.publicRepos} Public Repos · {data.profile.followers} Followers
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => loadData(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#151E27] border border-[#26332F] hover:border-[#16A078] font-mono text-xs text-[#A6B6B0] hover:text-[#F2F5F4]"
            >
              <RefreshCw size={13} /> Refresh
            </button>
            <a
              href={data.profile.htmlUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#16A078] text-[#090D12] font-mono text-xs font-semibold"
            >
              <Github size={14} /> GitHub <ExternalLink size={12} />
            </a>
          </div>
        </div>
      )}

      {/* Contribution Heatmap */}
      <ContributionHeatmap calendar={data?.contributionCalendar} />

      {/* Repository Filters */}
      <div className="flex flex-wrap items-center gap-2.5">
        <select
          value={languageFilter}
          onChange={(e) => setLanguageFilter(e.target.value)}
          aria-label="Filter by language"
          className="rounded-lg bg-[#111923] border border-[#26332F] px-3 py-1.5 font-mono text-xs text-[#F2F5F4] outline-none"
        >
          <option value="ALL">Language: All</option>
          {languages.map((lang) => (
            <option key={lang} value={lang}>
              {lang}
            </option>
          ))}
        </select>

        {topics.length > 0 && (
          <select
            value={topicFilter}
            onChange={(e) => setTopicFilter(e.target.value)}
            aria-label="Filter by topic"
            className="rounded-lg bg-[#111923] border border-[#26332F] px-3 py-1.5 font-mono text-xs text-[#F2F5F4] outline-none"
          >
            <option value="ALL">Topic: All</option>
            {topics.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        )}

        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          aria-label="Sort repositories"
          className="rounded-lg bg-[#111923] border border-[#26332F] px-3 py-1.5 font-mono text-xs text-[#F2F5F4] outline-none"
        >
          <option value="updated">Sort: Recently Updated</option>
          <option value="stars">Sort: Most Stars</option>
        </select>

        <button
          type="button"
          onClick={() => setOnlySelected((v) => !v)}
          className={`font-mono text-xs px-3 py-1.5 rounded-lg border transition-colors ${
            onlySelected
              ? 'bg-[#16A078] text-[#090D12] border-[#16A078] font-semibold'
              : 'bg-[#111923] border-[#26332F] text-[#A6B6B0] hover:border-[#16A078]'
          }`}
        >
          Selected Portfolio Repos
        </button>

        <span className="ml-auto font-mono text-[11px] text-[#6E7E78]">
          {filteredRepos.length} repositories
        </span>
      </div>

      {/* Repositories Grid */}
      {paginatedRepos.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {paginatedRepos.map((repo) => (
            <a
              key={repo.id}
              href={repo.htmlUrl}
              target="_blank"
              rel="noreferrer"
              className="group p-4 rounded-xl bg-[#111923] border border-[#26332F] hover:border-[#16A078] transition-colors flex flex-col justify-between space-y-3"
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-heading text-sm sm:text-base font-semibold text-[#F2F5F4] group-hover:text-[#5CE0AD] truncate">
                    {repo.name}
                  </span>
                  <ExternalLink size={13} className="text-[#6E7E78] group-hover:text-[#5CE0AD] shrink-0" />
                </div>
                <p className="text-xs text-[#A6B6B0] line-clamp-2 leading-relaxed">
                  {repo.description || 'No description provided in repository.'}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#26332F]/70 font-mono text-[11px] text-[#A6B6B0]">
                <div className="flex items-center gap-3">
                  {repo.language && <span className="text-[#5CE0AD]">{repo.language}</span>}
                  <span className="inline-flex items-center gap-1">
                    <Star size={12} /> {repo.stars}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <GitFork size={12} /> {repo.forks}
                  </span>
                </div>
                <span className="text-[#6E7E78]">
                  {new Date(repo.updatedAt).toLocaleDateString()}
                </span>
              </div>
            </a>
          ))}
        </div>
      ) : (
        <div className="p-6 text-center rounded-xl bg-[#111923] border border-[#26332F] text-xs text-[#A6B6B0]">
          No repositories match the selected filters.
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-3">
          <button
            type="button"
            disabled={page <= 1}
            onClick={() => setPage((p) => p - 1)}
            className="p-1.5 rounded-lg bg-[#111923] border border-[#26332F] disabled:opacity-40 text-[#F2F5F4]"
            aria-label="Previous page"
          >
            <ChevronLeft size={15} />
          </button>
          <span className="font-mono text-xs text-[#A6B6B0]">
            Page {page} of {totalPages}
          </span>
          <button
            type="button"
            disabled={page >= totalPages}
            onClick={() => setPage((p) => p + 1)}
            className="p-1.5 rounded-lg bg-[#111923] border border-[#26332F] disabled:opacity-40 text-[#F2F5F4]"
            aria-label="Next page"
          >
            <ChevronRight size={15} />
          </button>
        </div>
      )}

      {/* Merged PRs & Recent Activity (hidden in compact modal if desired, or shown cleanly) */}
      {!compact && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="rounded-xl bg-[#111923] border border-[#26332F] p-4 space-y-3">
            <h4 className="font-mono text-xs uppercase tracking-wider text-[#5CE0AD] flex items-center gap-2">
              <GitPullRequest size={14} /> Recent Merged Pull Requests
            </h4>
            {data?.mergedPRs?.length > 0 ? (
              <div className="space-y-2">
                {data.mergedPRs.slice(0, 6).map((pr) => (
                  <a
                    key={pr.id}
                    href={pr.htmlUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="block p-2.5 rounded-lg bg-[#090D12] border border-[#26332F] hover:border-[#16A078] transition-colors"
                  >
                    <div className="text-xs font-medium text-[#F2F5F4] truncate">{pr.title}</div>
                    <div className="font-mono text-[10.5px] text-[#6E7E78] mt-0.5">
                      {pr.repoFullName} #{pr.number}
                    </div>
                  </a>
                ))}
              </div>
            ) : (
              <p className="text-xs text-[#A6B6B0]">
                No public merged PRs returned in current API response.
              </p>
            )}
          </div>

          <div className="rounded-xl bg-[#111923] border border-[#26332F] p-4 space-y-3">
            <h4 className="font-mono text-xs uppercase tracking-wider text-[#5CE0AD] flex items-center gap-2">
              <Activity size={14} /> Recent Public Activity
            </h4>
            {data?.recentActivity?.length > 0 ? (
              <div className="space-y-2">
                {data.recentActivity.slice(0, 6).map((ev) => (
                  <div
                    key={ev.id}
                    className="p-2.5 rounded-lg bg-[#090D12] border border-[#26332F] flex items-center justify-between gap-2 text-xs"
                  >
                    <span className="text-[#F2F5F4] truncate">
                      <span className="font-mono text-[#5CE0AD]">{ev.type.replace('Event', '')}</span> · {ev.repoName}
                    </span>
                    <span className="font-mono text-[10px] text-[#6E7E78] shrink-0">
                      {new Date(ev.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-[#A6B6B0]">No recent public events returned.</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
