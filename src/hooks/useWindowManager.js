import { useState, useCallback } from 'react';
import { DESKTOP_APPS } from '../data/apps';

function clampPosition(x, y, width, height) {
  if (typeof window === 'undefined') return { x, y };
  const maxX = Math.max(16, window.innerWidth - Math.min(width, window.innerWidth - 32) - 16);
  const maxY = Math.max(56, window.innerHeight - 120);
  return {
    x: Math.max(12, Math.min(x, maxX)),
    y: Math.max(52, Math.min(y, maxY)),
  };
}

export function useWindowManager() {
  const [windows, setWindows] = useState({});
  const [zOrder, setZOrder] = useState([]);

  const openApp = useCallback((appId) => {
    const appMeta = DESKTOP_APPS.find((a) => a.id === appId);
    if (!appMeta) return;

    setWindows((prev) => {
      const existing = prev[appId];
      if (existing) {
        return {
          ...prev,
          [appId]: {
            ...existing,
            isOpen: true,
            isMinimized: false,
          },
        };
      }

      const pos = clampPosition(
        appMeta.defaultPos.x,
        appMeta.defaultPos.y,
        appMeta.defaultSize.width,
        appMeta.defaultSize.height
      );

      return {
        ...prev,
        [appId]: {
          id: appId,
          isOpen: true,
          isMinimized: false,
          isMaximized: false,
          position: pos,
          size: { ...appMeta.defaultSize },
        },
      };
    });

    setZOrder((prev) => [...prev.filter((id) => id !== appId), appId]);
  }, []);

  const closeApp = useCallback((appId) => {
    setWindows((prev) => {
      const next = { ...prev };
      delete next[appId];
      return next;
    });
    setZOrder((prev) => prev.filter((id) => id !== appId));
  }, []);

  const minimizeApp = useCallback((appId) => {
    setWindows((prev) => {
      if (!prev[appId]) return prev;
      return {
        ...prev,
        [appId]: {
          ...prev[appId],
          isMinimized: true,
        },
      };
    });
  }, []);

  const toggleMaximizeApp = useCallback((appId) => {
    setWindows((prev) => {
      if (!prev[appId]) return prev;
      return {
        ...prev,
        [appId]: {
          ...prev[appId],
          isMaximized: !prev[appId].isMaximized,
          isMinimized: false,
        },
      };
    });
    setZOrder((prev) => [...prev.filter((id) => id !== appId), appId]);
  }, []);

  const focusApp = useCallback((appId) => {
    setZOrder((prev) => {
      if (prev[prev.length - 1] === appId) return prev;
      return [...prev.filter((id) => id !== appId), appId];
    });
  }, []);

  const updateWindowPosition = useCallback((appId, x, y) => {
    setWindows((prev) => {
      const win = prev[appId];
      if (!win) return prev;
      const clamped = clampPosition(x, y, win.size.width, win.size.height);
      return {
        ...prev,
        [appId]: {
          ...win,
          position: clamped,
        },
      };
    });
  }, []);

  const activeAppId = zOrder.filter((id) => windows[id]?.isOpen && !windows[id]?.isMinimized).slice(-1)[0] || null;
  const openWindowList = Object.values(windows).filter((w) => w.isOpen);

  return {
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
  };
}
