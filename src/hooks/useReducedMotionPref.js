import { useState, useEffect } from 'react';

const STORAGE_KEY = 'anushree_os_reduced_motion';

export function useReducedMotionPref() {
  const [reducedMotion, setReducedMotion] = useState(() => {
    if (typeof window === 'undefined') return false;
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved !== null) return saved === 'true';
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.classList.toggle('reduced-motion', reducedMotion);
    }
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(STORAGE_KEY, String(reducedMotion));
    }
  }, [reducedMotion]);

  return [reducedMotion, setReducedMotion];
}
