import { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import {
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  ArrowUpRight,
  Briefcase,
  Award,
  Layers,
  GraduationCap,
  Printer,
  FileText,
  ExternalLink,
} from 'lucide-react';
import { profile } from '../../data/profile';
import { projects } from '../../data/projects';
import { experience, openSourcePrograms } from '../../data/experience';
import { skillCategories } from '../../data/skills';
import { achievements } from '../../data/achievements';
import ProjectPreviewCard from '../projects/ProjectPreviewCard';
import ContactForm from '../ContactForm';

const RECRUITER_NAV = [
  ['recruiter-about', 'About'],
  ['recruiter-skills', 'Skills'],
  ['recruiter-experience', 'Experience'],
  ['recruiter-education', 'Education'],
  ['recruiter-projects', 'Projects'],
  ['recruiter-opensource', 'Open Source'],
  ['recruiter-resume', 'Resume'],
  ['recruiter-contact', 'Contact'],
];

export default function RecruiterView({ reducedMotion = false }) {
  const [selectedSkill, setSelectedSkill] = useState('Python');

  const featuredProjects = useMemo(
    () => projects.filter((p) => p.featured),
    []
  );

  const matchingProjectsForSkill = useMemo(() => {
    if (!selectedSkill) return [];
    const s = selectedSkill.toLowerCase();
    return projects.filter((p) =>
      p.technologies.some((t) => {
        const tl = t.toLowerCase();
        return tl === s || tl.includes(s) || s.includes(tl);
      })
    );
  }, [selectedSkill]);

  return (
    <div className="min-h-[calc(100vh-52px)] os-grid-bg py-6 sm:py-10 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto space-y-12">
        {/* Sticky Section Quick-Jump Nav */}
        <nav
          aria-label="Recruiter sections"
          className="no-print sticky top-14 z-20 flex items-center gap-1.5 overflow-x-auto py-2 px-3 rounded-xl bg-[#090D12]/90 backdrop-blur-md border border-[#26332F]"
        >
          {RECRUITER_NAV.map(([id, label]) => (
            <a
              key={id}
              href={`#${id}`}
              className="font-mono text-[11px] px-2.5 py-1 rounded-md text-[#A6B6B0] hover:text-[#5CE0AD] hover:bg-[#111923] whitespace-nowrap transition-colors"
            >
              {label}
            </a>
          ))}
        </nav>

        {/* 1. Hero */}
        <motion.section
          initial={reducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reducedMotion ? 0.05 : 0.35 }}
          className="rounded-2xl os-panel p-6 sm:p-8 lg:p-10 space-y-6"
        >
          <div className="flex flex-col md:flex-row gap-6 items-start md:items-center justify-between">
            <div className="flex flex-col sm:flex-row gap-5 items-start sm:items-center">
              <img
                src={profile.avatarUrl}
                alt={profile.name}
                className="h-20 w-20 rounded-xl object-cover border border-[#16A078]/60 shrink-0"
              />
              <div className="space-y-1">
                <div className="font-mono text-xs text-[#5CE0AD]">{profile.role}</div>
                <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#F2F5F4]">
                  {profile.name}
                </h2>
                <p className="text-xs text-[#A6B6B0] flex flex-wrap items-center gap-x-2 gap-y-1">
                  <span className="inline-flex items-center gap-1">
                    <MapPin size={12} className="text-[#16A078]" /> {profile.location}
                  </span>
                  <span>·</span>
                  <span>{profile.degree} @ NMIT ({profile.cgpa})</span>
                </p>
              </div>
            </div>

            <div className="no-print flex flex-wrap gap-2">
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#151E27] border border-[#26332F] hover:border-[#16A078] text-xs font-mono text-[#F2F5F4]"
              >
                <Github size={14} /> GitHub
              </a>
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#151E27] border border-[#26332F] hover:border-[#16A078] text-xs font-mono text-[#F2F5F4]"
              >
                <Linkedin size={14} /> LinkedIn
              </a>
            </div>
          </div>

          <div className="space-y-3 border-t border-[#26332F]/70 pt-5">
            <h1 className="font-heading text-3xl sm:text-4xl lg:text-[44px] font-bold tracking-tight leading-tight text-[#F2F5F4]">
              {profile.headline}
            </h1>
            <p className="text-sm sm:text-base text-[#A6B6B0] max-w-3xl leading-relaxed">
              {profile.recruiterIntro}
            </p>
          </div>

          <div className="no-print flex flex-wrap items-center gap-3">
            <a
              href={profile.resumeUrl}
              download="Anushree_R_Resume.pdf"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#16A078] hover:bg-[#1bb589] text-[#090D12] font-mono text-xs font-semibold transition-colors"
            >
              <Download size={14} /> Download Resume
            </a>
            <a
              href="#recruiter-projects"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#151E27] border border-[#26332F] hover:border-[#16A078] text-xs font-mono text-[#F2F5F4] transition-colors"
            >
              Explore Projects <ArrowUpRight size={14} className="text-[#5CE0AD]" />
            </a>
            <a
              href="#recruiter-contact"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#111923] border border-[#26332F] hover:border-[#5CE0AD] text-xs font-mono text-[#A6B6B0] hover:text-[#F2F5F4] transition-colors"
            >
              <Mail size={14} /> Contact Me
            </a>
          </div>
        </motion.section>

        {/* 2. About */}
        <section id="recruiter-about" className="rounded-2xl bg-[#111923] border border-[#26332F] p-6 sm:p-7 space-y-3">
          <h2 className="font-mono text-xs uppercase tracking-wider text-[#5CE0AD]">01 // About</h2>
          <p className="text-sm sm:text-base text-[#A6B6B0] leading-relaxed">
            I am pursuing a B.E. in Artificial Intelligence and Machine Learning at{' '}
            <strong className="text-[#F2F5F4]">{profile.institution}</strong> (Class of {profile.graduationYear}, CGPA {profile.cgpa}).
            My engineering work focuses on hybrid retrieval systems (AST + BM25 + dense embeddings), persistent agentic memory,
            and production-grade FastAPI / React / PostgreSQL backends.
          </p>
        </section>

        {/* 3. Interactive Technical Skills */}
        <section id="recruiter-skills" className="rounded-2xl bg-[#111923] border border-[#26332F] p-6 sm:p-7 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-mono text-xs uppercase tracking-wider text-[#5CE0AD] flex items-center gap-2">
              <Layers size={14} /> 02 // Interactive Technical Skills
            </h2>
            <span className="font-mono text-[11px] text-[#6E7E78]">
              Click any technology to see connected projects
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {skillCategories.map((cat) => (
              <div key={cat.title} className="p-4 rounded-xl bg-[#090D12]/70 border border-[#26332F] space-y-2.5">
                <div className="font-heading text-xs font-semibold uppercase tracking-wider text-[#F2F5F4]">
                  {cat.title}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {cat.items.map((skill) => {
                    const isSelected = selectedSkill === skill;
                    return (
                      <button
                        key={skill}
                        type="button"
                        onClick={() => setSelectedSkill(skill)}
                        className={`font-mono text-[11px] px-2.5 py-1 rounded-md border transition-colors ${
                          isSelected
                            ? 'bg-[#16A078] text-[#090D12] border-[#16A078] font-semibold'
                            : 'bg-[#111923] border-[#26332F] text-[#A6B6B0] hover:border-[#5CE0AD] hover:text-[#F2F5F4]'
                        }`}
                      >
                        {skill}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* Connected Projects Panel */}
          <div className="p-4 rounded-xl bg-[#090D12] border border-[#26332F] space-y-2.5">
            <div className="font-mono text-[11px] text-[#5CE0AD]">
              CONNECTED EVIDENCE // {selectedSkill.toUpperCase()}
            </div>
            {matchingProjectsForSkill.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {matchingProjectsForSkill.map((proj) => (
                  <Link
                    key={proj.id}
                    to={`/projects/${proj.slug}`}
                    className="inline-flex items-center gap-1.5 font-mono text-xs px-3 py-1.5 rounded-lg bg-[#111923] border border-[#26332F] hover:border-[#16A078] text-[#F2F5F4] transition-colors"
                  >
                    <span>{proj.title}</span>
                    <ArrowUpRight size={13} className="text-[#5CE0AD]" />
                  </Link>
                ))}
              </div>
            ) : (
              <p className="text-xs text-[#A6B6B0]">
                Demonstrated across open-source contributions, coursework, and engineering workflows.
              </p>
            )}
          </div>
        </section>

        {/* 4. Experience Timeline */}
        <section id="recruiter-experience" className="space-y-4">
          <h2 className="font-mono text-xs uppercase tracking-wider text-[#5CE0AD] flex items-center gap-2">
            <Briefcase size={14} /> 03 // Experience Timeline
          </h2>
          <div className="border-l border-[#26332F] pl-5 space-y-5 ml-2">
            {experience.map((exp, idx) => (
              <motion.div
                key={exp.id}
                initial={reducedMotion ? false : { opacity: 0, x: -8 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: reducedMotion ? 0.05 : 0.3, delay: reducedMotion ? 0 : idx * 0.06 }}
                className="relative p-5 rounded-xl bg-[#111923] border border-[#26332F] space-y-2"
              >
                <span className="absolute -left-[27px] top-6 h-3 w-3 rounded-full bg-[#16A078] border-2 border-[#090D12]" />
                <div className="flex flex-wrap justify-between gap-2">
                  <h3 className="font-heading text-base font-semibold text-[#F2F5F4]">{exp.role}</h3>
                  <span className="font-mono text-[11px] text-[#5CE0AD]">{exp.date}</span>
                </div>
                <div className="text-xs text-[#A6B6B0] font-medium">{exp.company}</div>
                <p className="text-xs sm:text-sm text-[#A6B6B0] leading-relaxed">{exp.description}</p>
                <ul className="space-y-1 text-xs text-[#F2F5F4]/85 pt-1">
                  {exp.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2">
                      <span className="text-[#16A078]">›</span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </section>

        {/* 5. Education */}
        <section id="recruiter-education" className="rounded-2xl bg-[#111923] border border-[#26332F] p-6 space-y-2">
          <h2 className="font-mono text-xs uppercase tracking-wider text-[#5CE0AD] flex items-center gap-2">
            <GraduationCap size={14} /> 04 // Education
          </h2>
          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            <div>
              <h3 className="font-heading text-base font-semibold text-[#F2F5F4]">
                {profile.institution}
              </h3>
              <p className="text-xs sm:text-sm text-[#A6B6B0]">{profile.degree}</p>
            </div>
            <div className="text-right font-mono text-xs">
              <div className="text-[#5CE0AD] font-semibold">CGPA: {profile.cgpa}</div>
              <div className="text-[#6E7E78]">Expected {profile.graduationYear}</div>
            </div>
          </div>
        </section>

        {/* 6. Featured Projects */}
        <section id="recruiter-projects" className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-mono text-xs uppercase tracking-wider text-[#5CE0AD]">
              05 // Featured Projects ({featuredProjects.length})
            </h2>
            <Link
              to="/"
              className="no-print font-mono text-xs text-[#A6B6B0] hover:text-[#5CE0AD]"
            >
              Open Full Project Intelligence Center →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {projects.map((proj, index) => (
              <ProjectPreviewCard
                key={proj.id}
                project={proj}
                index={index}
                reducedMotion={reducedMotion}
              />
            ))}
          </div>
        </section>

        {/* 7. Open-Source Achievements */}
        <section id="recruiter-opensource" className="space-y-4">
          <h2 className="font-mono text-xs uppercase tracking-wider text-[#5CE0AD] flex items-center gap-2">
            <Award size={14} /> 06 // Open-Source Achievements
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
            {achievements.map((item) => (
              <div key={item.label} className="p-4 rounded-xl bg-[#111923] border border-[#26332F]">
                <div className="font-heading text-2xl font-bold text-[#5CE0AD]">{item.value}</div>
                <div className="text-xs font-semibold text-[#F2F5F4] mt-1">{item.label}</div>
                <div className="text-[11px] text-[#6E7E78] mt-1">{item.note}</div>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
            {openSourcePrograms.map((prog) => (
              <div key={prog.name} className="p-4 rounded-xl bg-[#111923] border border-[#26332F] space-y-1.5">
                <div className="font-heading text-sm font-semibold text-[#F2F5F4]">{prog.name}</div>
                <div className="font-mono text-[11px] text-[#5CE0AD]">{prog.status}</div>
                <p className="text-xs text-[#A6B6B0]">{prog.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 8. Dedicated Resume Section */}
        <section id="recruiter-resume" className="rounded-2xl bg-[#111923] border border-[#26332F] p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-mono text-xs uppercase tracking-wider text-[#5CE0AD] flex items-center gap-2">
                <FileText size={14} /> 07 // Resume
              </h2>
              <p className="text-xs text-[#A6B6B0] mt-1">
                One-page ATS-friendly resume ({profile.resumeUrl})
              </p>
            </div>
            <div className="no-print flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#151E27] border border-[#26332F] hover:border-[#16A078] text-xs font-mono text-[#F2F5F4]"
              >
                <Printer size={13} className="text-[#5CE0AD]" /> Print View
              </button>
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#151E27] border border-[#26332F] hover:border-[#16A078] text-xs font-mono text-[#F2F5F4]"
              >
                <ExternalLink size={13} className="text-[#5CE0AD]" /> Open PDF
              </a>
              <a
                href={profile.resumeUrl}
                download="Anushree_R_Resume.pdf"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#16A078] hover:bg-[#1bb589] text-xs font-mono font-semibold text-[#090D12]"
              >
                <Download size={13} /> Download PDF
              </a>
            </div>
          </div>

          <div className="no-print rounded-xl overflow-hidden border border-[#26332F] bg-[#090D12] h-[460px]">
            <iframe
              src={profile.resumeUrl}
              title="Anushree R Resume PDF Preview"
              className="w-full h-full"
            />
          </div>
        </section>

        {/* 9. Contact */}
        <section id="recruiter-contact" className="no-print grid grid-cols-1 lg:grid-cols-5 gap-6 items-start">
          <div className="lg:col-span-2 p-6 rounded-2xl bg-[#111923] border border-[#26332F] space-y-4">
            <h2 className="font-mono text-xs uppercase tracking-wider text-[#5CE0AD]">08 // Contact</h2>
            <p className="text-sm text-[#A6B6B0] leading-relaxed">
              {profile.availability}. Reach out directly via email or the contact form.
            </p>
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 text-sm font-mono text-[#5CE0AD] hover:underline"
            >
              <Mail size={15} /> {profile.email} <ArrowUpRight size={14} />
            </a>
          </div>
          <div className="lg:col-span-3">
            <ContactForm />
          </div>
        </section>
      </div>
    </div>
  );
}
