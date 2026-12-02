import { GraduationCap, Briefcase, GitPullRequest, MapPin } from 'lucide-react';
import { profile } from '../../data/profile';
import { experience } from '../../data/experience';
import { skillCategories } from '../../data/skills';
import { achievements } from '../../data/achievements';

export default function AboutWindow() {
  return (
    <div className="space-y-6">
      {/* Header Card */}
      <div className="flex flex-col sm:flex-row gap-5 items-start sm:items-center p-4 rounded-xl bg-[#111923] border border-[#26332F]">
        <img
          src={profile.avatarUrl}
          alt={profile.name}
          className="h-20 w-20 rounded-xl object-cover border border-[#16A078]/50 shrink-0"
        />
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="font-heading text-xl font-bold text-[#F2F5F4]">{profile.name}</h3>
            <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-[#16A078]/15 border border-[#16A078]/40 text-[#5CE0AD]">
              {profile.cgpa} CGPA
            </span>
          </div>
          <p className="text-xs font-mono text-[#5CE0AD]">{profile.role}</p>
          <p className="text-xs text-[#A6B6B0] flex items-center gap-1.5">
            <MapPin size={13} className="text-[#16A078]" />
            {profile.institution} · Class of {profile.graduationYear}
          </p>
        </div>
      </div>

      {/* Bio */}
      <div className="space-y-3 text-sm text-[#A6B6B0] leading-relaxed">
        <p className="text-[#F2F5F4] font-medium">
          {profile.headline}
        </p>
        <p>
          I'm a B.E. Artificial Intelligence and Machine Learning student at NMIT, Bengaluru. I work across
          software engineering, AI/ML, retrieval systems, agentic workflows, and full-stack development.
        </p>
        <p>
          I learn by shipping real systems, contributing to open-source repositories, and testing architectural
          decisions rather than relying on surface-level templates.
        </p>
      </div>

      {/* Key Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {achievements.map((item) => (
          <div
            key={item.label}
            className="p-3.5 rounded-lg bg-[#111923] border border-[#26332F]"
          >
            <div className="font-heading text-xl font-bold text-[#5CE0AD]">{item.value}</div>
            <div className="text-xs font-medium text-[#F2F5F4] mt-0.5">{item.label}</div>
            <div className="text-[11px] text-[#6E7E78] mt-1">{item.note}</div>
          </div>
        ))}
      </div>

      {/* Experience */}
      <div className="space-y-3">
        <h4 className="font-mono text-xs uppercase tracking-wider text-[#5CE0AD] flex items-center gap-2">
          <Briefcase size={14} /> Experience
        </h4>
        <div className="space-y-3">
          {experience.map((exp, idx) => (
            <div
              key={exp.id}
              className="p-4 rounded-xl bg-[#111923] border border-[#26332F] space-y-2"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-heading font-semibold text-sm text-[#F2F5F4] flex items-center gap-2">
                  {idx === 0 ? <GitPullRequest size={14} className="text-[#5CE0AD]" /> : <GraduationCap size={14} className="text-[#5CE0AD]" />}
                  {exp.role}
                </span>
                <span className="font-mono text-[11px] text-[#5CE0AD]">{exp.date}</span>
              </div>
              <div className="text-xs text-[#A6B6B0] font-medium">{exp.company}</div>
              <p className="text-xs text-[#A6B6B0] leading-relaxed">{exp.description}</p>
              <ul className="space-y-1 pt-1">
                {exp.points.map((pt) => (
                  <li key={pt} className="text-xs text-[#F2F5F4]/85 flex items-start gap-2">
                    <span className="text-[#16A078] mt-0.5">›</span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Technical Skills */}
      <div className="space-y-3">
        <h4 className="font-mono text-xs uppercase tracking-wider text-[#5CE0AD]">
          Technical Stack
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {skillCategories.map((cat) => (
            <div key={cat.title} className="p-3.5 rounded-xl bg-[#111923] border border-[#26332F]">
              <div className="font-heading text-xs font-semibold text-[#F2F5F4] mb-2">
                {cat.title}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {cat.items.map((skill) => (
                  <span
                    key={skill}
                    className="font-mono text-[11px] px-2 py-0.5 rounded bg-[#090D12] border border-[#26332F] text-[#A6B6B0]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
