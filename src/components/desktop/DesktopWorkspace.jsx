import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowUpRight,
  Download,
  Github,
  Linkedin,
  Compass,
  X,
} from 'lucide-react';
import { profile } from '../../data/profile';
import { DESKTOP_APPS } from '../../data/apps';
import AppIconGlyph from './AppIconGlyph';
import WindowFrame from '../windows/WindowFrame';
import WindowContentRouter from '../windows/WindowContentRouter';

const FLOATING_KEYWORDS = ['AST + BM25', 'RRF', 'uAgents', 'FastAPI', 'PostgreSQL', 'AI Agents'];

export default function DesktopWorkspace({
  windowManager,
  reducedMotion,
  onSwitchToRecruiter,
}) {
  const [cursorPos, setCursorPos] = useState({ x: -500, y: -500 });
  const {
    windows,
    zOrder,
    activeAppId,
    openWindowList,
    openApp,
    closeApp,
    minimizeApp,
    toggleMaximizeApp,
    focusApp,
    updateWindowPosition,
  } = windowManager;

  const handleMouseMove = (e) => {
    if (reducedMotion) return;
    setCursorPos({ x: e.clientX, y: e.clientY });
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      className="relative min-h-[calc(100vh-52px)] w-full os-grid-bg overflow-x-hidden pb-24"
    >
      {/* Soft emerald ambient lighting */}
      <div
        className="pointer-events-none fixed top-20 right-1/4 w-[480px] h-[480px] rounded-full blur-[140px] opacity-15"
        style={{ background: 'radial-gradient(circle, #16A078, transparent 70%)' }}
      />
      <div
        className="pointer-events-none fixed bottom-10 left-1/5 w-[360px] h-[360px] rounded-full blur-[130px] opacity-10"
        style={{ background: 'radial-gradient(circle, #5CE0AD, transparent 70%)' }}
      />

      {/* Subtle cursor glow (desktop only, respects reduced motion) */}
      {!reducedMotion && (
        <div
          className="pointer-events-none fixed inset-0 z-0 hidden md:block transition-opacity duration-300"
          style={{
            background: `radial-gradient(420px circle at ${cursorPos.x}px ${cursorPos.y}px, rgba(22, 160, 120, 0.07), transparent 65%)`,
          }}
        />
      )}

      {/* Main Workspace Grid */}
      <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 pt-6 sm:pt-10 grid grid-cols-1 md:grid-cols-[112px_1fr] gap-6 lg:gap-10 items-start">
        {/* Desktop App Icons Column (hidden on small mobile, shown as compact launcher below) */}
        <aside
          aria-label="Desktop Applications"
          className="hidden md:grid grid-cols-1 gap-3 w-[108px]"
        >
          {DESKTOP_APPS.map((app) => {
            const win = windows[app.id];
            const isOpen = Boolean(win?.isOpen);
            const isFocused = activeAppId === app.id;
            return (
              <button
                key={app.id}
                type="button"
                onClick={() => openApp(app.id)}
                className={`group flex flex-col items-center gap-1.5 p-2.5 rounded-xl border transition-all text-center ${
                  isFocused
                    ? 'bg-[#151E27]/90 border-[#5CE0AD]/50 shadow-[0_0_20px_rgba(22,160,120,0.18)]'
                    : 'bg-[#111923]/55 border-[#26332F]/70 hover:bg-[#151E27]/85 hover:border-[#16A078]/60'
                }`}
              >
                <span className="relative h-10 w-10 rounded-lg bg-[#090D12] border border-[#26332F] group-hover:border-[#5CE0AD]/60 flex items-center justify-center transition-colors">
                  <AppIconGlyph
                    name={app.iconName}
                    size={19}
                    className={isFocused ? 'text-[#5CE0AD]' : 'text-[#A6B6B0] group-hover:text-[#5CE0AD]'}
                  />
                  {isOpen && (
                    <span className="absolute -bottom-1 h-1.5 w-1.5 rounded-full bg-[#5CE0AD]" />
                  )}
                </span>
                <span className="font-mono text-[11px] leading-tight text-[#F2F5F4]/90 group-hover:text-[#5CE0AD] transition-colors">
                  {app.shortLabel}
                </span>
              </button>
            );
          })}
        </aside>

        {/* Engineering Identity Hero Canvas */}
        <main className="space-y-6 max-w-4xl">
          <motion.section
            initial={reducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reducedMotion ? 0.05 : 0.45, ease: 'easeOut' }}
            className="rounded-2xl os-panel p-6 sm:p-9 lg:p-10 relative overflow-hidden"
          >
            {/* Top Status Row */}
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#16A078]/10 border border-[#16A078]/35 font-mono text-[11px] text-[#5CE0AD]">
                <span className="h-2 w-2 rounded-full bg-[#5CE0AD]" />
                {profile.availability}
              </div>

              <div className="hidden sm:flex items-center gap-2">
                {FLOATING_KEYWORDS.slice(0, 4).map((kw) => (
                  <span
                    key={kw}
                    className="font-mono text-[10px] px-2 py-0.5 rounded bg-[#090D12]/80 border border-[#26332F] text-[#A6B6B0]"
                  >
                    {kw}
                  </span>
                ))}
              </div>
            </div>

            {/* Positioning */}
            <p className="font-mono text-xs sm:text-sm text-[#5CE0AD] tracking-wide mb-3">
              {profile.role}
            </p>

            {/* Main Headline */}
            <h1 className="font-heading text-3xl sm:text-5xl lg:text-[52px] font-bold tracking-tight leading-[1.08] text-[#F2F5F4] mb-5">
              {profile.headline}
            </h1>

            {/* Introduction */}
            <div className="space-y-3 text-sm sm:text-base text-[#A6B6B0] max-w-2xl leading-relaxed mb-7">
              <p>
                I'm <strong className="text-[#F2F5F4] font-semibold">Anushree R</strong>, a B.E. Artificial Intelligence and Machine Learning student at{' '}
                <strong className="text-[#F2F5F4] font-medium">NMIT, Bengaluru</strong>.
              </p>
              <p>
                I work across software engineering, AI/ML, agentic systems and full-stack development. I enjoy turning complex problems into practical, working systems.
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => openApp('projects')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#16A078] hover:bg-[#1bb589] text-[#090D12] font-mono text-xs sm:text-sm font-semibold transition-all shadow-[0_0_24px_rgba(22,160,120,0.28)]"
              >
                Explore My Work
                <ArrowUpRight size={16} />
              </button>

              <a
                href={profile.resumeUrl}
                download="Anushree_R_Resume.pdf"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#151E27] hover:bg-[#1b2733] border border-[#26332F] hover:border-[#16A078] text-[#F2F5F4] font-mono text-xs sm:text-sm transition-colors"
              >
                <Download size={15} className="text-[#5CE0AD]" />
                Download Resume
              </a>

              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-lg bg-[#111923] hover:bg-[#151E27] border border-[#26332F] hover:border-[#5CE0AD]/60 text-[#A6B6B0] hover:text-[#F2F5F4] font-mono text-xs sm:text-sm transition-colors"
              >
                <Github size={15} />
                GitHub
              </a>

              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-lg bg-[#111923] hover:bg-[#151E27] border border-[#26332F] hover:border-[#5CE0AD]/60 text-[#A6B6B0] hover:text-[#F2F5F4] font-mono text-xs sm:text-sm transition-colors"
              >
                <Linkedin size={15} />
                LinkedIn
              </a>
            </div>
          </motion.section>

          {/* Currently Exploring Section */}
          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="font-mono text-xs uppercase tracking-wider text-[#5CE0AD] flex items-center gap-2">
                <Compass size={14} /> Currently Exploring
              </h2>
              <button
                type="button"
                onClick={onSwitchToRecruiter}
                className="font-mono text-xs text-[#A6B6B0] hover:text-[#5CE0AD] transition-colors"
              >
                Prefer a linear view? Switch to Recruiter Mode →
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {profile.currentlyExploring.map((item) => (
                <div
                  key={item.title}
                  className="p-4 rounded-xl bg-[#111923]/85 border border-[#26332F] hover:border-[#16A078]/60 transition-colors"
                >
                  <h3 className="font-heading text-sm font-semibold text-[#F2F5F4]">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#A6B6B0] mt-1 leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Mobile Compact Application Launcher (< md screens) */}
          <section className="md:hidden space-y-3" aria-label="Mobile App Launcher">
            <h2 className="font-mono text-xs uppercase tracking-wider text-[#5CE0AD]">
              Workspace Modules
            </h2>
            <div className="grid grid-cols-4 gap-2.5">
              {DESKTOP_APPS.map((app) => (
                <button
                  key={app.id}
                  type="button"
                  onClick={() => openApp(app.id)}
                  className="flex flex-col items-center gap-1.5 p-2.5 rounded-xl bg-[#111923] border border-[#26332F] active:border-[#5CE0AD] text-center"
                >
                  <AppIconGlyph name={app.iconName} size={18} className="text-[#5CE0AD]" />
                  <span className="font-mono text-[10px] text-[#F2F5F4] leading-tight">
                    {app.shortLabel}
                  </span>
                </button>
              ))}
            </div>
          </section>
        </main>
      </div>

      {/* Desktop Draggable Windows */}
      <div className="hidden md:block">
        <AnimatePresence>
          {DESKTOP_APPS.map((appMeta) => {
            const winState = windows[appMeta.id];
            if (!winState?.isOpen || winState.isMinimized) return null;
            const zIndex = 20 + Math.max(0, zOrder.indexOf(appMeta.id));
            return (
              <WindowFrame
                key={appMeta.id}
                appMeta={appMeta}
                windowState={winState}
                zIndex={zIndex}
                isActive={activeAppId === appMeta.id}
                reducedMotion={reducedMotion}
                onFocus={focusApp}
                onClose={closeApp}
                onMinimize={minimizeApp}
                onToggleMaximize={toggleMaximizeApp}
                onUpdatePosition={updateWindowPosition}
              >
                <WindowContentRouter appId={appMeta.id} onOpenApp={openApp} reducedMotion={reducedMotion} />
              </WindowFrame>
            );
          })}
        </AnimatePresence>
      </div>

      {/* Mobile Full-Height Sheet when an App is Open */}
      <div className="md:hidden">
        <AnimatePresence>
          {activeAppId && windows[activeAppId]?.isOpen && !windows[activeAppId]?.isMinimized && (
            <motion.div
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 24 }}
              transition={{ duration: reducedMotion ? 0.05 : 0.2 }}
              className="fixed inset-x-0 top-13 bottom-0 z-50 flex flex-col bg-[#090D12] border-t border-[#26332F]"
              role="dialog"
              aria-label={DESKTOP_APPS.find((a) => a.id === activeAppId)?.title}
            >
              <div className="flex items-center justify-between px-4 py-3 border-b border-[#26332F] bg-[#111923]">
                <div className="flex items-center gap-2">
                  <AppIconGlyph
                    name={DESKTOP_APPS.find((a) => a.id === activeAppId)?.iconName}
                    size={16}
                    className="text-[#5CE0AD]"
                  />
                  <span className="font-heading text-sm font-semibold text-[#F2F5F4]">
                    {DESKTOP_APPS.find((a) => a.id === activeAppId)?.title}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => closeApp(activeAppId)}
                  aria-label="Close module"
                  className="p-1.5 rounded-lg bg-[#151E27] border border-[#26332F] text-[#A6B6B0]"
                >
                  <X size={16} />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto p-4">
                <WindowContentRouter appId={activeAppId} onOpenApp={openApp} />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Desktop Bottom Dock / Taskbar */}
      <div className="hidden md:flex fixed bottom-3 left-1/2 -translate-x-1/2 z-40 items-center gap-1.5 px-3 py-2 rounded-2xl os-panel os-window-shadow">
        {DESKTOP_APPS.map((app) => {
          const win = windows[app.id];
          const isOpen = Boolean(win?.isOpen);
          const isFocused = activeAppId === app.id;
          return (
            <button
              key={app.id}
              type="button"
              onClick={() => {
                if (isFocused && !win?.isMinimized) {
                  minimizeApp(app.id);
                } else {
                  openApp(app.id);
                }
              }}
              title={app.title}
              className={`relative h-10 px-3 rounded-xl flex items-center gap-2 transition-all ${
                isFocused
                  ? 'bg-[#16A078]/20 border border-[#5CE0AD]/50 text-[#5CE0AD]'
                  : isOpen
                  ? 'bg-[#151E27] border border-[#26332F] text-[#F2F5F4]'
                  : 'hover:bg-[#151E27]/80 border border-transparent text-[#A6B6B0] hover:text-[#F2F5F4]'
              }`}
            >
              <AppIconGlyph name={app.iconName} size={16} />
              {openWindowList.length <= 4 && (
                <span className="font-mono text-[11px] hidden lg:inline">{app.shortLabel}</span>
              )}
              {isOpen && (
                <span
                  className={`absolute -bottom-1 left-1/2 -translate-x-1/2 h-1 w-3 rounded-full ${
                    isFocused ? 'bg-[#5CE0AD]' : 'bg-[#16A078]'
                  }`}
                />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
