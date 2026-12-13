import {
  ArrowUpRight,
  Blocks,
  Cloud,
  Code2,
  Cpu,
  Database,
  Flame,
  Globe,
  Layers,
  Lock,
  Server,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { motion } from 'motion/react';
import { ENGINEERING_NOTES, type EngineeringNote } from '../data/portfolioData';
import { AnimatedHeading } from './AnimatedHeading';
import { SectionKicker } from './SectionKicker';

type FeedbackLane = 'left' | 'center' | 'right';

interface FeedbackCardItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  lane: FeedbackLane;
  note?: EngineeringNote;
}

const FEEDBACK_CARDS: FeedbackCardItem[] = [
  {
    id: 'fb-aksiq',
    quote:
      'Commended across enterprise ASP.NET Core and ABP Framework sprints for clean domain architecture, fast onboarding, and proactive full-lifecycle ownership.',
    author: 'Engineering Supervision',
    role: 'AKSiQ Pvt. Ltd. · Enterprise Modules',
    lane: 'left',
  },
  {
    id: 'fb-skkillo',
    quote:
      'Built live coding challenges, real-time Redis leaderboards, and weighted scoring dashboards across 10+ domains—cutting average recruiter evaluation time by 60%.',
    author: 'Platform Delivery Impact',
    role: 'SKKILLO · Hong Kong (Remote)',
    lane: 'right',
  },
  {
    id: 'fb-devhub',
    quote:
      'Improved production page load performance by 35% through Next.js server-side rendering and MongoDB query optimization while shipping 3+ full-stack features.',
    author: 'Production MERN Velocity',
    role: 'DevelopersHub Corporation · Remote',
    lane: 'center',
  },
  {
    id: 'fb-note-1',
    quote:
      'Most software complexity enters a codebase before a single component is rendered. Ask sharper architectural questions before choosing the stack.',
    author: 'Before the first line of code.',
    role: 'Engineering Note · 3 min read',
    lane: 'left',
    note: ENGINEERING_NOTES[0],
  },
  {
    id: 'fb-note-2',
    quote:
      'Measure the bottleneck, not the assumption. Establish a clean baseline, profile end-to-end latency, fix the largest culprit, and verify with numbers.',
    author: 'Make it work. Then make it fast.',
    role: 'Engineering Note · 4 min read',
    lane: 'right',
    note: ENGINEERING_NOTES[1],
  },
  {
    id: 'fb-fast',
    quote:
      'Combining strong Computer Science foundations at FAST NUCES with real-world SaaS, AI voice synthesis, and enterprise delivery across distributed teams.',
    author: 'Full-Lifecycle Ownership',
    role: 'FAST NUCES · BS Computer Science',
    lane: 'center',
  },
];

const STACK_LOGOS = [
  { name: 'REACT.JS', sub: 'UI Engine', Icon: Code2 },
  { name: 'NEXT.JS', sub: 'SSR & App Router', Icon: Globe },
  { name: 'TYPESCRIPT', sub: 'Type Safety', Icon: Terminal },
  { name: 'NODE.JS', sub: 'API Runtime', Icon: Server },
  { name: 'ASP.NET CORE', sub: 'Enterprise C#', Icon: Blocks },
  { name: 'POSTGRESQL', sub: 'Relational DB', Icon: Database },
  { name: 'MONGODB', sub: 'Document Store', Icon: Layers },
  { name: 'REDIS', sub: 'Real-Time Cache', Icon: Flame },
  { name: 'AWS & DOCKER', sub: 'Cloud Infra', Icon: Cloud },
  { name: 'AI & RAG', sub: 'LLM Systems', Icon: Sparkles },
  { name: 'PYTHON', sub: 'ML & Modal GPU', Icon: Cpu },
  { name: 'AUTH & SEC', sub: 'OAuth · Clerk', Icon: Lock },
];

interface StickyFeedbackAndLogosProps {
  onOpenNote: (note: EngineeringNote) => void;
}

export function StickyFeedbackAndLogos({
  onOpenNote,
}: StickyFeedbackAndLogosProps) {
  return (
    <div className="relative bg-black">
      {/* PART A: ZAYLA STICKY BACKGROUND "TRUSTED FEEDBACK" + 3-LANE FLOATING GLASSY CARDS */}
      <section
        id="feedback"
        aria-labelledby="feedback-heading"
        className="relative bg-black overflow-x-clip"
      >
        {/* Pinned Sticky Background Title Layer */}
        <div className="sticky top-0 h-screen flex flex-col items-center justify-center px-5 text-center z-0 pointer-events-none">
          <div className="mb-5">
            <SectionKicker label="Testimonials" />
          </div>
          <h2
            id="feedback-heading"
            className="font-display text-[clamp(3.1rem,8.4vw,7.5rem)] leading-[0.86] font-bold uppercase tracking-[-0.05em] text-white/95"
          >
            TRUSTED
            <br />
            FEEDBACK
          </h2>
        </div>

        {/* Floating Staggered Frosted-Glass Cards Coming From Left, Center & Right */}
        <div className="relative z-10 max-w-[1460px] mx-auto px-5 sm:px-8 -mt-[42vh] pb-[26vh] space-y-10 sm:space-y-14">
          {FEEDBACK_CARDS.map((card) => {
            const clickable = Boolean(card.note);

            const laneJustify =
              card.lane === 'left'
                ? 'justify-start'
                : card.lane === 'center'
                  ? 'justify-center'
                  : 'justify-end';

            const initialOffset =
              card.lane === 'left'
                ? { opacity: 0, x: -72, y: 28, scale: 0.94 }
                : card.lane === 'right'
                  ? { opacity: 0, x: 72, y: 28, scale: 0.94 }
                  : { opacity: 0, x: 0, y: 64, scale: 0.93 };

            return (
              <motion.div
                key={card.id}
                initial={initialOffset}
                whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
                className={`flex ${laneJustify}`}
              >
                <div
                  onClick={() => {
                    if (card.note) onOpenNote(card.note);
                  }}
                  onKeyDown={(e) => {
                    if (card.note && (e.key === 'Enter' || e.key === ' ')) {
                      e.preventDefault();
                      onOpenNote(card.note);
                    }
                  }}
                  role={clickable ? 'button' : undefined}
                  tabIndex={clickable ? 0 : undefined}
                  className={`w-full max-w-[460px] rounded-[12px] border border-white/15 p-7 sm:p-8 shadow-[0_24px_65px_rgba(0,0,0,0.72)] transition-colors duration-300 ${
                    clickable
                      ? 'hover:border-[#FD321C] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FD321C]'
                      : 'hover:border-white/25'
                  }`}
                  style={{
                    backgroundColor: 'rgba(45, 45, 45, 0.34)',
                    backdropFilter: 'blur(28px)',
                    WebkitBackdropFilter: 'blur(28px)',
                  }}
                >
                  <p className="text-[15px] sm:text-[16px] leading-[1.62] text-white/90 font-normal">
                    &ldquo;{card.quote}&rdquo;
                  </p>

                  <div className="mt-6 pt-5 border-t border-white/12 flex items-center justify-between gap-4">
                    <div>
                      <div className="font-display text-sm sm:text-[15px] font-semibold uppercase tracking-[-0.02em] text-white">
                        {card.author}
                      </div>
                      <div className="text-[11px] uppercase tracking-[0.05em] text-[#8F8F8F] mt-0.5">
                        {card.role}
                      </div>
                    </div>

                    {clickable && (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.04em] text-[#FF8A00] shrink-0">
                        Read Note
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </span>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* PART B: ANIMATED MONOCHROME GLASS ICONS CURTAIN (ZAYLA Logo - Container) */}
      <section
        id="stack"
        aria-labelledby="stack-heading"
        className="relative z-20 bg-black border-t border-white/15 py-24 sm:py-36 shadow-[0_-60px_130px_rgba(0,0,0,0.98)]"
      >
        <div className="max-w-[1660px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col items-center text-center space-y-4 mb-14 sm:mb-20">
            <SectionKicker label="Tech Arsenal" />
            <AnimatedHeading
              id="stack-heading"
              lines={['TOOLS &', 'TECHNOLOGIES']}
              align="center"
            />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-4">
            {STACK_LOGOS.map(({ name, sub, Icon }, idx) => (
              <motion.div
                key={name}
                initial={{ opacity: 0, y: 34, scale: 0.92 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.16 }}
                transition={{
                  delay: (idx % 4) * 0.055,
                  duration: 0.58,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={{ y: -3 }}
                className="group relative rounded-[10px] border border-white/10 hover:border-white/28 p-6 sm:p-8 flex flex-col items-center justify-center text-center gap-4 min-h-[150px] sm:min-h-[178px] overflow-hidden transition-all duration-300"
                style={{
                  backgroundColor: 'rgba(45, 45, 45, 0.28)',
                  backdropFilter: 'blur(16px)',
                  WebkitBackdropFilter: 'blur(16px)',
                }}
              >
                {/* Razor-thin fiery top hairline revealed on hover */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] bg-zayla-gradient-105 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                />

                {/* Subtle monochrome glass highlight — never washes out icons */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{
                    background:
                      'radial-gradient(65% 65% at 50% 0%, rgba(255,255,255,0.08) 0%, rgba(253,50,28,0.06) 45%, rgba(0,0,0,0) 80%)',
                  }}
                />

                <div className="relative z-10 w-12 h-12 rounded-[10px] border border-white/10 bg-white/[0.03] group-hover:border-white/25 group-hover:bg-white/[0.06] flex items-center justify-center transition-all duration-300">
                  <Icon className="w-6 h-6 text-white/75 group-hover:text-white transition-colors stroke-[1.6]" />
                </div>

                <div className="relative z-10 space-y-1">
                  <div className="font-display text-xs sm:text-sm font-semibold uppercase tracking-[0.02em] text-white/90 group-hover:text-white transition-colors">
                    {name}
                  </div>
                  <div className="text-[11px] uppercase tracking-[0.05em] text-[#8F8F8F] group-hover:text-[#BFBBBB] transition-colors">
                    {sub}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
