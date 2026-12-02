import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Github, ExternalLink, AlertCircle, CheckCircle2 } from 'lucide-react';

export default function ProjectPreviewCard({
  project,
  index = 0,
  reducedMotion = false,
  onSelectTech,
  compact = false,
}) {
  const isPending = project.status === 'Pending Verification';

  return (
    <motion.article
      initial={reducedMotion ? false : { opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: reducedMotion ? 0.05 : 0.3,
        delay: reducedMotion ? 0 : Math.min(index * 0.05, 0.25),
      }}
      whileHover={reducedMotion ? undefined : { y: -3 }}
      className="group rounded-xl bg-[#111923]/90 border border-[#26332F] hover:border-[#16A078]/70 transition-all flex flex-col justify-between overflow-hidden shadow-sm hover:shadow-[0_12px_32px_-12px_rgba(22,160,120,0.22)]"
    >
      {/* Technical Thumbnail / Blueprint Header */}
      <div>
        <div className="relative h-28 bg-[#090D12] border-b border-[#26332F] px-4 py-3 flex flex-col justify-between overflow-hidden">
          <div
            className="pointer-events-none absolute inset-0 opacity-35"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(38,51,47,0.4) 1px, transparent 1px), linear-gradient(to bottom, rgba(38,51,47,0.4) 1px, transparent 1px)',
              backgroundSize: '20px 20px',
            }}
          />
          <div className="relative z-10 flex items-center justify-between gap-2">
            <span className="font-mono text-[11px] text-[#5CE0AD]">
              [{project.number}] {project.category.toUpperCase()}
            </span>
            <span
              className={`inline-flex items-center gap-1 font-mono text-[10px] px-2 py-0.5 rounded border ${
                isPending
                  ? 'bg-amber-500/10 border-amber-500/35 text-amber-300'
                  : 'bg-[#16A078]/15 border-[#16A078]/35 text-[#5CE0AD]'
              }`}
            >
              {isPending ? <AlertCircle size={10} /> : <CheckCircle2 size={10} />}
              {project.status}
            </span>
          </div>

          <div className="relative z-10 flex items-end justify-between gap-2">
            <span className="font-heading text-base sm:text-lg font-bold text-[#F2F5F4] group-hover:text-[#5CE0AD] transition-colors truncate">
              {project.title}
            </span>
            {project.featured && (
              <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-[#151E27] border border-[#26332F] text-[#5CE0AD] shrink-0">
                FEATURED
              </span>
            )}
          </div>
        </div>

        {/* Body */}
        <div className={`${compact ? 'p-4' : 'p-5'} space-y-3.5`}>
          <p className="text-xs sm:text-sm text-[#A6B6B0] leading-relaxed">
            {project.shortDescription}
          </p>

          {/* Tech Stack */}
          <div className="flex flex-wrap gap-1.5">
            {project.technologies.slice(0, compact ? 5 : 7).map((tech) => (
              <button
                key={tech}
                type="button"
                onClick={() => onSelectTech && onSelectTech(tech)}
                className="font-mono text-[10.5px] px-2 py-0.5 rounded bg-[#090D12] border border-[#26332F] hover:border-[#5CE0AD] text-[#A6B6B0] hover:text-[#F2F5F4] transition-colors"
              >
                {tech}
              </button>
            ))}
            {project.technologies.length > (compact ? 5 : 7) && (
              <span className="font-mono text-[10.5px] px-1.5 py-0.5 text-[#6E7E78]">
                +{project.technologies.length - (compact ? 5 : 7)}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Footer Actions */}
      <div className={`${compact ? 'px-4 py-3' : 'px-5 py-3.5'} border-t border-[#26332F]/80 bg-[#090D12]/40 flex flex-wrap items-center justify-between gap-2`}>
        <Link
          to={`/projects/${project.slug}`}
          className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#5CE0AD] hover:text-[#F2F5F4] transition-colors"
        >
          View Case Study <ArrowUpRight size={14} />
        </Link>

        <div className="flex items-center gap-3">
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 font-mono text-[11px] text-[#A6B6B0] hover:text-[#F2F5F4]"
            >
              <Github size={13} /> Repo
            </a>
          ) : (
            <span className="inline-flex items-center gap-1 font-mono text-[10.5px] text-[#6E7E78]">
              <Github size={12} /> Link Pending
            </span>
          )}
        </div>
      </div>
    </motion.article>
  );
}
