import { motion, useInView } from 'motion/react';
import { useRef } from 'react';

interface AnimatedHeadingProps {
  lines: string[];
  id?: string;
  className?: string;
  align?: 'left' | 'center';
}

export function AnimatedHeading({
  lines,
  id,
  className = '',
  align = 'left',
}: AnimatedHeadingProps) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  // Observe the static outer <h2> so transformed child spans never miss intersection!
  const isInView = useInView(headingRef, {
    once: true,
    margin: '0px 0px -40px 0px',
    amount: 0.05,
  });

  return (
    <h2
      ref={headingRef}
      id={id}
      className={`font-display text-[48px] sm:text-[78px] lg:text-[116px] leading-[0.86] font-bold uppercase tracking-[-0.05em] text-white ${
        align === 'center' ? 'text-center' : 'text-left'
      } ${className}`}
    >
      {lines.map((line, idx) => (
        <span key={line} className="block overflow-hidden py-[0.04em]">
          <motion.span
            className="block"
            initial={{ y: '105%', opacity: 0 }}
            animate={isInView ? { y: '0%', opacity: 1 } : { y: '105%', opacity: 0 }}
            transition={{
              delay: idx * 0.09,
              duration: 0.72,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </h2>
  );
}
