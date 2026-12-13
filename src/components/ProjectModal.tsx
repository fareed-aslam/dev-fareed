import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect } from 'react';
import type { ProjectItem } from '../data/portfolioData';
import { EditorialImage, ProjectSchematic } from './EditorialImage';
import { KineticButton } from './KineticButton';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onSelectProject: (direction: 'prev' | 'next') => void;
}

export function ProjectModal({
  project,
  onClose,
  onSelectProject,
}: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowLeft') onSelectProject('prev');
      if (event.key === 'ArrowRight') onSelectProject('next');
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose, onSelectProject]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 sm:p-6"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#121212] border border-white/15 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Sticky obsidian modal bar */}
            <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 sm:px-8 py-4 bg-[#121212]/95 backdrop-blur-md border-b border-white/10">
              <div className="flex items-center gap-2.5 text-xs font-mono tabular-nums text-[#8F8F8F]">
                <span className="text-[#FD321C]">/</span>
                <span className="text-white">{project.index}</span>
                <span aria-hidden="true">·</span>
                <span>{project.category}</span>
                <span aria-hidden="true">·</span>
                <span>{project.year}</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onSelectProject('prev')}
                  aria-label="Previous project"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-white/15 text-[#BFBBBB] hover:text-white hover:border-[#FD321C] transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onSelectProject('next')}
                  aria-label="Next project"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-white/15 text-[#BFBBBB] hover:text-white hover:border-[#FD321C] transition-colors cursor-pointer"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close case study"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white text-black hover:bg-[#FD321C] hover:text-white transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* High-res media showcase */}
            <div className="aspect-[16/9] w-full overflow-hidden bg-black border-b border-white/10">
              {project.image ? (
                <EditorialImage
                  src={project.image}
                  alt={project.imageAlt || project.title}
                  title={project.title}
                  aspectClass="aspect-[16/9]"
                />
              ) : project.schematicVariant ? (
                <ProjectSchematic variant={project.schematicVariant} />
              ) : null}
            </div>

            {/* Case study narrative */}
            <div className="p-6 sm:p-10 space-y-8">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 pb-6 border-b border-white/10">
                <div className="space-y-2">
                  <h2
                    id="project-modal-title"
                    className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white"
                  >
                    {project.title}
                  </h2>
                  <p className="text-sm text-[#8F8F8F]">
                    {project.caseStudy.role} <span aria-hidden="true">·</span> {project.domain}
                  </p>
                </div>

                <KineticButton
                  label="VISIT LIVE SITE"
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="accent"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
                <div className="md:col-span-7 space-y-6">
                  <div>
                    <h3 className="text-sm font-semibold text-white mb-2">Overview</h3>
                    <p className="text-[15px] leading-relaxed text-[#BFBBBB]">
                      {project.caseStudy.overview}
                    </p>
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold text-white mb-2">
                      The Engineering Challenge
                    </h3>
                    <p className="text-[15px] leading-relaxed text-[#BFBBBB]">
                      {project.caseStudy.challenge}
                    </p>
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold text-white mb-3">
                      Architecture &amp; Decisions
                    </h3>
                    <ul className="space-y-2.5 text-[15px] leading-relaxed text-[#BFBBBB]">
                      {project.caseStudy.architecture.map((point, idx) => (
                        <li key={idx} className="flex gap-3">
                          <span className="font-mono text-xs text-[#FD321C] pt-1 tabular-nums">
                            0{idx + 1}
                          </span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="md:col-span-5 space-y-6 md:pl-6 md:border-l border-white/10">
                  <div>
                    <h3 className="text-sm font-semibold text-white mb-2">Key Outcomes</h3>
                    <ul className="space-y-2.5 text-sm leading-relaxed text-[#BFBBBB]">
                      {project.caseStudy.outcomes.map((item, idx) => (
                        <li
                          key={idx}
                          className="pb-2.5 border-b border-white/[0.08] last:border-0 last:pb-0"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold text-white mb-2">Technology Stack</h3>
                    <p className="text-sm leading-relaxed text-[#8F8F8F]">
                      {project.stack.join(' · ')}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
