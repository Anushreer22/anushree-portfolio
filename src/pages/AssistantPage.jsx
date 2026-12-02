import { Link } from 'react-router-dom';
import { ArrowLeft, Bot } from 'lucide-react';
import AskAnushreeChat from '../components/assistant/AskAnushreeChat';

export default function AssistantPage({ reducedMotion }) {
  return (
    <div className="min-h-[calc(100vh-52px)] os-grid-bg py-6 sm:py-8 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 font-mono text-xs text-[#A6B6B0] hover:text-[#5CE0AD]"
          >
            <ArrowLeft size={14} /> Back to Explorer Desktop
          </Link>
          <Link
            to="/recruiter"
            className="font-mono text-xs px-3 py-1.5 rounded-lg bg-[#111923] border border-[#26332F] hover:border-[#16A078] text-[#5CE0AD]"
          >
            Recruiter Mode
          </Link>
        </div>

        <header className="rounded-2xl os-panel px-5 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="h-9 w-9 rounded-lg bg-[#16A078]/15 border border-[#16A078]/40 flex items-center justify-center text-[#5CE0AD]">
              <Bot size={18} />
            </span>
            <div>
              <h1 className="font-heading text-lg sm:text-xl font-bold text-[#F2F5F4]">
                ASK ANUSHREE — AI Portfolio Assistant
              </h1>
              <p className="text-xs text-[#A6B6B0]">
                Hybrid BM25 + vector retrieval grounded in verified portfolio records.
              </p>
            </div>
          </div>
        </header>

        <AskAnushreeChat reducedMotion={reducedMotion} />
      </div>
    </div>
  );
}
