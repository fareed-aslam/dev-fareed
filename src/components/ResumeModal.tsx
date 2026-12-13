import { Check, Copy, Printer, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { CAPABILITIES, EXPERIENCE, PROFILE, PROJECTS } from '../data/portfolioData';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', handleKey);
    };
  }, [open, onClose]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 sm:p-6"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#121212] border border-white/15 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 bg-[#121212]/95 backdrop-blur-md border-b border-white/10">
              <span className="text-xs font-mono tracking-[0.06em] uppercase text-[#8F8F8F]">
                Curriculum Vitae · 2026
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-full border border-white/15 text-[#BFBBBB] hover:text-white hover:border-[#FD321C] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-[#FF8A00]" /> : <Copy className="w-3.5 h-3.5" />}
                  {copied ? 'Copied' : 'Copy Email'}
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-full bg-[#FD321C] text-white hover:bg-[#e12713] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" />
                  Print / Save PDF
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close résumé"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-white text-black hover:bg-[#FD321C] hover:text-white transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div id="printable-resume" className="p-6 sm:p-10 space-y-8">
              <div className="pb-6 border-b border-white/10">
                <h2
                  id="resume-modal-title"
                  className="font-display text-3xl font-semibold tracking-tight text-white"
                >
                  {PROFILE.name}
                </h2>
                <p className="mt-1 text-base text-[#BFBBBB]">
                  {PROFILE.role} · {PROFILE.location}
                </p>
                <p className="mt-2 text-xs font-mono text-[#8F8F8F]">
                  {PROFILE.email} · {PROFILE.phoneDisplay} · github.com/fareed-aslam · linkedin.com/in/fareed-m
                </p>
              </div>

              <section className="space-y-5">
                <h3 className="font-display text-sm font-semibold uppercase tracking-[0.08em] text-[#FF8A00]">
                  Experience &amp; Education
                </h3>
                <div className="space-y-6">
                  {EXPERIENCE.map((item) => (
                    <div key={item.id} className="space-y-2">
                      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                        <div className="font-medium text-white">
                          {item.role} <span className="text-white/30 font-normal">—</span> {item.company}
                        </div>
                        <div className="text-xs font-mono tabular-nums text-[#8F8F8F]">
                          {item.period} · {item.location}
                        </div>
                      </div>
                      <ul className="space-y-1 text-sm text-[#BFBBBB] list-disc pl-5">
                        {item.highlights.map((bullet, i) => (
                          <li key={i}>{bullet}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>

              <section className="space-y-4 pt-6 border-t border-white/10">
                <h3 className="font-display text-sm font-semibold uppercase tracking-[0.08em] text-[#FF8A00]">
                  Selected Projects
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {PROJECTS.slice(0, 6).map((p) => (
                    <div key={p.id} className="space-y-1">
                      <div className="text-sm font-medium text-white">
                        {p.title}{' '}
                        <span className="text-xs font-mono font-normal text-[#8F8F8F]">
                          ({p.domain})
                        </span>
                      </div>
                      <p className="text-xs leading-relaxed text-[#BFBBBB]">{p.summary}</p>
                    </div>
                  ))}
                </div>
              </section>

              <section className="space-y-3 pt-6 border-t border-white/10">
                <h3 className="font-display text-sm font-semibold uppercase tracking-[0.08em] text-[#FF8A00]">
                  Technical Skills
                </h3>
                <div className="space-y-2 text-sm text-[#BFBBBB]">
                  {CAPABILITIES.map((cap) => (
                    <p key={cap.index}>
                      <span className="font-medium text-white">{cap.title}:</span>{' '}
                      {cap.skills.join(', ')}
                    </p>
                  ))}
                </div>
              </section>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
