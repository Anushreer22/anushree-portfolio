import { useState } from 'react';
import { Mail, Copy, Check, Github, Linkedin, ArrowUpRight } from 'lucide-react';
import { profile } from '../../data/profile';
import ContactForm from '../ContactForm';

export default function ContactWindow() {
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-5">
      <div className="lg:col-span-2 space-y-4">
        <div className="p-4 rounded-xl bg-[#111923] border border-[#26332F] space-y-3">
          <div className="font-mono text-[11px] text-[#5CE0AD] tracking-wider">AVAILABILITY</div>
          <p className="text-sm text-[#F2F5F4] font-medium">{profile.availability}</p>
          <p className="text-xs text-[#A6B6B0] leading-relaxed">
            Reach out directly via the form or connect on GitHub and LinkedIn.
          </p>
        </div>

        <button
          type="button"
          onClick={copyEmail}
          className="w-full flex items-center justify-between gap-3 p-3.5 rounded-xl bg-[#111923] hover:bg-[#151E27] border border-[#26332F] hover:border-[#16A078] transition-colors text-left"
        >
          <div className="flex items-center gap-3 min-w-0">
            <span className="h-9 w-9 rounded-lg bg-[#16A078]/15 border border-[#16A078]/30 flex items-center justify-center text-[#5CE0AD] shrink-0">
              <Mail size={16} />
            </span>
            <div className="min-w-0">
              <div className="font-mono text-[10px] text-[#6E7E78]">DIRECT EMAIL</div>
              <div className="text-xs sm:text-sm font-medium text-[#F2F5F4] truncate">
                {profile.email}
              </div>
            </div>
          </div>
          <span className="text-[#A6B6B0] shrink-0">
            {copied ? <Check size={16} className="text-[#5CE0AD]" /> : <Copy size={16} />}
          </span>
        </button>

        <div className="grid grid-cols-2 gap-2.5">
          <a
            href={profile.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-between p-3 rounded-xl bg-[#111923] border border-[#26332F] hover:border-[#16A078] text-xs font-medium text-[#F2F5F4] transition-colors"
          >
            <span className="flex items-center gap-2">
              <Github size={15} className="text-[#5CE0AD]" /> GitHub
            </span>
            <ArrowUpRight size={13} className="text-[#6E7E78]" />
          </a>
          <a
            href={profile.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-between p-3 rounded-xl bg-[#111923] border border-[#26332F] hover:border-[#16A078] text-xs font-medium text-[#F2F5F4] transition-colors"
          >
            <span className="flex items-center gap-2">
              <Linkedin size={15} className="text-[#5CE0AD]" /> LinkedIn
            </span>
            <ArrowUpRight size={13} className="text-[#6E7E78]" />
          </a>
        </div>
      </div>

      <div className="lg:col-span-3">
        <ContactForm />
      </div>
    </div>
  );
}
