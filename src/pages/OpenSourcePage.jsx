import { Link } from 'react-router-dom';
import { ArrowLeft, GitPullRequest, Github } from 'lucide-react';
import OpenSourceCommandCenter from '../components/opensource/OpenSourceCommandCenter';

export default function OpenSourcePage() {
  return (
    <div className="min-h-[calc(100vh-52px)] os-grid-bg py-8 sm:py-10 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 font-mono text-xs text-[#A6B6B0] hover:text-[#5CE0AD]"
          >
            <ArrowLeft size={14} /> Back to Explorer Desktop
          </Link>
          <Link
            to="/opensource/github"
            className="inline-flex items-center gap-1.5 font-mono text-xs px-3 py-1.5 rounded-lg bg-[#16A078] text-[#090D12] font-semibold"
          >
            <Github size={13} /> GitHub Intelligence Dashboard
          </Link>
        </div>

        <header className="rounded-2xl os-panel p-6 space-y-2">
          <div className="font-mono text-xs text-[#5CE0AD] flex items-center gap-2">
            <GitPullRequest size={14} /> OPEN-SOURCE COMMAND CENTER
          </div>
          <h1 className="font-heading text-2xl sm:text-4xl font-bold text-[#F2F5F4]">
            Open-Source Contributions &amp; Programs
          </h1>
          <p className="text-sm text-[#A6B6B0] max-w-2xl">
            Verified programs, contribution timeline, and live merged pull requests fetched from GitHub.
          </p>
        </header>

        <OpenSourceCommandCenter />
      </div>
    </div>
  );
}
