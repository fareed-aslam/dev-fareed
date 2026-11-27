'use client';

import { useEffect, useRef } from 'react';
import './text-pressure.css';

export default function TextPressure({ text, maxDistance = 64, className = '', restWeight = 200, restWidth = 75 }) {
  const lettersRef = useRef(null);

  useEffect(() => {
    const line = lettersRef.current;
    const letters = Array.from(line.children);
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let cursor = null;
    let frame = null;

    function renderPressure() {
      frame = null;
      const pressures = letters.map((letter) => {
        if (!cursor || reducedMotion.matches || maxDistance <= 0) return 0;
        const bounds = letter.getBoundingClientRect();
        const distance = Math.hypot(
          cursor.x - (bounds.left + bounds.width / 2),
          cursor.y - (bounds.top + bounds.height / 2),
        );
        return Math.max(0, 1 - distance / maxDistance) ** 2;
      });

      letters.forEach((letter, index) => {
        const pressure = pressures[index];
        letter.style.fontVariationSettings = pressure
          ? `"wght" ${Math.round(restWeight + (900 - restWeight) * pressure)}, "wdth" ${(restWidth + (125 - restWidth) * pressure).toFixed(2)}, "ital" ${pressure.toFixed(3)}`
          : '';
      });
    }

    function scheduleFrame() {
      frame ??= window.requestAnimationFrame(renderPressure);
    }

    function move(event) {
      if (event.pointerType !== 'mouse' || reducedMotion.matches) return;
      cursor = { x: event.clientX, y: event.clientY };
      scheduleFrame();
    }

    function reset() {
      cursor = null;
      scheduleFrame();
    }

    line.addEventListener('pointermove', move);
    line.addEventListener('pointerleave', reset);
    window.addEventListener('blur', reset);
    reducedMotion.addEventListener('change', reset);
    return () => {
      line.removeEventListener('pointermove', move);
      line.removeEventListener('pointerleave', reset);
      window.removeEventListener('blur', reset);
      reducedMotion.removeEventListener('change', reset);
      if (frame !== null) window.cancelAnimationFrame(frame);
      letters.forEach((letter) => { letter.style.fontVariationSettings = ''; });
    };
  }, [text, maxDistance, restWeight, restWidth]);

  return (
    <span className={`text-pressure ${className}`.trim()} style={{ '--pressure-weight': restWeight, '--pressure-width': restWidth }}>
      <span className="text-pressure__label">{text}</span>
      <span className="text-pressure__reserve" aria-hidden="true">{text}</span>
      <span className="text-pressure__letters" ref={lettersRef} aria-hidden="true">
        {Array.from(text, (character, index) => <span key={index}>{character}</span>)}
      </span>
    </span>
  );
}
