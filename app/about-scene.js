'use client';

import { useContext, useRef } from 'react';
import { motion, useInView, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import Image from 'next/image';
import { StudioMotionContext } from './studio-motion';

export default function AboutScene() {
  const ref = useRef(null);
  const visible = useInView(ref, { amount: .15 });
  const paused = useContext(StudioMotionContext);
  const reduced = useReducedMotion();
  const x = useMotionValue(0), y = useMotionValue(0);
  const rotateX = useSpring(x, { stiffness: 130, damping: 24 });
  const rotateY = useSpring(y, { stiffness: 130, damping: 24 });
  const still = paused || reduced;
  function reset() { x.set(0); y.set(0); }
  function move(event) {
    if (still || event.pointerType !== 'mouse') return;
    const box = event.currentTarget.getBoundingClientRect();
    x.set((.5 - (event.clientY - box.top) / box.height) * 9);
    y.set(((event.clientX - box.left) / box.width - .5) * 12);
  }
  return <figure ref={ref} className={`a-scene${!visible || still ? ' is-still' : ''}`} onPointerMove={move} onPointerLeave={reset}>
    <motion.div className="a-scene-visual" style={{ rotateX: still ? 0 : rotateX, rotateY: still ? 0 : rotateY, transformPerspective: 900 }}>
      <div className="a-artwork"><Image src="/art/fareed-about-portrait.webp" alt="Portrait artwork of Muhammad Fareed wearing thin silver glasses and a dark jacket" width={640} height={640} sizes="(max-width: 400px) 85vw, 320px" /></div>
    </motion.div>
    <figcaption><strong>Muhammad Fareed</strong><span>Developer / Problem solver</span></figcaption>
  </figure>;
}
