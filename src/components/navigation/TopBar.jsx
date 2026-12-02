import { Terminal, Briefcase, Compass, FileText, Mail, Sparkles } from 'lucide-react';
import { DESKTOP_APPS } from '../../data/apps';

export default function TopBar({
  mode,
  onModeChange,
  activeAppId,
  onOpenResume,
  onOpenContact,
  reducedMotion,
  onToggleReducedMotion,
  onReplayBoot,
}) {
  const activeApp = DESKTOP_APPS.find((app) => app.id === activeAppId);
  const currentLocationLabel =
    mode === 'recruiter'
      ? 'RECRUITER_VIEW'
      : activeApp
      ? `WINDOW // ${activeApp.shortLabel.toUpperCase()}`
      : 'WORKSPACE // HOME';

  return (
    <header className="sticky top-0 z-40 h-13 w-full border-b border-[#26332F] bg-[#090D12]/90 backdrop-blur-md">
      <div className="h-full max-w-[1440px] mx-auto px-3 sm:px-5 flex items-center justify-between gap-3">
        {/* Left: Branding + Current Section */}
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onReplayBoot}
            title="Replay startup terminal"
            className="flex items-center gap-2 text-left group shrink-0"
          >
            <span className="h-7 w-7 rounded-md bg-[#111923] border border-[#26332F] group-hover:border-[#16A078] flex items-center justify-center transition-colors">
              <Terminal size={14} className="text-[#5CE0AD]" />
            </span>
            <span className="font-heading font-bold tracking-tight text-sm sm:text-[15px] text-[#F2F5F4]">
              ANUSHREE<span className="text-[#5CE0AD]">.OS</span>
            </span>
          </button>

          <span className="hidden md:inline-block h-4 w-px bg-[#26332F]" />

          <span className="hidden md:inline-flex items-center gap-1.5 font-mono text-[11px] text-[#A6B6B0] truncate">
            <span className="h-1.5 w-1.5 rounded-full bg-[#16A078]" />
            {currentLocationLabel}
          </span>
        </div>

        {/* Center/Right: Mode Switcher + Quick Shortcuts */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          {/* Explorer / Recruiter Mode Switcher */}
          <div
            className="inline-flex items-center p-0.5 rounded-lg bg-[#111923] border border-[#26332F]"
            role="group"
            aria-label="Portfolio view mode"
          >
            <button
              type="button"
              onClick={() => onModeChange('explorer')}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium transition-all ${
                mode === 'explorer'
                  ? 'bg-[#16A078] text-[#090D12] font-semibold shadow-sm'
                  : 'text-[#A6B6B0] hover:text-[#F2F5F4]'
              }`}
            >
              <Compass size={13} />
              <span className="hidden sm:inline">Explorer</span>
            </button>
            <button
              type="button"
              onClick={() => onModeChange('recruiter')}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium transition-all ${
                mode === 'recruiter'
                  ? 'bg-[#5CE0AD] text-[#090D12] font-semibold shadow-sm'
                  : 'text-[#A6B6B0] hover:text-[#F2F5F4]'
              }`}
            >
              <Briefcase size={13} />
              <span>Recruiter Mode</span>
            </button>
          </div>

          {/* Resume Shortcut */}
          <button
            type="button"
            onClick={onOpenResume}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#151E27] hover:bg-[#1b2733] border border-[#26332F] hover:border-[#16A078] text-xs font-medium text-[#F2F5F4] transition-colors"
            title="Open Resume"
          >
            <FileText size={13} className="text-[#5CE0AD]" />
            <span className="hidden sm:inline">Resume</span>
          </button>

          {/* Contact Shortcut */}
          <button
            type="button"
            onClick={onOpenContact}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#151E27] hover:bg-[#1b2733] border border-[#26332F] hover:border-[#16A078] text-xs font-medium text-[#F2F5F4] transition-colors"
            title="Open Contact"
          >
            <Mail size={13} className="text-[#5CE0AD]" />
            <span className="hidden sm:inline">Contact</span>
          </button>

          {/* Reduced Motion Toggle */}
          <button
            type="button"
            onClick={() => onToggleReducedMotion(!reducedMotion)}
            aria-pressed={reducedMotion}
            title={reducedMotion ? 'Enable animations' : 'Reduce motion'}
            className={`hidden lg:inline-flex items-center gap-1 px-2 py-1.5 rounded-lg border text-[11px] font-mono transition-colors ${
              reducedMotion
                ? 'bg-[#16A078]/15 border-[#16A078] text-[#5CE0AD]'
                : 'bg-[#111923] border-[#26332F] text-[#A6B6B0] hover:text-[#F2F5F4]'
            }`}
          >
            <Sparkles size={12} />
            <span>{reducedMotion ? 'Motion: Off' : 'Motion: On'}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
