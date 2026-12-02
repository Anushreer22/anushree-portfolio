import { useState } from 'react';
import { Download, ExternalLink, Printer, GraduationCap, Briefcase, Award, Eye } from 'lucide-react';
import { profile } from '../../data/profile';
import { experience } from '../../data/experience';
import { projects } from '../../data/projects';
import { skillCategories } from '../../data/skills';

export default function ResumeWindow() {
  const [showPdfPreview, setShowPdfPreview] = useState(true);

  return (
    <div className="space-y-5">
      {/* Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-xl bg-[#111923] border border-[#26332F]">
        <div>
          <h3 className="font-heading text-base font-semibold text-[#F2F5F4]">
            Anushree R — One-Page ATS Resume
          </h3>
          <p className="text-xs text-[#A6B6B0]">
            {profile.degree} · {profile.institution} ({profile.cgpa})
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setShowPdfPreview((v) => !v)}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#151E27] hover:bg-[#1b2733] border border-[#26332F] text-xs font-mono text-[#F2F5F4] transition-colors"
          >
            <Eye size={13} className="text-[#5CE0AD]" />
            {showPdfPreview ? 'Summary View' : 'PDF Preview'}
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#151E27] hover:bg-[#1b2733] border border-[#26332F] text-xs font-mono text-[#F2F5F4] transition-colors"
          >
            <Printer size={13} className="text-[#5CE0AD]" />
            Print
          </button>
          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#151E27] hover:bg-[#1b2733] border border-[#26332F] text-xs font-mono text-[#F2F5F4] transition-colors"
          >
            <ExternalLink size={13} className="text-[#5CE0AD]" />
            Open PDF
          </a>
          <a
            href={profile.resumeUrl}
            download="Anushree_R_Resume.pdf"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#16A078] hover:bg-[#1bb589] text-xs font-mono font-semibold text-[#090D12] transition-colors"
          >
            <Download size={13} />
            Download PDF
          </a>
        </div>
      </div>

      {showPdfPreview ? (
        <div className="rounded-xl overflow-hidden border border-[#26332F] bg-[#090D12] h-[420px]">
          <iframe
            src={profile.resumeUrl}
            title="Anushree R Resume PDF"
            className="w-full h-full"
          />
        </div>
      ) : (
        <div className="p-5 rounded-xl bg-[#111923]/80 border border-[#26332F] space-y-5 text-xs sm:text-sm">
          <div>
            <h4 className="font-mono text-[11px] uppercase tracking-wider text-[#5CE0AD] flex items-center gap-1.5 mb-2">
              <GraduationCap size={14} /> Education
            </h4>
            <div className="flex flex-wrap justify-between gap-2 text-[#F2F5F4] font-medium">
              <span>{profile.institution}</span>
              <span className="font-mono text-xs text-[#A6B6B0]">Expected {profile.graduationYear}</span>
            </div>
            <div className="text-xs text-[#A6B6B0]">
              {profile.degree} · CGPA: <strong className="text-[#5CE0AD]">{profile.cgpa}</strong>
            </div>
          </div>

          <div className="border-t border-[#26332F] pt-4">
            <h4 className="font-mono text-[11px] uppercase tracking-wider text-[#5CE0AD] flex items-center gap-1.5 mb-2.5">
              <Briefcase size={14} /> Experience &amp; Open Source
            </h4>
            <div className="space-y-3">
              {experience.map((exp) => (
                <div key={exp.id}>
                  <div className="flex flex-wrap justify-between gap-2 font-medium text-[#F2F5F4]">
                    <span>{exp.role} — {exp.company}</span>
                    <span className="font-mono text-xs text-[#A6B6B0]">{exp.date}</span>
                  </div>
                  <ul className="mt-1 space-y-1 text-xs text-[#A6B6B0]">
                    {exp.points.map((pt) => (
                      <li key={pt}>• {pt}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="border-t border-[#26332F] pt-4">
            <h4 className="font-mono text-[11px] uppercase tracking-wider text-[#5CE0AD] flex items-center gap-1.5 mb-2.5">
              <Award size={14} /> Key Projects
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {projects.map((p) => (
                <div key={p.id} className="p-2.5 rounded-lg bg-[#090D12] border border-[#26332F]">
                  <div className="font-medium text-[#F2F5F4] text-xs">{p.title}</div>
                  <div className="text-[11px] text-[#A6B6B0] mt-0.5 line-clamp-2">
                    {p.technologies.slice(0, 4).join(' · ')}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="border-t border-[#26332F] pt-4">
            <h4 className="font-mono text-[11px] uppercase tracking-wider text-[#5CE0AD] mb-2">
              Skills
            </h4>
            <div className="space-y-1.5 text-xs text-[#A6B6B0]">
              {skillCategories.map((cat) => (
                <div key={cat.title}>
                  <strong className="text-[#F2F5F4]">{cat.title}:</strong> {cat.items.join(', ')}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
