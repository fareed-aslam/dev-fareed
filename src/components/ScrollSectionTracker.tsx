import { useScroll } from 'motion/react';
import { useEffect, useState } from 'react';

const SECTIONS = [
  { id: 'top', label: 'HERO' },
  { id: 'about', label: 'ABOUT' },
  { id: 'work', label: 'WORKS' },
  { id: 'showcase', label: 'GALLERY' },
  { id: 'capabilities', label: 'SOLUTIONS' },
  { id: 'process', label: 'PROCESS' },
  { id: 'feedback', label: 'FEEDBACK' },
  { id: 'stack', label: 'STACK' },
  { id: 'experience', label: 'EXPERIENCE' },
  { id: 'contact', label: 'CONTACT' },
];

export function ScrollSectionTracker() {
  const { scrollYProgress } = useScroll();
  const [percent, setPercent] = useState(0);
  const [activeSection, setActiveSection] = useState('HERO');

  useEffect(() => {
    return scrollYProgress.on('change', (latest) => {
      setPercent(Math.round(latest * 100));
    });
  }, [scrollYProgress]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          const found = SECTIONS.find((s) => s.id === visible[0].target.id);
          if (found) setActiveSection(found.label);
        }
      },
      { rootMargin: '-35% 0px -35% 0px', threshold: [0.05, 0.25, 0.5] }
    );

    SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <aside
      aria-label="Reading progress indicator"
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 pointer-events-none select-none"
    >
      <div className="flex items-center gap-3 px-3.5 py-2 rounded-[8px] bg-[#121212]/85 backdrop-blur-xl border border-white/15 shadow-[0_10px_30px_rgba(0,0,0,0.6)]">
        <span className="font-display text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.08em] text-[#BFBBBB] min-w-[66px]">
          {activeSection}
        </span>

        {/* Tiny live animated progress bar */}
        <div className="w-14 sm:w-16 h-[3px] rounded-full bg-white/15 overflow-hidden">
          <div
            className="h-full bg-zayla-gradient-105 transition-[width] duration-100 ease-out"
            style={{ width: `${Math.max(4, percent)}%` }}
          />
        </div>

        <span className="font-mono text-[11px] font-medium tabular-nums text-white min-w-[30px] text-right">
          {percent}%
        </span>
      </div>
    </aside>
  );
}
