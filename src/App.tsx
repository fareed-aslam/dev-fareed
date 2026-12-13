'use client';

import { Download } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import { useCallback, useRef, useState } from 'react';
import { AnimatedHeading } from './components/AnimatedHeading';
import { ContactSection } from './components/ContactSection';
import { KineticButton } from './components/KineticButton';
import { LetterRollText } from './components/LetterRollText';
import { Navbar } from './components/Navbar';
import { NoteModal } from './components/NoteModal';
import { ParallaxShowcaseSection } from './components/ParallaxShowcaseSection';
import { Preloader } from './components/Preloader';
import { ProjectModal } from './components/ProjectModal';
import { ProjectsSection } from './components/ProjectsSection';
import { ResumeModal } from './components/ResumeModal';
import { ScrollRevealText } from './components/ScrollRevealText';
import { ScrollSectionTracker } from './components/ScrollSectionTracker';
import { SectionKicker } from './components/SectionKicker';
import { ServicesAndProcess } from './components/ServicesAndProcess';
import { StickyFeedbackAndLogos } from './components/StickyFeedbackAndLogos';
import { useHydrated } from './hooks/useHydrated';
import {
  EXPERIENCE,
  PROFILE,
  PROJECTS,
  type EngineeringNote,
  type ProjectItem,
} from './data/portfolioData';

const USER_PORTRAIT_SRC = '/images/fareed-portrait.jpg';
const ZAYLA_WAVE_GRADIENT_SRC = '/images/aurora-wave.jpg';

const ABOUT_PARAGRAPH =
  'I am a full stack developer and Computer Science student at FAST NUCES, working at the crossroads of thoughtful interfaces, scalable backend systems, and applied AI. My broad expertise across React, Next.js, ASP.NET Core, Node.js, and cloud infrastructure allows me to approach product engineering from multiple perspectives.';

const FOOTER_LINKS = [
  { label: 'HOME', href: '#top' },
  { label: 'ABOUT', href: '#about' },
  { label: 'PROJECTS', href: '#work' },
  { label: 'CAPABILITIES', href: '#capabilities' },
  { label: 'CONTACT', href: '#contact' },
];

export default function App() {
  const hydrated = useHydrated();
  const [loaded, setLoaded] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [selectedNote, setSelectedNote] = useState<EngineeringNote | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);

  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroPortraitY = useTransform(heroScroll, [0, 1], ['0%', '14%']);
  const heroPortraitScale = useTransform(heroScroll, [0, 1], [1.02, 1.1]);

  const aboutRef = useRef<HTMLElement>(null);
  const { scrollYProgress: aboutScroll } = useScroll({
    target: aboutRef,
    offset: ['start end', 'end start'],
  });
  const aboutWaveY = useTransform(aboutScroll, [0, 1], ['-6%', '6%']);

  const handlePreloaderDone = useCallback(() => {
    setLoaded(true);
  }, []);

  const handleCycleProject = (direction: 'prev' | 'next') => {
    if (!selectedProject) return;
    const currentIndex = PROJECTS.findIndex((p) => p.id === selectedProject.id);
    const nextIndex =
      direction === 'next'
        ? (currentIndex + 1) % PROJECTS.length
        : (currentIndex - 1 + PROJECTS.length) % PROJECTS.length;
    setSelectedProject(PROJECTS[nextIndex]);
  };

  return (
    <div id="top" className="relative min-h-screen bg-black text-white overflow-x-clip">
      {/* Zayla Preloader Curtain (Centered rising name + eased % counter bottom-right) */}
      <Preloader onComplete={handlePreloaderDone} />

      {/* Subtle studio film grain */}
      <div
        aria-hidden="true"
        className="studio-noise pointer-events-none fixed inset-0 z-30 opacity-[0.03]"
      />

      {/* Exact Zayla 3-Element Frosted-Glass Top Bar + Expanding Glass Dropdown Drawer */}
      <Navbar onOpenResume={() => setResumeOpen(true)} />

      {/* Tiny Live Section Progress Tracker (bottom-right) */}
      <ScrollSectionTracker />

      {/* MAIN PAGE CONTENT (z-10 slides up over fixed fiery bottom marquee!) */}
      <div className="relative z-10 bg-black shadow-[0_24px_80px_rgba(0,0,0,0.95)]">
        {/* SECTION 1: 100VH CINEMATIC OBSIDIAN-VERMILION STUDIO HERO */}
        <section
          ref={heroRef}
          aria-labelledby="hero-heading"
          className="relative h-screen min-h-[680px] w-full flex flex-col justify-end overflow-hidden bg-[#080707]"
        >
          {/* Ambient studio backdrop matching Fareed's fiery rim-lit portrait */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0"
            style={{
              background:
                'radial-gradient(ellipse 72% 88% at 72% 48%, rgba(253,50,28,0.84) 0%, rgba(202,42,14,0.5) 38%, rgba(10,9,9,0.98) 76%)',
            }}
          />

          {/* Full-height editorial studio portrait lifted cleanly above the marquee with seamless edge feathering */}
          <motion.div
            style={hydrated ? { y: heroPortraitY, scale: heroPortraitScale } : undefined}
            initial={{ opacity: 0 }}
            animate={loaded ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-none absolute inset-0 z-[1] flex items-end justify-center pb-[5vh] sm:pb-[7vh] overflow-hidden will-change-transform"
          >
            <div
              className="h-[90vh] sm:h-[96vh] max-h-[980px] flex items-end justify-center"
              style={{
                maskImage:
                  'linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.85) 12%, rgba(0,0,0,1) 24%, rgba(0,0,0,1) 82%, rgba(0,0,0,0) 100%)',
                WebkitMaskImage:
                  'linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.85) 12%, rgba(0,0,0,1) 24%, rgba(0,0,0,1) 82%, rgba(0,0,0,0) 100%)',
              }}
            >
              <img
                src={USER_PORTRAIT_SRC}
                alt={PROFILE.name}
                className="h-full w-auto max-w-none object-cover object-top select-none"
                style={{
                  maskImage:
                    'linear-gradient(90deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.85) 18%, rgba(0,0,0,1) 30%, rgba(0,0,0,1) 68%, rgba(0,0,0,0.75) 82%, rgba(0,0,0,0) 98%)',
                  WebkitMaskImage:
                    'linear-gradient(90deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.85) 18%, rgba(0,0,0,1) 30%, rgba(0,0,0,1) 68%, rgba(0,0,0,0.75) 82%, rgba(0,0,0,0) 98%)',
                }}
              />
            </div>
          </motion.div>

          {/* Editorial top & bottom scrim for velvety edge integration & crisp navbar/marquee contrast */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[2]"
            style={{
              background:
                'linear-gradient(180deg, rgba(8,7,7,0.72) 0%, rgba(8,7,7,0.18) 16%, rgba(0,0,0,0) 34%, rgba(0,0,0,0.14) 60%, rgba(0,0,0,0.88) 100%)',
            }}
          />

          {/* Bottom-aligned Giant Smooth Marquee + Subtitle */}
          <motion.div
            initial={{ opacity: 0, y: 46 }}
            animate={loaded ? { opacity: 1, y: 0 } : { opacity: 0, y: 46 }}
            transition={{ duration: 0.78, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full pb-8 sm:pb-12"
          >
            <h1 id="hero-heading" className="sr-only">
              {PROFILE.name} — an independent Full Stack Developer &amp; AI Engineer based in {PROFILE.location}
            </h1>

            <div className="w-full overflow-hidden mask-fade-x select-none">
              <div aria-hidden="true" className="zayla-marquee-hero">
                {[0, 1].map((loopIdx) => (
                  <div key={loopIdx} className="flex items-center shrink-0">
                    {[0, 1].map((itemIdx) => (
                      <span
                        key={`${loopIdx}-${itemIdx}`}
                        className="font-display text-[clamp(3.8rem,13vw,13.5rem)] leading-[0.9] font-bold uppercase tracking-[-0.05em] text-white whitespace-nowrap inline-flex items-center drop-shadow-[0_6px_30px_rgba(0,0,0,0.55)]"
                      >
                        <span className="px-6 sm:px-10">{PROFILE.name}</span>
                        <span className="font-normal text-[#FD321C]">—</span>
                      </span>
                    ))}
                  </div>
                ))}
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={loaded ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.72, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-[1660px] mx-auto px-5 sm:px-8 pt-5 sm:pt-7 flex flex-col sm:flex-row sm:items-end justify-between gap-4"
            >
              <p className="font-display text-sm sm:text-lg lg:text-xl font-medium uppercase tracking-[-0.01em] text-white/90 max-w-xl">
                an independent Full Stack Developer &amp; AI Engineer based in {PROFILE.location}
              </p>

              <div className="flex items-center gap-3">
                <KineticButton label="EXPLORE WORK" href="#work" variant="accent" />
                <button
                  type="button"
                  onClick={() => setResumeOpen(true)}
                  className="px-5 py-3.5 rounded-[6px] text-xs sm:text-sm font-semibold uppercase tracking-[0.02em] text-white border border-white/25 bg-black/30 backdrop-blur-md hover:border-[#FD321C] hover:bg-black/60 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  RÉSUMÉ
                </button>
              </div>
            </motion.div>
          </motion.div>
        </section>

        {/* SECTION 2: CENTERED FROSTED-GLASS ABOUT SECTION OVER ZAYLA COLORFUL SILK WAVE */}
        <section
          id="about"
          ref={aboutRef}
          aria-labelledby="about-heading"
          className="relative py-16 sm:py-24 px-4 sm:px-8 bg-black overflow-hidden"
        >
          {/* Full-bleed dreamy cobalt-violet-vermilion-gold aurora wave with smooth scroll parallax behind frosted glass */}
          <motion.div
            aria-hidden="true"
            style={hydrated ? { y: aboutWaveY } : undefined}
            className="pointer-events-none absolute -inset-y-12 inset-x-0 z-0 overflow-hidden will-change-transform"
          >
            <img
              src={ZAYLA_WAVE_GRADIENT_SRC}
              alt=""
              className="w-full h-full object-cover object-center animate-wave-breathe brightness-[1.06] saturate-[1.15] select-none"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(180deg, #000000 0%, rgba(0,0,0,0.06) 24%, rgba(0,0,0,0.08) 76%, #000000 100%)',
              }}
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 36, scale: 0.97 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.78, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 max-w-[1660px] mx-auto rounded-[12px] border border-white/14 px-6 sm:px-10 py-24 sm:py-36 lg:py-40 flex flex-col items-center justify-center text-center gap-[30px] overflow-hidden"
            style={{
              backgroundColor: 'rgba(28, 28, 32, 0.34)',
              backdropFilter: 'blur(24px) saturate(140%)',
              WebkitBackdropFilter: 'blur(24px) saturate(140%)',
            }}
          >
            {/* Subtle top glass rim sheen */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/25 to-transparent"
            />

            <div className="flex flex-col items-center space-y-3">
              <SectionKicker label="WHO I AM!" />
              <h2 id="about-heading" className="sr-only">
                About Me
              </h2>
            </div>

            <ScrollRevealText
              text={ABOUT_PARAGRAPH}
              className="font-display text-[21px] sm:text-[30px] lg:text-[40px] leading-[1.26] font-semibold tracking-[-0.03em] text-white text-center max-w-[960px] mx-auto"
            />

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="pt-2 flex flex-wrap items-center justify-center gap-4"
            >
              <KineticButton
                label="MORE ABOUT ME"
                onClick={() => setResumeOpen(true)}
                variant="accent"
              />
              <KineticButton
                label="GITHUB"
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="outline"
              />
            </motion.div>
          </motion.div>
        </section>

        {/* SECTION 3: SELECTED WORKS (SIDE-ENTRY ANIMATIONS + STYLED REAL SCREENSHOTS) */}
        <ProjectsSection onOpenProject={(project) => setSelectedProject(project)} />

        {/* SECTION 4: SCROLL-ANIMATED 3-COLUMN PARALLAX IMAGE SHOWCASE (ZAYLA Section - images) */}
        <ParallaxShowcaseSection
          onOpenProject={(project) => setSelectedProject(project)}
        />

        {/* SECTION 5 & 6: SOLUTIONS I PROVIDE + UNIQUE ANGLE */}
        <ServicesAndProcess />

        {/* SECTION 7 & 8: STICKY TRUSTED FEEDBACK (3-LANE) + MONOCHROME GLASS ICONS CURTAIN */}
        <StickyFeedbackAndLogos onOpenNote={(note) => setSelectedNote(note)} />

        {/* SECTION 9: EXPERIENCE & MILESTONES (ZAYLA 2-COLUMN STICKY AWARDS & HONORS FORMAT) */}
        <section
          id="experience"
          aria-labelledby="experience-heading"
          className="relative z-20 py-24 sm:py-36 bg-black border-t border-white/15"
        >
          <div className="max-w-[1660px] mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
              <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6 min-w-0">
                <SectionKicker label="Along the way" />
                <AnimatedHeading
                  id="experience-heading"
                  lines={['EXPERIENCE', '& MILESTONES']}
                  className="!text-[38px] sm:!text-[54px] lg:!text-[46px] xl:!text-[58px] !leading-[0.94] !tracking-[-0.04em]"
                />
                <div className="font-display text-3xl sm:text-5xl font-bold tabular-nums tracking-[-0.04em] bg-gradient-to-r from-[#FD321C] to-[#FF8A00] bg-clip-text text-transparent">
                  2023 — 2026
                </div>
                <KineticButton
                  label="VIEW RÉSUMÉ"
                  onClick={() => setResumeOpen(true)}
                  variant="accent"
                />
              </div>

              <div className="lg:col-span-7 divide-y divide-white/15">
                {EXPERIENCE.map((item, idx) => (
                  <motion.article
                    key={item.id}
                    initial={{ opacity: 0, x: 32, y: 16 }}
                    whileInView={{ opacity: 1, x: 0, y: 0 }}
                    viewport={{ once: true, amount: 0.18 }}
                    transition={{
                      delay: idx * 0.06,
                      duration: 0.62,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="group relative py-8 first:pt-0 last:pb-0 grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-8"
                  >
                    <div className="sm:col-span-5 space-y-1">
                      <h3 className="font-display text-xl sm:text-2xl font-semibold uppercase tracking-[-0.02em] text-white group-hover:text-[#FD321C] transition-colors">
                        {item.company}
                      </h3>
                      <p className="text-sm font-medium text-[#BFBBBB]">{item.role}</p>
                      <p className="text-xs font-mono tabular-nums text-[#8F8F8F] pt-1">
                        {item.period} · {item.location}
                      </p>
                    </div>

                    <div className="sm:col-span-7 space-y-2.5">
                      {item.highlights.map((h, i) => (
                        <p key={i} className="text-sm leading-relaxed text-[#BFBBBB]">
                          {h}
                        </p>
                      ))}
                      <p className="text-xs font-mono text-[#8F8F8F] pt-1">
                        {item.stack.join(' · ')}
                      </p>
                    </div>
                  </motion.article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 10: GLASSY + FIERY GRADIENT CTA BAND */}
        <ContactSection />

        {/* SECTION 11: EXACT ZAYLA FOOTER WITH ANIMATED SOCIALS */}
        <footer className="relative z-20 bg-black pt-16 sm:pt-24 pb-12">
          <div className="max-w-[1660px] mx-auto px-5 sm:px-8">
            <motion.div
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-14 pb-16 sm:pb-20 border-b border-white/15 items-start"
            >
              {/* Left side: Circular studio portrait + Uppercase Name/Role/Location + Fiery EMAIL ME button */}
              <div className="lg:col-span-6 space-y-7">
                <div className="flex items-center gap-5">
                  <a
                    href="/images/fareed-linkedin-profile.png"
                    download="muhammad-fareed-linkedin-avatar.png"
                    title="Click to download high-res LinkedIn profile photo"
                    aria-label="Download Muhammad Fareed LinkedIn profile photo"
                    className="group relative w-[74px] h-[74px] rounded-full overflow-hidden shrink-0 shadow-[0_0_24px_rgba(253,50,28,0.28)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FD321C]"
                  >
                    <img
                      src="/images/fareed-avatar-round.png"
                      alt={PROFILE.name}
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <Download className="w-5 h-5 text-white" />
                    </span>
                  </a>
                  <div className="space-y-1">
                    <p className="font-display text-xl sm:text-2xl font-semibold uppercase tracking-[-0.02em] text-white">
                      {PROFILE.name}
                    </p>
                    <p className="text-sm sm:text-base font-medium uppercase tracking-[0.02em] text-[#8F8F8F]">
                      {PROFILE.role}
                    </p>
                  </div>
                </div>

                <div className="text-sm sm:text-base font-medium uppercase tracking-[0.02em] leading-relaxed text-white/90">
                  <p>FAST NUCES · BS COMPUTER SCIENCE</p>
                  <p>{PROFILE.location}</p>
                </div>

                <div>
                  <KineticButton
                    label="EMAIL ME"
                    href={`mailto:${PROFILE.email}`}
                    variant="accent"
                    className="!px-9 !py-4"
                  />
                </div>
              </div>

              {/* Right side: HUGE STACKED BOLD UPPERCASE LINKS WITH STAGGERED ENTRANCE + PER-LETTER ROLL */}
              <nav
                aria-label="Footer navigation"
                className="lg:col-span-6 flex flex-col items-start lg:pl-16 space-y-1"
              >
                {FOOTER_LINKS.map((link, idx) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    initial={{ opacity: 0, x: 24 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      delay: idx * 0.055,
                      duration: 0.52,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="group letter-roll-trigger font-display text-[38px] sm:text-[52px] lg:text-[60px] font-bold uppercase tracking-[-0.04em] leading-[1.0] text-white hover:text-[#FD321C] transition-colors"
                  >
                    <LetterRollText text={link.label} staggerMs={16} />
                  </motion.a>
                ))}
              </nav>
            </motion.div>

            {/* Bottom Copyrights & Animated Socials Strip (Zayla per-letter roll on every link!) */}
            <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs font-medium uppercase tracking-[0.06em] text-[#8F8F8F]">
              <p>© 2026 {PROFILE.name} · All rights reserved</p>

              <div className="flex flex-wrap items-center gap-8 text-white">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="letter-roll-trigger hover:text-[#FD321C] transition-colors inline-flex items-center"
                >
                  <LetterRollText text="GITHUB" staggerMs={22} />
                </a>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="letter-roll-trigger hover:text-[#FD321C] transition-colors inline-flex items-center"
                >
                  <LetterRollText text="LINKEDIN" staggerMs={22} />
                </a>
                <a
                  href={PROFILE.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="letter-roll-trigger hover:text-[#FD321C] transition-colors inline-flex items-center"
                >
                  <LetterRollText text="WHATSAPP" staggerMs={22} />
                </a>
                <button
                  type="button"
                  onClick={() => setResumeOpen(true)}
                  className="letter-roll-trigger hover:text-[#FF8A00] transition-colors cursor-pointer uppercase inline-flex items-center"
                >
                  <LetterRollText text="RÉSUMÉ" staggerMs={22} />
                </button>
              </div>
            </div>
          </div>
        </footer>
      </div>

      {/* ZAYLA ICONIC BOTTOM SPACER + FIXED REVEAL FIERY GRADIENT MARQUEE CURTAIN */}
      <div
        aria-hidden="true"
        className="pointer-events-none h-[170px] sm:h-[210px] w-full"
      />
      <div
        aria-hidden="true"
        className="fixed bottom-0 left-0 right-0 z-0 h-[170px] sm:h-[210px] bg-zayla-gradient-105 flex items-center overflow-hidden select-none"
      >
        <div className="zayla-marquee-footer">
          {[0, 1].map((loopIdx) => (
            <div key={loopIdx} className="flex items-center shrink-0">
              {[0, 1].map((itemIdx) => (
                <span
                  key={`${loopIdx}-${itemIdx}`}
                  className="font-display text-[clamp(3.8rem,12vw,11.5rem)] leading-[0.92] font-bold uppercase tracking-[-0.05em] text-[#121212] whitespace-nowrap inline-flex items-center"
                >
                  <span className="px-6 sm:px-10">{PROFILE.name}</span>
                  <span className="font-normal opacity-80">—</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Interactive Modals */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onSelectProject={handleCycleProject}
      />
      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
      <NoteModal note={selectedNote} onClose={() => setSelectedNote(null)} />
    </div>
  );
}
