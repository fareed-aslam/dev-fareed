'use client';

import { useContext, createContext, useEffect, useRef } from 'react';
import { motion, useMotionTemplate, useMotionValue, useSpring } from 'framer-motion';
import { ArrowUpRight, Code2 } from 'lucide-react';
import usePointerCapability from './use-pointer-capability';

export const StudioMotionContext = createContext(false);

export function TiltButton({ children, ...props }) {
  const paused = useContext(StudioMotionContext);
  const pointerEnabled = usePointerCapability();
  const interactive = pointerEnabled && !paused;
  const element = useRef(null);
  const pointerX = useMotionValue(50);
  const pointerY = useMotionValue(50);
  const targetX = useMotionValue(0);
  const targetY = useMotionValue(0);
  useEffect(() => {
    if (!interactive) { targetX.set(0); targetY.set(0); }
  }, [interactive, targetX, targetY]);
  const rotateX = useSpring(targetX, { stiffness: 170, damping: 22 });
  const rotateY = useSpring(targetY, { stiffness: 170, damping: 22 });
  const light = useMotionTemplate`radial-gradient(ellipse at ${pointerX}% ${pointerY}%, var(--m-sheen), transparent 65%)`;
  function reset() { targetX.set(0); targetY.set(0); }
  function move(event) {
    if (!interactive || event.pointerType !== 'mouse') return;
    const bounds = element.current.getBoundingClientRect();
    const horizontal = (event.clientX - bounds.left) / bounds.width;
    const vertical = (event.clientY - bounds.top) / bounds.height;
    pointerX.set(horizontal * 100);
    pointerY.set(vertical * 100);
    targetX.set((0.5 - vertical) * 9);
    targetY.set((horizontal - 0.5) * 11);
  }
  return <motion.button {...props} ref={element} onPointerMove={move} onPointerLeave={reset} onBlur={reset} style={{ rotateX: interactive ? rotateX : 0, rotateY: interactive ? rotateY : 0, transformPerspective: 1000 }} whileTap={interactive ? { scale: 0.985 } : undefined}>{children}<motion.span className="m-project-sheen" style={{ backgroundImage: light }} aria-hidden="true" /></motion.button>;
}

export function MotionRibbon() {
  const items = ['Thoughtful interfaces', 'Reliable systems', 'Ideas into products', 'Built to connect'];
  return <div className="m-ribbon" aria-label="Thoughtful interfaces. Reliable systems. Ideas into products. Built to connect."><div className="m-ribbon-track" aria-hidden="true">{[0, 1].map(copy => <div key={copy}>{items.map((item, index) => <span key={item}>{item}<span className="m-ribbon-symbol">{index % 2 ? <Code2 /> : <ArrowUpRight />}</span></span>)}</div>)}</div></div>;
}

export function NetworkBackdrop() {
  return <div className="m-network" aria-hidden="true"><div className="m-network-ring ring-one" /><div className="m-network-ring ring-two" /><div className="m-network-ring ring-three" /><svg viewBox="0 0 500 300" fill="none" preserveAspectRatio="xMidYMid slice"><path className="m-network-line" d="M-20 225H105L175 155H330L405 80H520" /><path className="m-network-line second" d="M-20 65H130L205 140H365L445 220H520" /><circle className="m-network-node" cx="105" cy="225" r="4" /><circle className="m-network-node node-two" cx="405" cy="80" r="4" /><circle className="m-network-node node-three" cx="365" cy="140" r="4" /></svg></div>;
}
