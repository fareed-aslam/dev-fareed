'use client';

import { motion, useScroll, useTransform, type MotionValue } from 'motion/react';
import { useRef } from 'react';
import { useHydrated } from '../hooks/useHydrated';

interface WordProps {
  word: string;
  range: [number, number];
  progress: MotionValue<number>;
  hydrated: boolean;
}

function RevealWord({ word, range, progress, hydrated }: WordProps) {
  const opacity = useTransform(progress, range, [0.24, 1]);
  return (
    <motion.span
      style={hydrated ? { opacity } : undefined}
      className="inline-block mr-[0.28em]"
    >
      {word}
    </motion.span>
  );
}

interface ScrollRevealTextProps {
  text: string;
  className?: string;
}

export function ScrollRevealText({ text, className = '' }: ScrollRevealTextProps) {
  const hydrated = useHydrated();
  const containerRef = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.88', 'end 0.52'],
  });

  const words = text.split(' ');

  return (
    <p ref={containerRef} className={className}>
      {words.map((word, index) => {
        const start = index / words.length;
        const end = Math.min(1, start + 1 / words.length);
        return (
          <RevealWord
            key={`${word}-${index}`}
            word={word}
            range={[start, end]}
            progress={scrollYProgress}
            hydrated={hydrated}
          />
        );
      })}
    </p>
  );
}
