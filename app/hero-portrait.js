'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, RotateCcw } from 'lucide-react';
import { portraitTones } from './ascii-portrait-data';
import PortraitParticles from './portrait-particles';

export default function HeroPortrait({ children }) {
  const [revealed, setRevealed] = useState(false);
  const toggle = useRef(null);
  const surface = useRef(null);
  const leaveTimer = useRef(null);
  useEffect(() => () => clearTimeout(leaveTimer.current), []);
  return <div className={`s-portrait-card${revealed ? ' is-revealed' : ''}`}
    onPointerEnter={event => { clearTimeout(leaveTimer.current); if (event.pointerType === 'mouse') setRevealed(true); }}
    onPointerLeave={event => {
      if (event.pointerType !== 'mouse') return;
      const card = event.currentTarget;
      clearTimeout(leaveTimer.current);
      // Let transformed faces settle before checking whether the pointer really left.
      leaveTimer.current = setTimeout(() => {
        if (!card.matches(':hover') && !card.querySelector('.s-portrait-back')?.contains(document.activeElement)) setRevealed(false);
      }, 180);
    }}
    onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget) && !event.currentTarget.matches(':hover')) setRevealed(false); }}
    onKeyDown={event => { if (event.key === 'Escape') { setRevealed(false); toggle.current?.focus(); } }}>
    <div className="s-portrait-turn" ref={surface}>
      <div className="s-portrait-front" aria-hidden={revealed} inert={revealed}>
        <div className="s-portrait-heading"><span>The person behind the pixels</span><span>01 / Portrait</span></div>
        <div className="s-portrait-art" role="img" aria-label="ASCII portrait of Muhammad Fareed, wearing glasses and a dark jacket"><pre aria-hidden="true">{portraitTones.map((line, y) => <span className="s-ascii-line" style={{ '--ascii-delay': (y % 12) * 7 }} key={y}>{line.map((run, x) => <span key={x} style={{ opacity: run.tone / 15 }}>{run.text}</span>)}{'\n'}</span>)}</pre></div>
        <div className="s-portrait-caption"><span>Muhammad Fareed<strong>Human. Developer. Detail person.</strong></span><span className="s-portrait-format">Rendered in characters.</span></div>
      </div>
      <div id="hero-stack-face" className="s-portrait-back" aria-hidden={!revealed} inert={!revealed}>{children}</div>
      <PortraitParticles revealed={revealed} surface={surface} />
    </div>
    <button ref={toggle} className="s-portrait-toggle" aria-expanded={revealed} aria-controls="hero-stack-face" onClick={() => setRevealed(value => !value)}>
      <span>{revealed ? 'Back to the portrait' : <><span className="s-portrait-hover-hint">Hover or click</span><span className="s-portrait-tap-hint">Tap</span> to see what I build</>}</span>
      {revealed ? <RotateCcw size={15} /> : <ArrowUpRight size={16} />}
    </button>
  </div>;
}
