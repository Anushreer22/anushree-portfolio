import { useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  Github,
  ExternalLink,
  AlertTriangle,
  CheckCircle2,
  Code2,
  Image as ImageIcon,
  Briefcase,
} from 'lucide-react';
import { projects } from '../data/projects';
import ArchitectureDiagram from '../components/projects/ArchitectureDiagram';

const SECTION_LINKS = [
  ['overview', 'Overview'],
  ['problem', 'Problem & Motivation'],
  ['solution', 'Solution & Architecture'],
  ['implementation', 'Implementation'],
  ['challenges', 'Challenges & Decisions'],
  ['testing', 'Testing & Results'],
];

export default function ProjectCaseStudyPage({ reducedMotion }) {
  const { slug } = useParams();
  const navigate = useNavigate();

  const project = projects.find((p) => p.slug === slug);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
  }, [slug, reducedMotion]);

  if (!project) {
    return (
      <div className="min-h-[calc(100vh-52px)] os-grid-bg flex items-center justify-center px-4">
        <div className="max-w-md w-full rounded-2xl os-panel p-8 text-center space-y-4">
          <div className="font-mono text-xs text-[#5CE0AD]">404 // CASE STUDY NOT FOUND</div>
          <h1 className="font-heading text-2xl font-bold text-[#F2F5F4]">
            Project "{slug}" not found
          </h1>
          <p className="text-sm text-[#A6B6B0]">
            The requested case study does not exist in the structured project registry.
          </p>
          <button
            type="button"
            onClick={() => navigate('/')}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#16A078] text-[#090D12] font-mono text-xs font-semibold"
          >
            <ArrowLeft size={14} /> Back to Workspace
          </button>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      initial={reducedMotion ? false : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reducedMotion ? 0.05 : 0.3 }}
      className="min-h-[calc(100vh-52px)] os-grid-bg py-8 sm:py-12 px-4 sm:px-6"
    >
      <div className="max-w-5xl mx-auto space-y-8">
        {/* Top Back Navigation */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-2 font-mono text-xs text-[#A6B6B0] hover:text-[#5CE0AD] transition-colors"
          >
            <ArrowLeft size={14} /> Back to Projects
          </button>

          <div className="flex items-center gap-2">
            <Link
              to="/"
              className="font-mono text-xs px-3 py-1.5 rounded-lg bg-[#111923] border border-[#26332F] hover:border-[#16A078] text-[#A6B6B0] hover:text-[#F2F5F4]"
            >
              Explorer Desktop
            </Link>
            <Link
              to="/recruiter"
              className="inline-flex items-center gap-1.5 font-mono text-xs px-3 py-1.5 rounded-lg bg-[#111923] border border-[#26332F] hover:border-[#16A078] text-[#5CE0AD]"
            >
              <Briefcase size={12} /> Recruiter Mode
            </Link>
          </div>
        </div>

        {/* 1. Project Hero */}
        <header className="rounded-2xl os-panel p-6 sm:p-9 space-y-5">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="font-mono text-xs text-[#5CE0AD]">[{project.number}]</span>
            <span className="font-mono text-[11px] px-2.5 py-0.5 rounded bg-[#151E27] border border-[#26332F] text-[#A6B6B0]">
              {project.category}
            </span>
            <span className="font-mono text-[11px] px-2.5 py-0.5 rounded bg-[#16A078]/15 border border-[#16A078]/40 text-[#5CE0AD]">
              {project.status}
            </span>
          </div>

          <h1 className="font-heading text-3xl sm:text-5xl font-bold text-[#F2F5F4] tracking-tight">
            {project.title}
          </h1>

          <p className="text-sm sm:text-base text-[#A6B6B0] max-w-3xl leading-relaxed">
            {project.shortDescription}
          </p>

          {/* 14. GitHub Link */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#16A078] hover:bg-[#1bb589] text-[#090D12] font-mono text-xs font-semibold"
              >
                <Github size={15} /> View GitHub Repository <ExternalLink size={13} />
              </a>
            ) : (
              <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#111923] border border-[#26332F] font-mono text-xs text-[#6E7E78]">
                <Github size={14} /> GitHub URL pending verification
              </span>
            )}
          </div>
        </header>

        {/* Verification Notice if fields are flagged */}
        {project.verificationRequired?.length > 0 && (
          <div className="rounded-xl border border-amber-500/30 bg-amber-500/5 p-4 flex items-start gap-3">
            <AlertTriangle size={16} className="text-amber-300 shrink-0 mt-0.5" />
            <div className="text-xs text-[#A6B6B0] space-y-1">
              <div className="font-mono text-amber-300 font-semibold">
                VERIFICATION FLAGS (Editable in src/data/projects.js)
              </div>
              <p>
                Pending items: {project.verificationRequired.join(' · ')}
              </p>
            </div>
          </div>
        )}

        {/* Sticky Section Navigation */}
        <nav
          aria-label="Case study sections"
          className="sticky top-14 z-20 flex items-center gap-2 overflow-x-auto py-2.5 px-3 rounded-xl bg-[#090D12]/90 backdrop-blur-md border border-[#26332F]"
        >
          {SECTION_LINKS.map(([id, label]) => (
            <a
              key={id}
              href={`#${id}`}
              className="font-mono text-[11px] px-2.5 py-1 rounded-md text-[#A6B6B0] hover:text-[#5CE0AD] hover:bg-[#111923] whitespace-nowrap transition-colors"
            >
              {label}
            </a>
          ))}
        </nav>

        {/* 2. Overview & 7. Technology Stack */}
        <section id="overview" className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 rounded-2xl bg-[#111923] border border-[#26332F] p-6 space-y-3">
            <h2 className="font-mono text-xs uppercase tracking-wider text-[#5CE0AD]">
              01 // Project Overview
            </h2>
            <p className="text-sm sm:text-[15px] text-[#F2F5F4]/90 leading-relaxed">
              {project.overview}
            </p>
          </div>

          <div className="rounded-2xl bg-[#111923] border border-[#26332F] p-6 space-y-3">
            <h2 className="font-mono text-xs uppercase tracking-wider text-[#5CE0AD]">
              02 // Technology Stack
            </h2>
            <div className="flex flex-wrap gap-1.5">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="font-mono text-[11px] px-2.5 py-1 rounded-md bg-[#090D12] border border-[#26332F] hover:border-[#5CE0AD] text-[#F2F5F4] transition-colors"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Problem & 4. Motivation */}
        <section id="problem" className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-2xl bg-[#111923] border border-[#26332F] p-6 space-y-2.5">
            <h2 className="font-mono text-xs uppercase tracking-wider text-[#5CE0AD]">
              03 // Problem Statement
            </h2>
            <p className="text-sm text-[#A6B6B0] leading-relaxed">{project.problem}</p>
          </div>

          <div className="rounded-2xl bg-[#111923] border border-[#26332F] p-6 space-y-2.5">
            <h2 className="font-mono text-xs uppercase tracking-wider text-[#5CE0AD]">
              04 // Motivation
            </h2>
            <p className="text-sm text-[#A6B6B0] leading-relaxed">{project.motivation}</p>
          </div>
        </section>

        {/* 5. Solution & 6. Architecture Diagram */}
        <section id="solution" className="space-y-5">
          <div className="rounded-2xl bg-[#111923] border border-[#26332F] p-6 space-y-2.5">
            <h2 className="font-mono text-xs uppercase tracking-wider text-[#5CE0AD]">
              05 // Solution
            </h2>
            <p className="text-sm text-[#A6B6B0] leading-relaxed">{project.solution}</p>
          </div>

          <ArchitectureDiagram architecture={project.architecture} reducedMotion={reducedMotion} />
        </section>

        {/* 8. Individual Contribution & 9. Implementation Details + Code Snippet */}
        <section id="implementation" className="space-y-6">
          <div className="rounded-2xl bg-[#111923] border border-[#26332F] p-6 space-y-2.5">
            <h2 className="font-mono text-xs uppercase tracking-wider text-[#5CE0AD]">
              06 // My Individual Contribution
            </h2>
            <p className="text-sm text-[#F2F5F4]/90 leading-relaxed">
              {project.individualContribution}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="rounded-2xl bg-[#111923] border border-[#26332F] p-6 space-y-3">
              <h2 className="font-mono text-xs uppercase tracking-wider text-[#5CE0AD]">
                07 // Implementation Details
              </h2>
              <ul className="space-y-2.5 text-sm text-[#A6B6B0]">
                {project.implementationDetails.map((detail) => (
                  <li key={detail} className="flex items-start gap-2.5">
                    <span className="text-[#5CE0AD] mt-0.5">›</span>
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </div>

            {project.codeSnippet && (
              <div className="rounded-2xl bg-[#090D12] border border-[#26332F] overflow-hidden flex flex-col">
                <div className="flex items-center justify-between px-4 py-2.5 border-b border-[#26332F] bg-[#111923]">
                  <span className="font-mono text-xs text-[#5CE0AD] flex items-center gap-2">
                    <Code2 size={14} /> {project.codeSnippet.filename}
                  </span>
                  <span className="font-mono text-[10px] text-[#6E7E78] uppercase">
                    {project.codeSnippet.language}
                  </span>
                </div>
                <pre className="p-4 text-xs font-mono text-[#F2F5F4]/90 overflow-x-auto leading-relaxed">
                  <code>{project.codeSnippet.code}</code>
                </pre>
              </div>
            )}
          </div>
        </section>

        {/* 10. Technical Challenges & 11. Solutions/Decisions */}
        <section id="challenges" className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-2xl bg-[#111923] border border-[#26332F] p-6 space-y-3">
            <h2 className="font-mono text-xs uppercase tracking-wider text-[#5CE0AD]">
              08 // Technical Challenges
            </h2>
            <ul className="space-y-2 text-sm text-[#A6B6B0]">
              {project.challenges.map((ch) => (
                <li key={ch} className="flex items-start gap-2">
                  <span className="text-amber-300">•</span>
                  <span>{ch}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl bg-[#111923] border border-[#26332F] p-6 space-y-3">
            <h2 className="font-mono text-xs uppercase tracking-wider text-[#5CE0AD]">
              09 // Solutions & Engineering Decisions
            </h2>
            <ul className="space-y-2 text-sm text-[#A6B6B0]">
              {project.decisions.map((dec) => (
                <li key={dec} className="flex items-start gap-2">
                  <span className="text-[#5CE0AD]">›</span>
                  <span>{dec}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 12. Testing & Results + 13. Screenshots */}
        <section id="testing" className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-2xl bg-[#111923] border border-[#26332F] p-6 space-y-3">
            <h2 className="font-mono text-xs uppercase tracking-wider text-[#5CE0AD]">
              10 // Testing & Verified Results
            </h2>
            <ul className="space-y-2 text-sm text-[#F2F5F4]/90">
              {project.testingAndResults.map((res) => (
                <li key={res} className="flex items-start gap-2.5">
                  <CheckCircle2 size={15} className="text-[#5CE0AD] shrink-0 mt-0.5" />
                  <span>{res}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl bg-[#111923] border border-[#26332F] p-6 space-y-3">
            <h2 className="font-mono text-xs uppercase tracking-wider text-[#5CE0AD]">
              11 // Screenshots
            </h2>
            {project.screenshots?.length > 0 ? (
              <div className="grid grid-cols-1 gap-3">
                {project.screenshots.map((src, i) => (
                  <img
                    key={i}
                    src={src}
                    alt={`${project.title} screenshot ${i + 1}`}
                    className="rounded-lg border border-[#26332F] w-full object-cover"
                  />
                ))}
              </div>
            ) : (
              <div className="rounded-lg border border-dashed border-[#26332F] bg-[#090D12]/60 p-6 text-center space-y-1.5">
                <ImageIcon size={20} className="mx-auto text-[#6E7E78]" />
                <p className="font-mono text-xs text-[#A6B6B0]">
                  Screenshots pending upload
                </p>
                <p className="text-[11px] text-[#6E7E78]">
                  Add image paths to <code className="text-[#5CE0AD]">screenshots[]</code> in <code className="text-[#5CE0AD]">src/data/projects.js</code>
                </p>
              </div>
            )}
          </div>
        </section>
      </div>
    </motion.div>
  );
}
