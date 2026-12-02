import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import KnowledgeGraph from '../graph/KnowledgeGraph';
import GitHubDashboard from '../github/GitHubDashboard';
import AskAnushreeChat from '../assistant/AskAnushreeChat';

export default function PhaseModuleWindow({ appId, reducedMotion = false }) {
  if (appId === 'github') {
    return (
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[#26332F]">
          <span className="font-mono text-xs text-[#5CE0AD]">
            GITHUB INTELLIGENCE &amp; OPEN SOURCE
          </span>
          <div className="flex items-center gap-2">
            <Link
              to="/opensource"
              className="inline-flex items-center gap-1 font-mono text-xs px-2.5 py-1 rounded-md bg-[#111923] border border-[#26332F] hover:border-[#16A078] text-[#F2F5F4]"
            >
              Command Center <ArrowUpRight size={12} />
            </Link>
            <Link
              to="/opensource/github"
              className="inline-flex items-center gap-1 font-mono text-xs px-2.5 py-1 rounded-md bg-[#16A078] text-[#090D12] font-semibold"
            >
              Full Dashboard <ArrowUpRight size={12} />
            </Link>
          </div>
        </div>
        <GitHubDashboard compact />
      </div>
    );
  }

  if (appId === 'graph') {
    return (
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[#26332F]">
          <span className="font-mono text-xs text-[#5CE0AD]">
            INTERACTIVE KNOWLEDGE GRAPH
          </span>
          <Link
            to="/engineering-graph"
            className="inline-flex items-center gap-1 font-mono text-xs px-2.5 py-1 rounded-md bg-[#16A078] text-[#090D12] font-semibold"
          >
            Expand Full Graph <ArrowUpRight size={12} />
          </Link>
        </div>
        <KnowledgeGraph reducedMotion={reducedMotion} compact />
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[#26332F]">
        <span className="font-mono text-xs text-[#5CE0AD]">
          ASK ANUSHREE // AI ASSISTANT
        </span>
        <Link
          to="/assistant"
          className="inline-flex items-center gap-1 font-mono text-xs px-2.5 py-1 rounded-md bg-[#16A078] text-[#090D12] font-semibold"
        >
          Open Full View <ArrowUpRight size={12} />
        </Link>
      </div>
      <AskAnushreeChat reducedMotion={reducedMotion} compact />
    </div>
  );
}
