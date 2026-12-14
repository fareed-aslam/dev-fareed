'use client';

import { ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { PROFILE } from '../data/portfolioData';
import { LetterRollText } from './LetterRollText';

const MENU_LINKS = [
  { label: 'HOME', href: '#top' },
  { label: 'ABOUT', href: '#about' },
  { label: 'PROJECTS', href: '#work' },
  { label: 'CAPABILITIES', href: '#capabilities' },
  { label: 'EXPERIENCE', href: '#experience' },
  { label: 'CONTACT', href: '#contact' },
];

interface NavbarProps {
  onOpenResume: () => void;
}

export function Navbar({ onOpenResume }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [menuOpen]);

  return (
    <>
      {/* Zayla Centered Frosted-Glass Full-Viewport Overlay — fits completely on every screen */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 z-[45] bg-black/65 backdrop-blur-[4px]"
            />

            <motion.div
              initial={{ opacity: 0, y: -20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -16, scale: 0.98 }}
              transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
              style={{
                transformOrigin: 'top center',
                backgroundColor: 'rgba(28, 28, 32, 0.62)',
                backdropFilter: 'blur(50px) saturate(145%)',
                WebkitBackdropFilter: 'blur(50px) saturate(145%)',
              }}
              role="dialog"
              aria-modal="true"
              aria-label="Site navigation"
              className="fixed inset-2.5 sm:inset-3 z-[46] flex flex-col justify-between rounded-[12px] border border-white/15 pt-20 sm:pt-24 pb-5 sm:pb-7 px-5 sm:px-10 shadow-[0_28px_90px_rgba(0,0,0,0.8)] overflow-y-auto overscroll-contain"
            >
              {/* Subtle top glass hairline highlight */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/30 to-transparent"
              />

              {/* Exact Zayla Centered Stacked Uppercase Links — dynamically scales to viewport height */}
              <nav className="w-full max-w-[1440px] mx-auto my-auto py-3 flex flex-col items-center gap-[clamp(0.15rem,1dvh,0.5rem)]">
                {MENU_LINKS.map((item, idx) => (
                  <motion.a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: 0.035 * idx,
                      duration: 0.36,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="group letter-roll-trigger font-display text-[clamp(1.5rem,min(7vw,5.2dvh),3.35rem)] font-bold tracking-[-0.04em] leading-[1.08] text-white hover:text-[#FD321C] transition-colors py-0.5 sm:py-1"
                  >
                    <LetterRollText text={item.label} staggerMs={16} />
                  </motion.a>
                ))}
              </nav>

              {/* Clean bottom strip inside glass drawer */}
              <div className="w-full max-w-[1440px] mx-auto pt-4 sm:pt-5 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 text-xs uppercase tracking-[0.06em] text-[#BFBBBB] shrink-0">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="hover:text-white transition-colors"
                >
                  {PROFILE.email}
                </a>

                <div className="flex flex-wrap items-center justify-center gap-6">
                  <button
                    type="button"
                    onClick={() => {
                      setMenuOpen(false);
                      onOpenResume();
                    }}
                    className="letter-roll-trigger inline-flex items-center gap-1 text-[#FF8A00] hover:text-white transition-colors cursor-pointer uppercase font-medium"
                  >
                    <LetterRollText text="RÉSUMÉ" staggerMs={18} />
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="letter-roll-trigger hover:text-white transition-colors"
                  >
                    <LetterRollText text="GITHUB" staggerMs={18} />
                  </a>
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="letter-roll-trigger hover:text-white transition-colors"
                  >
                    <LetterRollText text="LINKEDIN" staggerMs={18} />
                  </a>
                  <a
                    href={PROFILE.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="letter-roll-trigger hover:text-white transition-colors"
                  >
                    <LetterRollText text="WHATSAPP" staggerMs={18} />
                  </a>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Compact, Transparent Zayla 3-Element Top Bar with Refined Glassy Menu Trigger */}
      <motion.header
        initial={{ opacity: 0, y: -14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-0 left-0 right-0 z-50 px-5 sm:px-8 pt-5 pb-4 pointer-events-none"
      >
        <div className="relative max-w-[1660px] mx-auto flex items-center justify-between">
          {/* Left: Brand Wordmark */}
          <a
            href="#top"
            onClick={() => setMenuOpen(false)}
            className="pointer-events-auto group letter-roll-trigger font-display text-[15px] sm:text-[16px] font-semibold tracking-[-0.02em] leading-none uppercase text-white hover:text-[#FD321C] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FD321C]"
          >
            <LetterRollText text="FAREED" staggerMs={20} />
          </a>

          {/* Exact Center: Sleek Tactile Frosted Menu Trigger */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className={`pointer-events-auto absolute left-1/2 -translate-x-1/2 inline-flex items-center gap-2.5 px-4 py-2 rounded-full border text-[13px] font-medium tracking-[0.02em] uppercase leading-none transition-all duration-300 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FD321C] ${
              menuOpen
                ? 'border-[#FD321C]/70 bg-[#FD321C]/15 text-white shadow-[0_0_24px_rgba(253,50,28,0.28)]'
                : 'border-white/18 bg-black/30 hover:bg-white/12 hover:border-white/35 text-white shadow-[0_4px_20px_rgba(0,0,0,0.35)]'
            }`}
            style={{
              backdropFilter: 'blur(18px)',
              WebkitBackdropFilter: 'blur(18px)',
            }}
          >
            <span
              className="relative w-3.5 h-2.5 flex flex-col justify-between"
              aria-hidden="true"
            >
              <motion.span
                initial={false}
                animate={menuOpen ? { rotate: 45, y: 4 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.25, ease: [0.625, 0.05, 0, 1] }}
                className="block w-3.5 h-[1.5px] rounded-full bg-current origin-center"
              />
              <motion.span
                initial={false}
                animate={menuOpen ? { rotate: -45, y: -4 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.25, ease: [0.625, 0.05, 0, 1] }}
                className="block w-3.5 h-[1.5px] rounded-full bg-current origin-center"
              />
            </span>
            <span>{menuOpen ? 'Close' : 'Menu'}</span>
          </button>

          {/* Right: CONTACT Link */}
          <a
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className="pointer-events-auto group letter-roll-trigger font-display text-[14px] sm:text-[15px] font-semibold tracking-[-0.02em] leading-none uppercase text-white hover:text-[#FD321C] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FD321C]"
          >
            <LetterRollText text="CONTACT" staggerMs={20} />
          </a>
        </div>
      </motion.header>
    </>
  );
}
