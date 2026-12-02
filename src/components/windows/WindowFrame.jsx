import { useRef, useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { X, Minus, Maximize2, Minimize2 } from 'lucide-react';
import AppIconGlyph from '../desktop/AppIconGlyph';

export default function WindowFrame({
  appMeta,
  windowState,
  zIndex,
  isActive,
  reducedMotion,
  onFocus,
  onClose,
  onMinimize,
  onToggleMaximize,
  onUpdatePosition,
  children,
}) {
  const dragRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    if (!isDragging) return;

    const handlePointerMove = (e) => {
      if (!dragRef.current) return;
      const dx = e.clientX - dragRef.current.startX;
      const dy = e.clientY - dragRef.current.startY;
      onUpdatePosition(appMeta.id, dragRef.current.origX + dx, dragRef.current.origY + dy);
    };

    const handlePointerUp = () => {
      setIsDragging(false);
      dragRef.current = null;
    };

    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
    };
  }, [isDragging, appMeta.id, onUpdatePosition]);

  if (!windowState || !windowState.isOpen || windowState.isMinimized) {
    return null;
  }

  const handleTitlePointerDown = (e) => {
    if (windowState.isMaximized || e.target.closest('button')) return;
    onFocus(appMeta.id);
    dragRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      origX: windowState.position.x,
      origY: windowState.position.y,
    };
    setIsDragging(true);
  };

  const isMax = windowState.isMaximized;

  const desktopStyle = isMax
    ? {
        top: '56px',
        left: '12px',
        right: '12px',
        bottom: '76px',
        width: 'auto',
        height: 'auto',
        zIndex,
      }
    : {
        top: `${windowState.position.y}px`,
        left: `${windowState.position.x}px`,
        width: `min(${windowState.size.width}px, calc(100vw - 32px))`,
        height: `min(${windowState.size.height}px, calc(100vh - 140px))`,
        zIndex,
      };

  return (
    <motion.section
      role="dialog"
      aria-label={appMeta.title}
      style={desktopStyle}
      onMouseDown={() => onFocus(appMeta.id)}
      initial={reducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 10 }}
      transition={{ duration: reducedMotion ? 0.05 : 0.2, ease: 'easeOut' }}
      className={`fixed flex flex-col rounded-xl overflow-hidden os-panel ${
        isActive ? 'os-window-shadow-active border-[#5CE0AD]/40' : 'os-window-shadow border-[#26332F]'
      }`}
    >
      {/* Window Title Bar (Draggable) */}
      <div
        onPointerDown={handleTitlePointerDown}
        onDoubleClick={() => onToggleMaximize(appMeta.id)}
        className={`flex items-center justify-between px-4 py-2.5 border-b border-[#26332F] bg-[#111923]/95 select-none ${
          isMax ? 'cursor-default' : 'cursor-grab active:cursor-grabbing'
        }`}
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="h-6 w-6 rounded bg-[#151E27] border border-[#26332F] flex items-center justify-center shrink-0">
            <AppIconGlyph name={appMeta.iconName} size={13} className="text-[#5CE0AD]" />
          </span>
          <div className="min-w-0 flex items-center gap-2.5">
            <h2 className="font-heading text-sm font-semibold text-[#F2F5F4] truncate">
              {appMeta.title}
            </h2>
            <span className="hidden sm:inline-block font-mono text-[10px] tracking-wider text-[#6E7E78] truncate">
              {appMeta.subtitle}
            </span>
          </div>
        </div>

        {/* Window Controls */}
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => onMinimize(appMeta.id)}
            aria-label={`Minimize ${appMeta.title}`}
            className="h-7 w-7 rounded-md flex items-center justify-center text-[#A6B6B0] hover:text-[#F2F5F4] hover:bg-[#151E27] transition-colors"
          >
            <Minus size={14} />
          </button>
          <button
            type="button"
            onClick={() => onToggleMaximize(appMeta.id)}
            aria-label={isMax ? `Restore ${appMeta.title}` : `Maximize ${appMeta.title}`}
            className="h-7 w-7 rounded-md flex items-center justify-center text-[#A6B6B0] hover:text-[#F2F5F4] hover:bg-[#151E27] transition-colors"
          >
            {isMax ? <Minimize2 size={13} /> : <Maximize2 size={13} />}
          </button>
          <button
            type="button"
            onClick={() => onClose(appMeta.id)}
            aria-label={`Close ${appMeta.title}`}
            className="h-7 w-7 rounded-md flex items-center justify-center text-[#A6B6B0] hover:text-[#F2F5F4] hover:bg-rose-500/20 hover:text-rose-300 transition-colors"
          >
            <X size={14} />
          </button>
        </div>
      </div>

      {/* Window Content */}
      <div className="flex-1 overflow-y-auto p-5 sm:p-6 bg-[#090D12]/60">
        {children}
      </div>
    </motion.section>
  );
}
