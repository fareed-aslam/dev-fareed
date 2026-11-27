'use client';

import { useContext, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { Boxes, Braces, Cloud, Database, Layers3, Server, ShieldCheck } from 'lucide-react';
import { skillGroups } from './portfolio-data';
import { StudioMotionContext } from './studio-motion';

const skillIcons = [Braces, Layers3, Server, Database, ShieldCheck, Cloud, Boxes];
const chipVariants = { hidden: { opacity: 0, y: 8 }, visible: { opacity: 1, y: 0 } };

export function SkillsOrbit() {
  const stage = useRef(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: stage, offset: ['start start', 'end end'] });
  const steps = skillGroups.length - 1;
  const softened = useSpring(scrollYProgress, { stiffness: 170, damping: 31 });
  const angle = useTransform(softened, [0, 1], [0, -360 * steps / skillGroups.length]);
  const counter = useTransform(angle, value => -value);
  const arc = useTransform(softened, [0, 1], ['0%', '100%']);
  const selected = skillGroups[active];
  const ActiveIcon = skillIcons[active];
  useEffect(() => softened.on('change', value => setActive(Math.max(0, Math.min(steps, Math.round(value * steps))))), [softened, steps]);
  function choose(index) {
    const bounds = stage.current.getBoundingClientRect();
    window.scrollTo({ top: window.scrollY + bounds.top + (bounds.height - window.innerHeight) * index / steps, behavior: 'instant' });
  }
  return (
    <>
      <div className="a-orbit-stage" ref={stage}>
        <div className="a-orbit-panel">
          <motion.div className="a-orbit-arc" style={{ '--orbit-progress': arc }} aria-hidden="true" />
          <motion.div className="a-orbit-wheel" style={{ rotate: angle }}>
            {skillGroups.map((group, index) => {
              const Icon = skillIcons[index];
              return (
                <div className="a-orbit-node" key={group.label} style={{ '--node-angle': `${index * 360 / skillGroups.length}deg` }}>
                  <motion.div style={{ rotate: counter }}>
                    <button type="button" onClick={() => choose(index)} aria-label={group.label} aria-pressed={active === index}><Icon size={17} aria-hidden="true" /></button>
                  </motion.div>
                </div>
              );
            })}
          </motion.div>
          <div className="a-orbit-content">
            <AnimatePresence initial={false} mode="wait">
              <motion.div key={selected.label} className="a-orbit-entry" initial="hidden" animate="visible"
                variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0, transition: { staggerChildren: .035 } } }}
                exit={{ opacity: 0, y: -8, transition: { duration: .13 } }}>
                <ActiveIcon className="a-orbit-emblem" size={23} aria-hidden="true" />
                <h3>{selected.label}</h3>
                <ul className="a-orbit-chips">
                  {selected.items.map(item => <motion.li key={item} variants={chipVariants}>{item}</motion.li>)}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
      <ul className="a-orbit-fallback">
        {skillGroups.map(group => <li key={group.label}><strong>{group.label}</strong><span>{group.items.join(' · ')}</span></li>)}
      </ul>
    </>
  );
}

const words = ['interfaces.', 'systems.', 'products.'];

export function BuildRolodex() {
  const element = useRef(null);
  const [active, setActive] = useState(0);
  const visible = useInView(element);
  const reduced = useReducedMotion();
  const paused = useContext(StudioMotionContext);
  useEffect(() => {
    if (!visible || reduced || paused) return;
    const timer = setInterval(() => setActive(index => (index + 1) % words.length), 3200);
    return () => clearInterval(timer);
  }, [visible, reduced, paused]);

  return (
    <p ref={element} className="a-rolodex" aria-label="I build interfaces, systems, and products.">
      <span aria-hidden="true">I build </span>
      <span className="a-rolodex-slot" aria-hidden="true">
        <span className="a-rolodex-measure">interfaces.</span>
        <AnimatePresence initial={false}>
          <motion.span key={active} initial={{ rotateX: 90, y: '45%', opacity: 0 }} animate={{ rotateX: 0, y: 0, opacity: 1 }}
            exit={{ rotateX: -90, y: '-45%', opacity: 0 }} transition={{ duration: .52, ease: [.16, 1, .3, 1] }}>
            {words[active]}
          </motion.span>
        </AnimatePresence>
      </span>
    </p>
  );
}
