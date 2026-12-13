interface LetterRollTextProps {
  text: string;
  className?: string;
  staggerMs?: number;
}

export function LetterRollText({
  text,
  className = '',
  staggerMs = 18,
}: LetterRollTextProps) {
  return (
    <span className={`letter-roll-wrap ${className}`} aria-label={text}>
      {Array.from(text).map((char, index) => (
        <span
          key={`${char}-${index}`}
          aria-hidden="true"
          className="letter-roll-char"
          style={{
            transitionDelay: `${index * staggerMs}ms`,
          }}
        >
          {char === ' ' ? '\u00A0' : char}
        </span>
      ))}
    </span>
  );
}
