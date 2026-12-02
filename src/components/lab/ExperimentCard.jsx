import { useState } from 'react';
import { FlaskConical, ChevronDown, ChevronUp, Github, ExternalLink, Clock } from 'lucide-react';

export default function ExperimentCard({ experiment }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <article className="rounded-xl bg-[#111923] border border-[#26332F] hover:border-[#16A078]/60 transition-colors overflow-hidden">
      <button
        type="button"
        onClick={() => setExpanded((v) => !v)}
        className="w-full text-left p-5 flex items-start justify-between gap-4"
      >
        <div className="space-y-2 min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-[10.5px] px-2 py-0.5 rounded bg-[#151E27] border border-[#26332F] text-[#5CE0AD]">
              {experiment.category}
            </span>
            <span className="inline-flex items-center gap-1 font-mono text-[10.5px] px-2 py-0.5 rounded bg-amber-500/10 border border-amber-500/35 text-amber-300">
              <Clock size={10} />
              {experiment.status === 'planned' ? 'Planned Experiment' : 'Completed'}
            </span>
          </div>

          <h3 className="font-heading text-base sm:text-lg font-semibold text-[#F2F5F4] flex items-center gap-2">
            <FlaskConical size={16} className="text-[#5CE0AD] shrink-0" />
            {experiment.title}
          </h3>

          <p className="text-xs sm:text-sm text-[#A6B6B0] leading-relaxed">
            {experiment.objective}
          </p>
        </div>

        <span className="text-[#A6B6B0] shrink-0 mt-1">
          {expanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
        </span>
      </button>

      {expanded && (
        <div className="px-5 pb-5 pt-3 border-t border-[#26332F]/80 space-y-4 text-xs sm:text-sm">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="p-3.5 rounded-lg bg-[#090D12] border border-[#26332F]">
              <div className="font-mono text-[10px] text-[#5CE0AD] mb-1">HYPOTHESIS</div>
              <p className="text-xs text-[#A6B6B0] leading-relaxed">{experiment.hypothesis}</p>
            </div>
            <div className="p-3.5 rounded-lg bg-[#090D12] border border-[#26332F]">
              <div className="font-mono text-[10px] text-[#5CE0AD] mb-1">METHODOLOGY</div>
              <p className="text-xs text-[#A6B6B0] leading-relaxed">{experiment.methodology}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="p-3.5 rounded-lg bg-[#090D12] border border-[#26332F]">
              <div className="font-mono text-[10px] text-[#5CE0AD] mb-1">DATASET &amp; METRICS</div>
              <p className="text-xs text-[#A6B6B0] mb-2">{experiment.dataset}</p>
              <div className="flex flex-wrap gap-1.5">
                {experiment.metrics.map((m) => (
                  <span
                    key={m}
                    className="font-mono text-[10px] px-2 py-0.5 rounded bg-[#111923] border border-[#26332F] text-[#A6B6B0]"
                  >
                    {m}
                  </span>
                ))}
              </div>
            </div>

            <div className="p-3.5 rounded-lg bg-[#090D12] border border-[#26332F]">
              <div className="font-mono text-[10px] text-[#5CE0AD] mb-1">RESULTS &amp; CONCLUSION</div>
              <p className="text-xs text-[#F2F5F4]/90 mb-1.5">{experiment.results}</p>
              <p className="text-xs text-[#A6B6B0]">{experiment.conclusion}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div className="flex flex-wrap gap-1.5">
              {experiment.tools.map((tool) => (
                <span
                  key={tool}
                  className="font-mono text-[10.5px] px-2 py-0.5 rounded bg-[#090D12] border border-[#26332F] text-[#F2F5F4]"
                >
                  {tool}
                </span>
              ))}
            </div>

            {experiment.githubUrl && (
              <a
                href={experiment.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-xs text-[#5CE0AD] hover:underline"
              >
                <Github size={13} /> Reference Repo <ExternalLink size={12} />
              </a>
            )}
          </div>
        </div>
      )}
    </article>
  );
}
