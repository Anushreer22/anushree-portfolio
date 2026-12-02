import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Award, GitPullRequest, ExternalLink, Calendar, AlertTriangle } from 'lucide-react';
import { openSourceAchievements } from '../../data/contributions';
import { fetchGitHubOverview } from '../../lib/github/client';

export default function OpenSourceCommandCenter() {
  const [mergedPRs, setMergedPRs] = useState([]);
  const [loadingPRs, setLoadingPRs] = useState(true);
  const [prError, setPrError] = useState(null);

  useEffect(() => {
    let active = true;
    fetchGitHubOverview('Anushreer22')
      .then((res) => {
        if (!active) return;
        setMergedPRs(res?.mergedPRs || []);
      })
      .catch((err) => {
        if (!active) return;
        setPrError(err.message);
      })
      .finally(() => {
        if (active) setLoadingPRs(false);
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="space-y-8">
      {/* Achievement Overview */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {openSourceAchievements.map((item) => (
          <div
            key={item.id}
            className="rounded-xl bg-[#111923] border border-[#26332F] p-5 flex flex-col justify-between space-y-4"
          >
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <Award size={16} className="text-[#5CE0AD]" />
                <span className="font-mono text-[10.5px] text-[#6E7E78]">{item.period}</span>
              </div>
              <h3 className="font-heading text-base font-bold text-[#F2F5F4]">
                {item.organization}
              </h3>
              <div className="inline-block font-mono text-[11px] px-2.5 py-0.5 rounded bg-[#16A078]/15 border border-[#16A078]/40 text-[#5CE0AD]">
                {item.badge}
              </div>
              <p className="text-xs text-[#A6B6B0] leading-relaxed">{item.summary}</p>
            </div>

            <div className="space-y-2.5 pt-2 border-t border-[#26332F]/70">
              <div className="flex flex-wrap gap-1.5">
                {item.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono text-[10px] px-2 py-0.5 rounded bg-[#090D12] border border-[#26332F] text-[#A6B6B0]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <p className="font-mono text-[10px] text-amber-300/80 flex items-center gap-1">
                <AlertTriangle size={11} /> {item.verificationNote}
              </p>
            </div>
          </div>
        ))}
      </section>

      {/* Contribution Timeline */}
      <section className="rounded-xl bg-[#111923] border border-[#26332F] p-6 space-y-4">
        <h2 className="font-mono text-xs uppercase tracking-wider text-[#5CE0AD] flex items-center gap-2">
          <Calendar size={14} /> Contribution Timeline
        </h2>
        <div className="border-l border-[#26332F] pl-5 space-y-4 ml-2">
          {openSourceAchievements.map((item) => (
            <div key={item.id} className="relative">
              <span className="absolute -left-[25px] top-1.5 h-2.5 w-2.5 rounded-full bg-[#16A078]" />
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-heading text-sm font-semibold text-[#F2F5F4]">
                  {item.organization}
                </span>
                <span className="font-mono text-[11px] text-[#5CE0AD]">{item.period}</span>
              </div>
              <p className="text-xs text-[#A6B6B0] mt-1">{item.summary}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Live Merged Pull Requests from GitHub API */}
      <section className="rounded-xl bg-[#111923] border border-[#26332F] p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-mono text-xs uppercase tracking-wider text-[#5CE0AD] flex items-center gap-2">
            <GitPullRequest size={14} /> Verified Merged Pull Requests (GitHub API)
          </h2>
          <Link
            to="/opensource/github"
            className="font-mono text-xs text-[#5CE0AD] hover:underline"
          >
            Open GitHub Intelligence Dashboard →
          </Link>
        </div>

        {loadingPRs ? (
          <div className="space-y-2 animate-pulse">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-14 rounded-lg bg-[#090D12] border border-[#26332F]" />
            ))}
          </div>
        ) : prError ? (
          <p className="text-xs text-[#A6B6B0]">
            GitHub API unavailable ({prError}). Visit{' '}
            <a href="https://github.com/Anushreer22" target="_blank" rel="noreferrer" className="text-[#5CE0AD] underline">
              github.com/Anushreer22
            </a>{' '}
            directly.
          </p>
        ) : mergedPRs.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {mergedPRs.slice(0, 10).map((pr) => (
              <a
                key={pr.id}
                href={pr.htmlUrl}
                target="_blank"
                rel="noreferrer"
                className="p-3.5 rounded-lg bg-[#090D12] border border-[#26332F] hover:border-[#16A078] transition-colors flex items-start justify-between gap-3"
              >
                <div className="min-w-0 space-y-1">
                  <div className="text-xs sm:text-sm font-medium text-[#F2F5F4] truncate">
                    {pr.title}
                  </div>
                  <div className="font-mono text-[11px] text-[#A6B6B0]">
                    {pr.repoFullName} · PR #{pr.number} · <span className="text-[#5CE0AD]">MERGED</span>
                  </div>
                </div>
                <ExternalLink size={14} className="text-[#6E7E78] shrink-0 mt-0.5" />
              </a>
            ))}
          </div>
        ) : (
          <p className="text-xs text-[#A6B6B0]">
            No public merged PRs returned by the GitHub Search API for this query.
          </p>
        )}
      </section>
    </div>
  );
}
