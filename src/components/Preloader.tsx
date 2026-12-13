'use client';

import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { PROFILE } from '../data/portfolioData';

interface PreloaderProps {
  onComplete: () => void;
}

const PRELOADER_STORAGE_KEY = 'fareed_preloader_last_run';
let hasPreloaderPlayedInRuntime = false;

function computeShouldSkip(): boolean {
  if (hasPreloaderPlayedInRuntime) return true;
  if (typeof window === 'undefined') return false;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return true;

  try {
    const lastRun = window.sessionStorage.getItem(PRELOADER_STORAGE_KEY);
    if (lastRun && Date.now() - Number(lastRun) < 4000) {
      return true;
    }
  } catch {
    // Ignore storage restrictions
  }
  return false;
}

export function Preloader({ onComplete }: PreloaderProps) {
  // Deterministic initial state across SSR & hydration to avoid hydration mismatches
  const [progress, setProgress] = useState<number>(0);
  const [done, setDone] = useState<boolean>(false);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    if (computeShouldSkip()) {
      hasPreloaderPlayedInRuntime = true;
      setProgress(100);
      setDone(true);
      onCompleteRef.current();
      return;
    }

    hasPreloaderPlayedInRuntime = true;
    try {
      window.sessionStorage.setItem(PRELOADER_STORAGE_KEY, String(Date.now()));
    } catch {
      // Ignore storage restrictions
    }

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const duration = 1200;
    const start = performance.now();
    let rafId = 0;
    let finishTimer = 0;
    let cancelled = false;

    const completeNow = () => {
      if (cancelled) return;
      setProgress(100);
      setDone(true);
      document.body.style.overflow = originalOverflow;
      onCompleteRef.current();
    };

    const tick = (now: number) => {
      if (cancelled) return;
      const elapsed = now - start;
      const t = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));

      if (t < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        finishTimer = window.setTimeout(completeNow, 160);
      }
    };

    rafId = window.requestAnimationFrame(tick);

    // Hard failsafe so the preloader can never stall under throttled tabs
    const failsafeTimer = window.setTimeout(completeNow, duration + 900);

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(finishTimer);
      window.clearTimeout(failsafeTimer);
      document.body.style.overflow = originalOverflow;
    };
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          initial={false}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.78, ease: [0.76, 0, 0.24, 1] }}
          onClick={() => {
            setProgress(100);
            setDone(true);
            document.body.style.overflow = '';
            onCompleteRef.current();
          }}
          className="fixed inset-0 z-[100] bg-black flex flex-col justify-between p-6 sm:p-10 overflow-hidden cursor-pointer select-none will-change-transform"
          aria-label="Loading Muhammad Fareed portfolio"
          role="status"
        >
          {/* Animated fiery red-orange glow sweep across dark obsidian */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0.65, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1.06 }}
            transition={{ duration: 1.25, ease: 'easeOut' }}
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 85% 75% at 50% 85%, #FD321C 0%, rgba(255,138,0,0.48) 38%, rgba(18,18,18,0.92) 82%)',
            }}
          />

          {/* Top minimal status bar */}
          <div className="relative z-10 flex items-center justify-between text-[11px] font-medium uppercase tracking-[0.14em] text-white/75">
            <span>FAREED</span>
            <span>{PROFILE.location}</span>
          </div>

          {/* Center sleek rising name + animated fiery progress ribbon */}
          <div className="relative z-10 my-auto flex flex-col items-center text-center gap-5">
            <div className="overflow-hidden">
              <motion.span
                initial={{ y: '110%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="block font-display text-[clamp(2.25rem,8vw,6.5rem)] font-bold uppercase leading-[0.9] tracking-[-0.05em] text-white"
              >
                {PROFILE.name}
              </motion.span>
            </div>

            <div className="w-full max-w-xs flex items-center gap-3">
              <div className="flex-1 h-[2px] bg-white/15 rounded-full overflow-hidden">
                <div
                  className="h-full bg-zayla-gradient-105"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#FF8A00]">
                LOADING
              </span>
            </div>
          </div>

          {/* Bottom row: role on left + smooth 60fps % counter on bottom right */}
          <div className="relative z-10 flex items-end justify-between gap-4">
            <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-white/70 pb-1">
              {PROFILE.role}
            </span>
            <div className="font-display text-[clamp(3rem,9vw,6.75rem)] leading-[0.84] font-bold tracking-[-0.05em] tabular-nums text-white">
              {progress}
              <span className="text-[#FF8A00]">%</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
