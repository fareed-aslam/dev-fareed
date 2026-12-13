import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { PROJECTS, type ProjectItem } from '../data/portfolioData';
import { EditorialImage, ProjectSchematic } from './EditorialImage';
import { useHydrated } from '../hooks/useHydrated';

interface ParallaxShowcaseSectionProps {
  onOpenProject: (project: ProjectItem) => void;
}

export function ParallaxShowcaseSection({
  onOpenProject,
}: ParallaxShowcaseSectionProps) {
  const hydrated = useHydrated();
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  // Exact Zayla Section - images transforms: outer scale + opposing vertical column parallax
  const gridScale = useTransform(scrollYProgress, [0, 0.45, 1], [1.28, 1.03, 0.96]);
  const col1Y = useTransform(scrollYProgress, [0, 1], [125, -125]);
  const col2Y = useTransform(scrollYProgress, [0, 1], [-125, 125]);
  const col3Y = useTransform(scrollYProgress, [0, 1], [125, -125]);

  const col1 = [PROJECTS[0], PROJECTS[3], PROJECTS[5]];
  const col2 = [PROJECTS[1], PROJECTS[4], PROJECTS[6]];
  const col3 = [PROJECTS[2], PROJECTS[7], PROJECTS[0]];

  const renderTile = (project: ProjectItem, key: string) => (
    <button
      key={key}
      type="button"
      onClick={() => onOpenProject(project)}
      aria-label={`Inspect ${project.title}`}
      className="group relative w-full aspect-[4/3] rounded-[12px] p-1.5 sm:p-2 overflow-hidden border border-white/15 hover:border-[#FD321C]/70 bg-[#111113] shrink-0 cursor-pointer transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-[#FD321C]"
    >
      <div className="relative w-full h-full rounded-[8px] overflow-hidden bg-[#0A0A0C]">
        {project.image ? (
          <EditorialImage
            src={project.image}
            alt={project.imageAlt || project.title}
            title={project.title}
            aspectClass="h-full"
            className="object-top brightness-[0.86] contrast-[1.06] saturate-[0.94] transition-all duration-500 group-hover:scale-105 group-hover:brightness-[0.96]"
          />
        ) : project.schematicVariant ? (
          <ProjectSchematic variant={project.schematicVariant} />
        ) : null}

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-black/20 opacity-90 group-hover:opacity-100 transition-opacity" />
        <div className="pointer-events-none absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between text-left gap-2">
          <span className="font-display text-xs sm:text-sm font-semibold uppercase tracking-[-0.02em] text-white truncate">
            {project.title}
          </span>
          <span className="font-mono text-[10px] text-[#FF8A00] shrink-0">
            /{project.index}
          </span>
        </div>
      </div>
    </button>
  );

  return (
    <section
      id="showcase"
      ref={sectionRef}
      aria-label="Visual project gallery"
      className="relative h-[130vh] sm:h-[160vh] bg-black"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center px-3 sm:px-6">
        {/* Top & bottom cinema fade scrims */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-black to-transparent z-20"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-black via-black/70 to-transparent z-20"
        />

        <motion.div
          style={hydrated ? { scale: gridScale } : undefined}
          className="w-full max-w-[1660px] grid grid-cols-3 gap-3 sm:gap-5 will-change-transform"
        >
          <motion.div
            style={hydrated ? { y: col1Y } : undefined}
            className="flex flex-col gap-3 sm:gap-5 will-change-transform"
          >
            {col1.map((p, i) => renderTile(p, `c1-${p.id}-${i}`))}
          </motion.div>

          <motion.div
            style={hydrated ? { y: col2Y } : undefined}
            className="flex flex-col gap-3 sm:gap-5 will-change-transform"
          >
            {col2.map((p, i) => renderTile(p, `c2-${p.id}-${i}`))}
          </motion.div>

          <motion.div
            style={hydrated ? { y: col3Y } : undefined}
            className="flex flex-col gap-3 sm:gap-5 will-change-transform"
          >
            {col3.map((p, i) => renderTile(p, `c3-${p.id}-${i}`))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
