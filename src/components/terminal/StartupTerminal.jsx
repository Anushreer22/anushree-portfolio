import { useState, useEffect, useCallback } from 'react';
import { motion } from 'motion/react';
import { Terminal, ArrowRight, FastForward } from 'lucide-react';

const BOOT_LINES = [
  { text: 'ANUSHREE.OS [v1.0]', style: 'header' },
  { text: '', style: 'spacer' },
  { text: 'Initializing engineering environment...', style: 'normal' },
  { text: 'Loading profile............... OK', style: 'status' },
  { text: 'Loading projects.............. OK', style: 'status' },
  { text: 'Connecting GitHub............. OK', style: 'status' },
  { text: 'Loading AI assistant.......... OK', style: 'status' },
  { text: '', style: 'spacer' },
  { text: 'Welcome to my engineering space.', style: 'welcome' },
];

export default function StartupTerminal({ onComplete, reducedMotion }) {
  const [visibleCount, setVisibleCount] = useState(reducedMotion ? BOOT_LINES.length : 1);
  const [ready, setReady] = useState(reducedMotion);

  const handleEnter = useCallback(() => {
    onComplete();
  }, [onComplete]);

  useEffect(() => {
    if (reducedMotion) {
      setVisibleCount(BOOT_LINES.length);
      setReady(true);
      return;
    }

    if (visibleCount < BOOT_LINES.length) {
      const delay = visibleCount === 0 ? 180 : BOOT_LINES[visibleCount].style === 'spacer' ? 110 : 210;
      const timer = setTimeout(() => {
        setVisibleCount((prev) => prev + 1);
      }, delay);
      return () => clearTimeout(timer);
    } else {
      const readyTimer = setTimeout(() => setReady(true), 220);
      return () => clearTimeout(readyTimer);
    }
  }, [visibleCount, reducedMotion]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Enter' || e.key === 'Escape') {
        handleEnter();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleEnter]);

  const progress = Math.round((visibleCount / BOOT_LINES.length) * 100);

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center os-grid-bg px-4"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.015 }}
      transition={{ duration: reducedMotion ? 0.05 : 0.35, ease: 'easeOut' }}
      role="dialog"
      aria-label="ANUSHREE.OS Startup Sequence"
    >
      {/* Subtle emerald ambient glow */}
      <div
        className="pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[540px] h-[340px] rounded-full blur-[120px] opacity-25"
        style={{ background: 'radial-gradient(circle, #16A078, transparent 70%)' }}
      />

      <div className="relative w-full max-w-xl rounded-xl os-panel os-window-shadow-active overflow-hidden">
        {/* Terminal Title Bar */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-[#26332F] bg-[#111923]/90">
          <div className="flex items-center gap-2.5">
            <Terminal size={15} className="text-[#5CE0AD]" />
            <span className="font-mono text-xs tracking-wider text-[#A6B6B0]">
              boot@anushree-os:~
            </span>
          </div>
          <button
            type="button"
            onClick={handleEnter}
            className="inline-flex items-center gap-1.5 font-mono text-xs text-[#A6B6B0] hover:text-[#5CE0AD] transition-colors px-2 py-1 rounded border border-[#26332F] hover:border-[#16A078]"
          >
            <FastForward size={12} />
            Skip
          </button>
        </div>

        {/* Terminal Body */}
        <div className="p-6 sm:p-8 font-mono text-sm sm:text-[15px] leading-relaxed min-h-[300px] flex flex-col justify-between">
          <div className="space-y-1.5">
            {BOOT_LINES.slice(0, visibleCount).map((line, index) => {
              if (line.style === 'spacer') {
                return <div key={index} className="h-2" />;
              }

              if (line.style === 'header') {
                return (
                  <div key={index} className="text-[#5CE0AD] font-semibold tracking-wide">
                    {line.text}
                  </div>
                );
              }

              if (line.style === 'status') {
                const [label, ok] = line.text.split('OK');
                return (
                  <div key={index} className="text-[#A6B6B0]">
                    <span>{label}</span>
                    <span className="text-[#5CE0AD] font-semibold">OK</span>
                  </div>
                );
              }

              if (line.style === 'welcome') {
                return (
                  <div key={index} className="text-[#F2F5F4] font-medium pt-1">
                    {line.text}
                    {!ready && <span className="terminal-cursor ml-1.5" />}
                  </div>
                );
              }

              return (
                <div key={index} className="text-[#F2F5F4]">
                  {line.text}
                </div>
              );
            })}

            {!ready && visibleCount < BOOT_LINES.length && (
              <div className="pt-1">
                <span className="terminal-cursor" />
              </div>
            )}
          </div>

          {/* Progress bar + Enter Workspace CTA */}
          <div className="mt-8 pt-5 border-t border-[#26332F]/80 space-y-4">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-[11px] font-mono text-[#A6B6B0]">
                <span>SYSTEM BOOT</span>
                <span className="text-[#5CE0AD]">{progress}%</span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-[#090D12] border border-[#26332F] overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[#16A078] to-[#5CE0AD] transition-all duration-200"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            <div className="flex items-center justify-between gap-4 pt-1">
              <span className="text-[11px] text-[#6E7E78] hidden sm:inline">
                Press <kbd className="px-1.5 py-0.5 rounded bg-[#090D12] border border-[#26332F] text-[#A6B6B0]">Enter</kbd> to launch
              </span>
              <button
                type="button"
                onClick={handleEnter}
                className={`ml-auto inline-flex items-center gap-2 px-5 py-2.5 rounded-lg font-mono text-xs sm:text-sm font-semibold tracking-wider transition-all ${
                  ready
                    ? 'bg-[#16A078] hover:bg-[#1bb589] text-[#090D12] shadow-[0_0_24px_rgba(22,160,120,0.35)]'
                    : 'bg-[#151E27] text-[#F2F5F4] border border-[#26332F] hover:border-[#16A078]'
                }`}
              >
                [ ENTER WORKSPACE ]
                <ArrowRight size={15} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
