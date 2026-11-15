'use client';

import { useContext, useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';
import { StudioMotionContext } from './studio-motion';
import { portraitTones } from './ascii-portrait-data';

// Sample the actual ASCII glyph positions, so the portrait itself breaks apart.
export default function PortraitParticles({ revealed, surface }) {
  const canvas = useRef(null);
  const progress = useRef(0);
  const reduced = useReducedMotion();
  const paused = useContext(StudioMotionContext);
  useEffect(() => {
    const element = canvas.current;
    const root = surface.current;
    const pre = root?.querySelector('.s-portrait-art pre');
    if (!element || !pre) return;
    const context = element.getContext('2d');
    if (!context) return;
    const target = revealed ? 1 : 0;
    if (reduced || paused || progress.current === target) {
      progress.current = target;
      context.clearRect(0, 0, element.width, element.height);
      element.dataset.active = 'false';
      return;
    }
    const bounds = root.getBoundingClientRect();
    const text = pre.getBoundingClientRect();
    const style = getComputedStyle(pre);
    const fontSize = parseFloat(style.fontSize);
    const lineHeight = parseFloat(style.lineHeight);
    const cellWidth = text.width / 160;
    const pad = 70;
    const width = bounds.width + pad * 2, height = bounds.height + pad * 2;
    const ratio = Math.min(devicePixelRatio || 1, 2);
    element.width = Math.ceil(width * ratio);
    element.height = Math.ceil(height * ratio);
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    const color = getComputedStyle(root).getPropertyValue('--s-on-dark').trim();
    const particles = [];
    const noise = n => { const value = Math.sin(n * 127.1 + 311.7) * 43758.5453; return value - Math.floor(value); };
    portraitTones.forEach((line, row) => {
      let column = 0;
      line.forEach(run => {
        for (const glyph of run.text) {
          const col = column++;
          if (glyph === ' ' || !run.tone || (col + row) % 2) continue;
          const seed = row * 160 + col;
          const angle = noise(seed) * Math.PI * 2;
          const distance = 50 + noise(seed + 1) * 235;
          particles.push({
            glyph, x: text.left - bounds.left + pad + col * cellWidth,
            y: text.top - bounds.top + pad + row * lineHeight,
            vx: Math.cos(angle) * distance + 80,
            vy: Math.sin(angle) * distance - 45,
            delay: col / 160 * .17 + noise(seed + 2) * .12,
            alpha: run.tone / 15, size: .7 + noise(seed + 3) * 1.5,
          });
        }
      });
    });
    const start = progress.current;
    const duration = 1150 * Math.abs(target - start);
    let began;
    let frame;
    element.dataset.active = 'true';
    context.fillStyle = color;
    context.font = `700 ${fontSize}px "Courier New", monospace`;
    context.textBaseline = 'top';
    function draw(time) {
      began ??= time;
      const elapsed = Math.min(1, (time - began) / duration);
      const value = start + (target - start) * elapsed;
      progress.current = value;
      context.clearRect(0, 0, width, height);
      for (const p of particles) {
        const t = Math.max(0, Math.min(1, (value - p.delay) / (1 - p.delay)));
        const spread = t * t * (3 - 2 * t);
        context.globalAlpha = p.alpha * Math.pow(1 - t, .85);
        const x = p.x + p.vx * spread;
        const y = p.y + p.vy * spread + 65 * t * t;
        if (t < .12) context.fillText(p.glyph, x, y);
        else context.fillRect(x, y, p.size * (1 - t * .5), p.size * (1 - t * .5));
      }
      context.globalAlpha = 1;
      if (elapsed < 1) frame = requestAnimationFrame(draw);
      else { context.clearRect(0, 0, width, height); element.dataset.active = 'false'; }
    }
    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, [revealed, reduced, paused, surface]);
  return <canvas ref={canvas} className="s-portrait-particles" aria-hidden="true" data-active="false" />;
}
