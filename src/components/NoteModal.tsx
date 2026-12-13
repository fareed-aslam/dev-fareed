import { X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect } from 'react';
import type { EngineeringNote } from '../data/portfolioData';

interface NoteModalProps {
  note: EngineeringNote | null;
  onClose: () => void;
}

export function NoteModal({ note, onClose }: NoteModalProps) {
  useEffect(() => {
    if (!note) return;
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
  }, [note, onClose]);

  return (
    <AnimatePresence>
      {note && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="note-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 sm:p-6"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-2xl bg-[#121212] border border-white/15 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 sm:px-8 py-4 bg-[#121212]/95 backdrop-blur-md border-b border-white/10">
              <div className="text-xs font-mono text-[#8F8F8F]">
                <span className="text-[#FF8A00]">{note.topic}</span>
                <span aria-hidden="true" className="mx-2">·</span>
                <span>{note.date}</span>
                <span aria-hidden="true" className="mx-2">·</span>
                <span>{note.readTime}</span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close note"
                className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-white text-black hover:bg-[#FD321C] hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <article className="p-6 sm:p-10 space-y-6">
              <h2
                id="note-modal-title"
                className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-white"
              >
                {note.title}
              </h2>
              <p className="text-base sm:text-lg text-[#BFBBBB] leading-relaxed">
                {note.excerpt}
              </p>

              <div className="pt-4 border-t border-white/10 space-y-5 text-[15px] leading-[1.75] text-[#BFBBBB]">
                {note.paragraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              <div className="pt-6 border-t border-white/10">
                <p className="text-xs font-mono uppercase tracking-[0.08em] text-[#FD321C]">
                  Key Takeaway
                </p>
                <p className="mt-2 text-sm text-white leading-relaxed">{note.takeaway}</p>
              </div>
            </article>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
