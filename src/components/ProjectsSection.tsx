import { ArrowUpRight } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import { useRef, useState } from 'react';
import {
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from '../data/portfolioData';
import { AnimatedHeading } from './AnimatedHeading';
import { EditorialImage, ProjectSchematic } from './EditorialImage';
import { KineticButton } from './KineticButton';
import { SectionKicker } from './SectionKicker';
import { useHydrated } from '../hooks/useHydrated';

type FilterOption = 'All' | ProjectCategory;
const FILTERS: FilterOption[] = ['All', 'AI & SaaS', 'Web Platforms', 'Commerce'];

interface ProjectRowProps {
  project: ProjectItem;
  reversed: boolean;
  onOpenProject: (project: ProjectItem) => void;
}

function getCleanHost(url: string) {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return url;
  }
}

function AnimatedProjectRow({ project, reversed, onOpenProject }: ProjectRowProps) {
  const hydrated = useHydrated();
  const rowRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: rowRef,
    offset: ['start end', 'end start'],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ['-4%', '4%']);

  return (
    <article
      ref={rowRef}
      className="group py-14 sm:py-20 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center overflow-x-clip"
    >
      {/* Details Column — glides in from its own side */}
      <motion.div
        initial={{ opacity: 0, x: reversed ? 64 : -64 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.14 }}
        transition={{ duration: 0.78, ease: [0.16, 1, 0.3, 1] }}
        className={`lg:col-span-5 space-y-5 ${reversed ? 'lg:order-2' : 'lg:order-1'}`}
      >
        <div className="flex items-center gap-3 font-mono text-xs sm:text-sm tabular-nums">
          <span className="text-[#FD321C] font-bold">/</span>
          <span className="text-white font-semibold">{project.index}</span>
          <span className="text-white/25" aria-hidden="true">
            ·
          </span>
          <span className="font-sans text-[11px] sm:text-xs font-medium uppercase tracking-[0.06em] text-[#8F8F8F]">
            {project.category} · {project.year}
          </span>
        </div>

        <div className="space-y-2.5">
          <h3 className="font-display text-[30px] sm:text-[38px] lg:text-[42px] leading-[1.02] font-semibold uppercase tracking-[-0.04em] text-white">
            <button
              type="button"
              onClick={() => onOpenProject(project)}
              className="text-left hover:text-[#FD321C] transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FD321C]"
            >
              {project.title}
            </button>
          </h3>

          <p className="text-xs sm:text-[13px] font-medium uppercase tracking-[0.04em] text-[#BFBBBB]">
            {project.stack.join(', ')}
          </p>
        </div>

        <p className="text-sm sm:text-[15px] leading-relaxed text-[#8F8F8F] max-w-md">
          {project.summary}
        </p>

        <div className="flex flex-wrap items-center gap-4 pt-2">
          <KineticButton
            label="VIEW PROJECT"
            onClick={() => onOpenProject(project)}
            variant="accent"
          />

          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-3 text-xs font-semibold uppercase tracking-[0.05em] text-[#BFBBBB] hover:text-[#FF8A00] transition-colors whitespace-nowrap shrink-0"
          >
            Live Site
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </motion.div>

      {/* Media Showcase Card — enters from the opposite side with dark studio bezel */}
      <motion.div
        initial={{ opacity: 0, x: reversed ? -64 : 64, scale: 0.95 }}
        whileInView={{ opacity: 1, x: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.14 }}
        transition={{ duration: 0.82, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
        className={`lg:col-span-7 ${reversed ? 'lg:order-1' : 'lg:order-2'}`}
      >
        <button
          type="button"
          onClick={() => onOpenProject(project)}
          aria-label={`View ${project.title} case study`}
          className="relative block w-full rounded-[14px] p-2.5 sm:p-3.5 bg-[#111113] border border-white/15 hover:border-[#FD321C]/75 transition-all duration-300 shadow-[0_24px_70px_rgba(0,0,0,0.65)] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FD321C] overflow-hidden"
        >
          {/* Subtle Zayla ambient edge glow on hover */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-px rounded-[14px] opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            style={{
              background:
                'radial-gradient(60% 50% at 50% 0%, rgba(253,50,28,0.22) 0%, rgba(255,138,0,0.08) 45%, transparent 100%)',
            }}
          />

          {/* Framed dark studio preview window */}
          <div className="relative rounded-[9px] overflow-hidden bg-[#0A0A0C] border border-white/10">
            {/* Minimal dark browser top chrome */}
            <div className="flex items-center justify-between px-3.5 py-2 bg-[#161619] border-b border-white/8">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="w-2 h-2 rounded-full bg-white/20 group-hover:bg-[#FD321C] transition-colors" />
                <span className="w-2 h-2 rounded-full bg-white/15 group-hover:bg-[#FF8A00] transition-colors" />
                <span className="w-2 h-2 rounded-full bg-white/15" />
              </div>
              <span className="font-mono text-[10px] tracking-[0.04em] text-[#8F8F8F] truncate max-w-[220px]">
                {getCleanHost(project.liveUrl)}
              </span>
              <span className="font-mono text-[10px] text-[#FD321C] font-semibold">
                /{project.index}
              </span>
            </div>

            {/* Real live website screenshot with cohesive Zayla dark color-grade */}
            <div className="relative w-full aspect-[16/10] overflow-hidden bg-[#0B0B0D]">
              <motion.div
                style={hydrated ? { y: imageY } : undefined}
                className="w-full h-[108%] -mt-[4%] will-change-transform"
              >
                {project.image ? (
                  <div className="w-full h-full transition-transform duration-600 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.035]">
                    <EditorialImage
                      src={project.image}
                      alt={project.imageAlt || project.title}
                      title={project.title}
                      aspectClass="h-full"
                      className="object-top brightness-[0.92] contrast-[1.06] saturate-[0.95] group-hover:brightness-[0.98] group-hover:saturate-[1.02] transition-all duration-500"
                    />
                  </div>
                ) : project.schematicVariant ? (
                  <div className="w-full h-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]">
                    <ProjectSchematic variant={project.schematicVariant} />
                  </div>
                ) : null}
              </motion.div>

              {/* Editorial dark studio vignette to unify bright & dark site captures */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(0,0,0,0.12) 0%, rgba(0,0,0,0) 28%, rgba(0,0,0,0.08) 72%, rgba(0,0,0,0.48) 100%)',
                }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-zayla-gradient-171 opacity-0 group-hover:opacity-12 transition-opacity duration-300"
              />
            </div>
          </div>
        </button>
      </motion.div>
    </article>
  );
}

interface ProjectsSectionProps {
  onOpenProject: (project: ProjectItem) => void;
}

export function ProjectsSection({ onOpenProject }: ProjectsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('All');
  const [showAll, setShowAll] = useState(false);

  const filtered =
    activeFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeFilter);

  const displayedProjects =
    activeFilter === 'All' && !showAll ? filtered.slice(0, 4) : filtered;

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="py-24 sm:py-36 bg-black"
    >
      <div className="max-w-[1660px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 sm:pb-16 border-b border-white/15">
          <div className="space-y-4">
            <SectionKicker label="Creations" />
            <AnimatedHeading id="work-heading" lines={['SELECTED', 'WORKS']} />
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="inline-flex items-center gap-1 p-1 rounded-[8px] bg-[#121212] border border-white/15"
            >
              {FILTERS.map((filter) => {
                const isActive = activeFilter === filter;
                return (
                  <button
                    key={filter}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      setActiveFilter(filter);
                      if (filter !== 'All') setShowAll(true);
                    }}
                    className={`relative px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.03em] rounded-[5px] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive ? 'text-white' : 'text-[#8F8F8F] hover:text-white'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="zayla-project-filter-pill"
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                        className="absolute inset-0 rounded-[5px] bg-zayla-gradient-105"
                      />
                    )}
                    <span className="relative z-10">{filter}</span>
                  </button>
                );
              })}
            </div>

            {activeFilter === 'All' && (
              <KineticButton
                label={showAll ? 'SHOW TOP 04' : 'VIEW ALL WORKS'}
                onClick={() => setShowAll((prev) => !prev)}
                variant="accent"
              />
            )}
          </div>
        </div>

        <div className="divide-y divide-white/15">
          {displayedProjects.map((project, idx) => (
            <AnimatedProjectRow
              key={project.id}
              project={project}
              reversed={idx % 2 === 1}
              onOpenProject={onOpenProject}
            />
          ))}
        </div>

        {activeFilter === 'All' && !showAll && (
          <div className="pt-10 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-sm text-[#8F8F8F]">
              Viewing 04 featured works. Expand to explore Royal Eshtate, ResumiGo, Al Fatah Dental, and Grocria.
            </p>
            <KineticButton
              label="VIEW ALL WORKS"
              onClick={() => setShowAll(true)}
              variant="accent"
            />
          </div>
        )}
      </div>
    </section>
  );
}
