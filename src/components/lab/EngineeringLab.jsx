import { useState, useMemo } from 'react';
import { EXPERIMENT_CATEGORIES, experiments } from '../../data/experiments';
import ExperimentCard from './ExperimentCard';

export default function EngineeringLab() {
  const [selectedCategory, setSelectedCategory] = useState('ALL');

  const filtered = useMemo(() => {
    if (selectedCategory === 'ALL') return experiments;
    return experiments.filter((exp) => exp.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <div className="space-y-5">
      {/* Category Filter */}
      <div className="flex flex-wrap items-center gap-1.5">
        <button
          type="button"
          onClick={() => setSelectedCategory('ALL')}
          className={`font-mono text-[11px] px-2.5 py-1 rounded-md border transition-colors ${
            selectedCategory === 'ALL'
              ? 'bg-[#16A078] text-[#090D12] border-[#16A078] font-semibold'
              : 'bg-[#111923] text-[#A6B6B0] border-[#26332F] hover:border-[#16A078]'
          }`}
        >
          ALL ({experiments.length})
        </button>
        {EXPERIMENT_CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCategory(cat)}
            className={`font-mono text-[11px] px-2.5 py-1 rounded-md border transition-colors ${
              selectedCategory === cat
                ? 'bg-[#16A078] text-[#090D12] border-[#16A078] font-semibold'
                : 'bg-[#111923] text-[#A6B6B0] border-[#26332F] hover:border-[#16A078]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Experiment Cards */}
      <div className="space-y-3.5">
        {filtered.map((exp) => (
          <ExperimentCard key={exp.id} experiment={exp} />
        ))}
      </div>
    </div>
  );
}
