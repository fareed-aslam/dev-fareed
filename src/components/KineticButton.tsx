import { ArrowUpRight } from 'lucide-react';
import { LetterRollText } from './LetterRollText';

interface KineticButtonProps {
  label: string;
  href?: string;
  target?: string;
  rel?: string;
  onClick?: () => void;
  variant?: 'accent' | 'outline' | 'dark' | 'ghost';
  showArrow?: boolean;
  className?: string;
}

export function KineticButton({
  label,
  href,
  target,
  rel,
  onClick,
  variant = 'accent',
  showArrow = false,
  className = '',
}: KineticButtonProps) {
  const baseStyles =
    'group letter-roll-trigger inline-flex items-center justify-center gap-2 rounded-[6px] text-[13px] sm:text-[14px] font-bold uppercase tracking-[0.02em] transition-all duration-250 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FD321C]';

  const variantStyles = {
    accent:
      'px-7 py-3.5 bg-zayla-gradient-105 text-white hover:brightness-110 shadow-[0_10px_28px_rgba(253,50,28,0.28)]',
    outline:
      'px-6 py-3.5 bg-white/[0.04] text-white border border-white/20 hover:border-[#FD321C] hover:bg-zayla-gradient-105',
    dark:
      'px-7 py-3.5 bg-[#121212] text-white border border-[#121212] hover:bg-black',
    ghost:
      'px-2 py-2 text-white hover:text-[#FD321C]',
  }[variant];

  const content = (
    <>
      <LetterRollText text={label} />
      {showArrow && (
        <ArrowUpRight className="w-4 h-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      )}
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel={rel}
        onClick={onClick}
        className={`${baseStyles} ${variantStyles} ${className}`}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      className={`${baseStyles} ${variantStyles} ${className}`}
    >
      {content}
    </button>
  );
}
