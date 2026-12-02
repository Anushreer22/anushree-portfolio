import { Link } from 'react-router-dom';
import { ArrowLeft, FlaskConical } from 'lucide-react';
import EngineeringLab from '../components/lab/EngineeringLab';

export default function EngineeringLabPage() {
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
            to="/engineering-graph"
            className="font-mono text-xs px-3 py-1.5 rounded-lg bg-[#111923] border border-[#26332F] hover:border-[#16A078] text-[#5CE0AD]"
          >
            Engineering Graph →
          </Link>
        </div>

        <header className="rounded-2xl os-panel p-6 space-y-2">
          <div className="font-mono text-xs text-[#5CE0AD] flex items-center gap-2">
            <FlaskConical size={14} /> ENGINEERING LAB
          </div>
          <h1 className="font-heading text-2xl sm:text-4xl font-bold text-[#F2F5F4]">
            Research &amp; Technical Experiments
          </h1>
          <p className="text-sm text-[#A6B6B0] max-w-2xl">
            Structured hypotheses, methodologies, and planned benchmarks across Retrieval Systems, AI Agents, Backend Engineering, and Machine Learning.
          </p>
        </header>

        <EngineeringLab />
      </div>
    </div>
  );
}
