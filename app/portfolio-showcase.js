'use client';

import { useContext, useRef, useState } from 'react';
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { Braces, Cloud, Database, LayoutTemplate } from 'lucide-react';
import { StudioMotionContext } from './studio-motion';

const pieces = [
  { title: 'Interface', Icon: LayoutTemplate, burst: [-112, -101], end: [-52, -39] },
  { title: 'API', Icon: Braces, burst: [112, -101], end: [52, -39] },
  { title: 'Data', Icon: Database, burst: [-112, 101], end: [-52, 39] },
  { title: 'Deploy', Icon: Cloud, burst: [112, 101], end: [52, 39] },
];
const phases = ['Assembly', 'Connections', 'Integrated system'];

function ClipHeading({ text, className = '' }) {
  const reduced = useReducedMotion();
  const paused = useContext(StudioMotionContext);
  const enabled = !reduced && !paused;
  return (
    <motion.h2 className={`a-clip-heading ${className}`} aria-label={text} initial={false}
      whileInView={enabled ? 'visible' : undefined} viewport={{ once: true, amount: .55 }}>
      {text.split(' ').map((word, wordIndex) => (
        <span className="a-clip-word" key={wordIndex} aria-hidden="true">
          {[...word].map((letter, index) => (
            <motion.span key={index} variants={{ visible: { y: ['-110%', '0%'], opacity: [.2, 1] } }}
              transition={{ duration: .65, delay: wordIndex * .08 + index * .027, ease: [.16, 1, .3, 1] }}>{letter}</motion.span>
          ))}
        </span>
      ))}
    </motion.h2>
  );
}

function AssemblyPiece({ piece: { Icon, title, end, burst }, progress, active }) {
  const x = useTransform(progress, [0, .48, 1], [end[0], burst[0], end[0] * 1.85]);
  const y = useTransform(progress, [0, .48, 1], [end[1], burst[1], end[1] * 1.32]);
  const width = useTransform(() => Math.hypot(x.get(), y.get()));
  const rotate = useTransform(() => Math.atan2(y.get(), x.get()) * 180 / Math.PI);
  const scaleX = useTransform(progress, [.08, .5], [0, 1]);
  return (
    <>
      {active && <motion.span className="a-assembly-link" style={{ width, rotate, scaleX }} aria-hidden="true" />}
      <motion.div className="a-assembly-piece" style={active ? { x, y } : undefined}>
        <Icon size={19} aria-hidden="true" /><span>{title}</span>
      </motion.div>
    </>
  );
}

export function AssemblyShowcase() {
  const stage = useRef(null);
  const reduced = useReducedMotion();
  const paused = useContext(StudioMotionContext);
  const active = !reduced && !paused;
  const [phase, setPhase] = useState(0);
  const { scrollYProgress } = useScroll({ target: stage, offset: ['start start', 'end end'] });
  const softened = useSpring(scrollYProgress, { stiffness: 145, damping: 31 });
  const coreScale = useTransform(softened, [0, .48, 1], [.82, 1.18, 1]);
  useMotionValueEvent(softened, 'change', value => setPhase(value >= .78 ? 2 : value >= .25 ? 1 : 0));
  return (
    <section className="a-assembly-stage s-shell" ref={stage}>
      <div className="a-assembly-frame">
        <ClipHeading text="How the pieces connect." />
        <div className="a-assembly-board">
          <motion.div className="a-assembly-core" style={active ? { scale: coreScale } : undefined}>f.</motion.div>
          {pieces.map(piece => <AssemblyPiece key={piece.title} piece={piece} progress={softened} active={active} />)}
        </div>
        {active && <p className="a-assembly-phase">{phases[phase]}</p>}
      </div>
    </section>
  );
}
