import { Layers } from 'lucide-react';
import { useState } from 'react';

interface EditorialImageProps {
  src?: string;
  alt: string;
  title: string;
  className?: string;
  aspectClass?: string;
}

export function EditorialImage({
  src,
  alt,
  title,
  className = '',
  aspectClass = 'aspect-[4/3]',
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        className={`relative w-full ${aspectClass} bg-[#121212] flex flex-col items-center justify-center p-6 text-center select-none ${className}`}
      >
        <Layers className="w-7 h-7 text-white/30 mb-3 stroke-[1.5]" />
        <span className="font-display text-sm font-medium text-white/60">
          {title}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={`w-full h-full object-cover ${className}`}
    />
  );
}

export function ProjectSchematic({
  variant,
}: {
  variant: 'resumigo' | 'alfatah' | 'grocria';
}) {
  if (variant === 'resumigo') {
    return (
      <div className="w-full h-full bg-[#121212] flex items-center justify-center p-6 sm:p-10 relative overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute -bottom-16 -right-16 w-56 h-56 rounded-full bg-[#FD321C]/15 blur-3xl"
        />
        <svg
          viewBox="0 0 360 220"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="relative w-full h-full max-w-[360px]"
          aria-hidden="true"
        >
          <rect
            x="14"
            y="14"
            width="332"
            height="192"
            rx="10"
            fill="#1A1A1D"
            stroke="rgba(255,255,255,0.12)"
            strokeWidth="1.2"
          />
          <rect x="30" y="34" width="112" height="10" rx="3" fill="#FFFFFF" fillOpacity="0.88" />
          <rect
            x="30"
            y="56"
            width="124"
            height="24"
            rx="4"
            fill="#121212"
            stroke="rgba(255,255,255,0.12)"
          />
          <rect
            x="30"
            y="90"
            width="124"
            height="24"
            rx="4"
            fill="#121212"
            stroke="rgba(255,255,255,0.12)"
          />
          <rect
            x="30"
            y="124"
            width="124"
            height="40"
            rx="4"
            fill="#121212"
            stroke="rgba(255,255,255,0.12)"
          />
          <rect x="30" y="176" width="72" height="14" rx="7" fill="#FD321C" />
          <rect
            x="176"
            y="26"
            width="154"
            height="168"
            rx="6"
            fill="#0C0C0E"
            stroke="rgba(255,255,255,0.14)"
            strokeWidth="1.2"
          />
          <rect x="192" y="42" width="74" height="8" rx="2" fill="#FFFFFF" />
          <rect x="192" y="56" width="112" height="4" rx="2" fill="#8F8F8F" />
          <line x1="192" y1="72" x2="314" y2="72" stroke="rgba(255,255,255,0.1)" />
          <rect x="192" y="84" width="44" height="5" rx="2" fill="#FF8A00" />
          <rect x="192" y="96" width="120" height="4" rx="2" fill="rgba(255,255,255,0.22)" />
          <rect x="192" y="106" width="104" height="4" rx="2" fill="rgba(255,255,255,0.18)" />
          <rect x="192" y="124" width="52" height="5" rx="2" fill="rgba(255,255,255,0.65)" />
          <rect x="192" y="136" width="118" height="4" rx="2" fill="rgba(255,255,255,0.22)" />
          <rect x="192" y="146" width="92" height="4" rx="2" fill="rgba(255,255,255,0.18)" />
          <rect x="192" y="164" width="110" height="4" rx="2" fill="rgba(255,255,255,0.12)" />
        </svg>
      </div>
    );
  }

  if (variant === 'alfatah') {
    return (
      <div className="w-full h-full bg-[#121212] flex items-center justify-center p-6 sm:p-10 relative overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute -top-16 -left-16 w-56 h-56 rounded-full bg-[#FF8A00]/12 blur-3xl"
        />
        <svg
          viewBox="0 0 360 220"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="relative w-full h-full max-w-[360px]"
          aria-hidden="true"
        >
          <rect
            x="14"
            y="14"
            width="332"
            height="192"
            rx="10"
            fill="#1A1A1D"
            stroke="rgba(255,255,255,0.12)"
            strokeWidth="1.2"
          />
          <line x1="14" y1="44" x2="346" y2="44" stroke="rgba(255,255,255,0.1)" />
          <rect x="30" y="26" width="64" height="6" rx="3" fill="#FFFFFF" />
          <rect x="274" y="22" width="56" height="14" rx="7" fill="#FD321C" />
          <rect x="30" y="62" width="148" height="12" rx="3" fill="#FFFFFF" fillOpacity="0.88" />
          <rect x="30" y="82" width="126" height="6" rx="3" fill="rgba(255,255,255,0.22)" />
          <rect x="30" y="94" width="102" height="6" rx="3" fill="rgba(255,255,255,0.16)" />
          <rect x="30" y="118" width="92" height="68" rx="6" fill="#121212" stroke="rgba(255,255,255,0.1)" />
          <rect x="134" y="118" width="92" height="68" rx="6" fill="#121212" stroke="rgba(255,255,255,0.1)" />
          <rect x="238" y="118" width="92" height="68" rx="6" fill="#121212" stroke="rgba(255,255,255,0.1)" />
          <rect x="268" y="64" width="32" height="32" rx="16" fill="#FD321C" fillOpacity="0.18" />
          <path d="M284 73V87M277 80H291" stroke="#FF8A00" strokeWidth="2" strokeLinecap="round" />
          <rect x="42" y="134" width="54" height="5" rx="2" fill="rgba(255,255,255,0.75)" />
          <rect x="42" y="146" width="66" height="4" rx="2" fill="rgba(255,255,255,0.2)" />
          <rect x="146" y="134" width="58" height="5" rx="2" fill="rgba(255,255,255,0.75)" />
          <rect x="146" y="146" width="64" height="4" rx="2" fill="rgba(255,255,255,0.2)" />
          <rect x="250" y="134" width="52" height="5" rx="2" fill="rgba(255,255,255,0.75)" />
          <rect x="250" y="146" width="60" height="4" rx="2" fill="rgba(255,255,255,0.2)" />
        </svg>
      </div>
    );
  }

  return (
    <div className="w-full h-full bg-[#121212] flex items-center justify-center p-6 sm:p-10 relative overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute -bottom-16 -left-16 w-56 h-56 rounded-full bg-[#FD321C]/15 blur-3xl"
      />
      <svg
        viewBox="0 0 360 220"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative w-full h-full max-w-[360px]"
        aria-hidden="true"
      >
        <rect
          x="14"
          y="14"
          width="332"
          height="192"
          rx="10"
          fill="#1A1A1D"
          stroke="rgba(255,255,255,0.12)"
          strokeWidth="1.2"
        />
        <rect
          x="30"
          y="30"
          width="190"
          height="20"
          rx="5"
          fill="#121212"
          stroke="rgba(255,255,255,0.1)"
        />
        <rect x="30" y="64" width="90" height="58" rx="6" fill="#121212" stroke="rgba(255,255,255,0.1)" />
        <rect x="130" y="64" width="90" height="58" rx="6" fill="#121212" stroke="rgba(255,255,255,0.1)" />
        <rect x="30" y="132" width="90" height="58" rx="6" fill="#121212" stroke="rgba(255,255,255,0.1)" />
        <rect x="130" y="132" width="90" height="58" rx="6" fill="#121212" stroke="rgba(255,255,255,0.1)" />
        <rect x="236" y="30" width="94" height="160" rx="6" fill="#121212" stroke="rgba(255,255,255,0.12)" />
        <rect x="248" y="46" width="54" height="6" rx="2" fill="#FFFFFF" fillOpacity="0.85" />
        <rect x="248" y="64" width="70" height="18" rx="3" fill="rgba(255,255,255,0.08)" />
        <rect x="248" y="88" width="70" height="18" rx="3" fill="rgba(255,255,255,0.08)" />
        <line x1="248" y1="146" x2="318" y2="146" stroke="rgba(255,255,255,0.1)" />
        <rect x="248" y="158" width="70" height="18" rx="9" fill="#FD321C" />
      </svg>
    </div>
  );
}
