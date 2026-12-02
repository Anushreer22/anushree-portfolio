import { useState, useMemo } from 'react';
import { Search, Star, Layers, X } from 'lucide-react';
import { projects, PROJECT_CATEGORIES } from '../../data/projects';
import ProjectPreviewCard from '../projects/ProjectPreviewCard';

export default function ProjectsWindow({ reducedMotion = false }) {
  const [scope, setScope] = useState('all'); // 'all' | 'featured'
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [selectedTech, setSelectedTech] = useState('ALL');
  const [query, setQuery] = useState('');

  const allTechnologies = useMemo(() => {
    const set = new Set();
    projects.forEach((p) => p.technologies.forEach((t) => set.add(t)));
    return Array.from(set).sort();
  }, []);

  const filtered = useMemo(() => {
    return projects.filter((proj) => {
      if (scope === 'featured' && !proj.featured) return false;
      if (selectedCategory !== 'ALL' && !proj.categories.includes(selectedCategory)) {
        return false;
      }
      if (selectedTech !== 'ALL' && !proj.technologies.includes(selectedTech)) {
        return false;
      }
      const q = query.trim().toLowerCase();
      if (q) {
        const hit =
          proj.title.toLowerCase().includes(q) ||
          proj.shortDescription.toLowerCase().includes(q) ||
          proj.category.toLowerCase().includes(q) ||
          proj.technologies.some((t) => t.toLowerCase().includes(q));
        if (!hit) return false;
      }
      return true;
    });
  }, [scope, selectedCategory, selectedTech, query]);

  const hasActiveFilters =
    scope !== 'all' || selectedCategory !== 'ALL' || selectedTech !== 'ALL' || query.trim() !== '';

  const resetFilters = () => {
    setScope('all');
    setSelectedCategory('ALL');
    setSelectedTech('ALL');
    setQuery('');
  };

  return (
    <div className="space-y-5">
      {/* Top Controls: Featured/All + Search + Tech Select */}
      <div className="flex flex-col lg:flex-row gap-3">
        <div className="inline-flex p-0.5 rounded-lg bg-[#111923] border border-[#26332F] shrink-0 self-start">
          <button
            type="button"
            onClick={() => setScope('all')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md font-mono text-xs transition-colors ${
              scope === 'all'
                ? 'bg-[#16A078] text-[#090D12] font-semibold'
                : 'text-[#A6B6B0] hover:text-[#F2F5F4]'
            }`}
          >
            <Layers size={13} /> All ({projects.length})
          </button>
          <button
            type="button"
            onClick={() => setScope('featured')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md font-mono text-xs transition-colors ${
              scope === 'featured'
                ? 'bg-[#5CE0AD] text-[#090D12] font-semibold'
                : 'text-[#A6B6B0] hover:text-[#F2F5F4]'
            }`}
          >
            <Star size={13} /> Featured ({projects.filter((p) => p.featured).length})
          </button>
        </div>

        <div className="relative flex-1">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6E7E78]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects, architecture, or technologies..."
            aria-label="Search projects"
            className="w-full rounded-lg bg-[#111923] border border-[#26332F] focus:border-[#16A078] pl-9 pr-3 py-2 text-xs sm:text-sm text-[#F2F5F4] placeholder-[#6E7E78] outline-none"
          />
        </div>

        <select
          value={selectedTech}
          onChange={(e) => setSelectedTech(e.target.value)}
          aria-label="Filter by technology"
          className="rounded-lg bg-[#111923] border border-[#26332F] focus:border-[#16A078] px-3 py-2 font-mono text-xs text-[#F2F5F4] outline-none"
        >
          <option value="ALL">Tech: All</option>
          {allTechnologies.map((tech) => (
            <option key={tech} value={tech}>
              {tech}
            </option>
          ))}
        </select>
      </div>

      {/* Category Filter Pills */}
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
          All Categories
        </button>
        {PROJECT_CATEGORIES.map((cat) => (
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

        {hasActiveFilters && (
          <button
            type="button"
            onClick={resetFilters}
            className="ml-auto inline-flex items-center gap-1 font-mono text-[11px] text-[#5CE0AD] hover:underline"
          >
            <X size={12} /> Clear filters
          </button>
        )}
      </div>

      {/* Results Grid */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((project, index) => (
            <ProjectPreviewCard
              key={project.id}
              project={project}
              index={index}
              reducedMotion={reducedMotion}
              compact
              onSelectTech={(tech) => setSelectedTech(tech)}
            />
          ))}
        </div>
      ) : (
        <div className="p-8 text-center rounded-xl bg-[#111923] border border-[#26332F] space-y-3">
          <p className="text-sm text-[#A6B6B0]">No projects match the current filters.</p>
          <button
            type="button"
            onClick={resetFilters}
            className="font-mono text-xs px-3 py-1.5 rounded-lg bg-[#16A078] text-[#090D12] font-semibold"
          >
            Reset Filters
          </button>
        </div>
      )}
    </div>
  );
}
