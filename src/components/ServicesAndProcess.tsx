import { motion } from 'motion/react';
import { useState } from 'react';
import { CAPABILITIES } from '../data/portfolioData';
import { AnimatedHeading } from './AnimatedHeading';
import { KineticButton } from './KineticButton';
import { SectionKicker } from './SectionKicker';

const ZAYLA_PROCESS = [
  {
    index: '01',
    title: 'DISCOVER',
    description:
      'Every project begins with understanding your goals. I take the time to learn about your product, target audience, and technical constraints before writing the first line of code.',
  },
  {
    index: '02',
    title: 'DESIGN',
    description:
      'Once the direction is clear, I craft clean, modern, user-centered interfaces and solid system schemas that balance aesthetics, usability, and maintainability.',
  },
  {
    index: '03',
    title: 'DEVELOP',
    description:
      'From responsive Next.js interfaces to ASP.NET Core, Node.js, and AI-powered APIs, I write scalable, maintainable code that performs smoothly across all devices.',
  },
  {
    index: '04',
    title: 'DELIVER',
    description:
      'I profile real bottlenecks and thoroughly test before launch on AWS, Vercel, or Docker—delivering clear documentation and ongoing support as needed.',
  },
];

export function ServicesAndProcess() {
  const [hoveredService, setHoveredService] = useState<number>(0);
  const [activeStep, setActiveStep] = useState<number>(0);

  return (
    <>
      {/* SECTION: CAPABILITIES — SOLUTIONS I PROVIDE */}
      <section
        id="capabilities"
        aria-labelledby="capabilities-heading"
        className="relative py-24 sm:py-36 bg-black overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[860px] h-[440px] rounded-full bg-gradient-to-r from-[#FD321C]/18 via-[#FF8A00]/12 to-transparent blur-[150px]"
        />

        <div className="relative max-w-[1660px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-14 sm:mb-20">
            <div className="space-y-4">
              <SectionKicker label="capabilities" />
              <AnimatedHeading
                id="capabilities-heading"
                lines={['SOLUTIONS', 'I PROVIDE']}
              />
            </div>

            <KineticButton label="LET'S CONNECT" href="#contact" variant="accent" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {CAPABILITIES.map((cap, idx) => {
              const isHighlighted = hoveredService === idx;
              const num = `0${idx + 1}`;

              return (
                <motion.div
                  key={cap.index}
                  initial={{ opacity: 0, y: 48, scale: 0.94 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    delay: idx * 0.08,
                    duration: 0.62,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  whileHover={{ y: -6 }}
                  onMouseEnter={() => setHoveredService(idx)}
                  onFocus={() => setHoveredService(idx)}
                  tabIndex={0}
                  className="relative flex flex-col justify-between rounded-[12px] p-7 sm:p-8 min-h-[390px] border border-white/15 overflow-hidden transition-colors duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FD321C]"
                  style={{
                    background: isHighlighted
                      ? 'linear-gradient(171deg, #FD321C 0%, #FF8A00 110%)'
                      : 'rgba(45, 45, 45, 0.3)',
                    backdropFilter: 'blur(30px)',
                  }}
                >
                  <div className="relative z-10 space-y-6">
                    <h3 className="font-display text-2xl sm:text-[26px] font-semibold uppercase tracking-[-0.03em] text-white">
                      {cap.title.split(' ')[0]}
                    </h3>

                    <ul className="space-y-2.5 text-sm sm:text-[15px] font-medium">
                      {cap.skills.map((skill) => (
                        <li
                          key={skill}
                          className={`pb-2 border-b last:border-0 last:pb-0 transition-colors ${
                            isHighlighted
                              ? 'text-white/95 border-white/25'
                              : 'text-[#BFBBBB] border-white/10'
                          }`}
                        >
                          {skill}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="relative z-10 pt-8 flex items-end justify-between">
                    <span
                      className={`text-xs max-w-[18ch] leading-snug transition-colors ${
                        isHighlighted ? 'text-white/90' : 'text-[#8F8F8F]'
                      }`}
                    >
                      {cap.subtitle}
                    </span>
                    <span
                      className={`font-display text-5xl sm:text-6xl font-bold leading-none tabular-nums tracking-[-0.05em] transition-colors ${
                        isHighlighted ? 'text-[#121212]/45' : 'text-white/15'
                      }`}
                    >
                      {num}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION: PROCESS — UNIQUE ANGLE */}
      <section
        id="process"
        aria-labelledby="process-heading"
        className="py-24 sm:py-36 bg-black"
      >
        <div className="max-w-[1660px] mx-auto px-5 sm:px-8">
          <div className="space-y-4 mb-14 sm:mb-20">
            <SectionKicker label="process" />
            <AnimatedHeading id="process-heading" lines={['UNIQUE', 'ANGLE']} />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {ZAYLA_PROCESS.map((step, idx) => {
              const isActive = activeStep === idx;

              return (
                <motion.div
                  key={step.index}
                  initial={{ opacity: 0, x: idx % 2 === 0 ? -48 : 48, y: 24, scale: 0.96 }}
                  whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  onViewportEnter={() => setActiveStep(idx)}
                  transition={{
                    delay: (idx % 2) * 0.08,
                    duration: 0.68,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  onMouseEnter={() => setActiveStep(idx)}
                  onFocus={() => setActiveStep(idx)}
                  onClick={() => setActiveStep(idx)}
                  role="button"
                  tabIndex={0}
                  aria-pressed={isActive}
                  className={`relative rounded-[12px] p-8 sm:p-11 border border-white/15 overflow-hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FD321C] ${
                    idx % 2 === 1 ? 'md:mt-12' : ''
                  }`}
                  style={{
                    background: 'rgba(45, 45, 45, 0.3)',
                  }}
                >
                  {isActive && (
                    <motion.div
                      layoutId="zayla-process-fiery-bg"
                      transition={{ type: 'spring', stiffness: 250, damping: 28 }}
                      className="pointer-events-none absolute inset-0 rounded-[12px] bg-zayla-gradient-171"
                    />
                  )}

                  <div className="relative z-10 space-y-6">
                    <div className="flex items-center justify-between">
                      <span
                        className={`font-mono text-sm sm:text-base tabular-nums font-bold ${
                          isActive ? 'text-white' : 'text-[#8F8F8F]'
                        }`}
                      >
                        <span className={isActive ? 'text-[#121212]' : 'text-[#FD321C]'}>
                          /
                        </span>{' '}
                        {step.index}
                      </span>

                      <div className="flex items-center gap-1.5" aria-hidden="true">
                        {[0, 1, 2, 3].map((dotIdx) => (
                          <span
                            key={dotIdx}
                            className={`w-2.5 h-2.5 rounded-[2px] transition-colors ${
                              dotIdx === idx
                                ? isActive
                                  ? 'bg-[#121212]'
                                  : 'bg-[#FD321C]'
                                : isActive
                                  ? 'bg-white/35'
                                  : 'bg-white/15'
                            }`}
                          />
                        ))}
                      </div>
                    </div>

                    <h3 className="font-display text-2xl sm:text-[34px] font-semibold uppercase tracking-[-0.03em] text-white">
                      {step.title}
                    </h3>

                    <p
                      className={`text-sm sm:text-base leading-relaxed transition-colors ${
                        isActive ? 'text-white/95' : 'text-[#BFBBBB]'
                      }`}
                    >
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
