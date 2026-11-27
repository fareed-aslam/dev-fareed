'use client';

import { useContext, useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';
import { StudioMotionContext } from './studio-motion';
import { portraitRows } from './ascii-portrait-data';

const columns = 160;
const pad = 70;
let portraitParticles;

function getPortraitParticles() {
  if (portraitParticles) return portraitParticles;
  const particles = [];
  const noise = n => { const value = Math.sin(n * 127.1 + 311.7) * 43758.5453; return value - Math.floor(value); };
  portraitRows.forEach((line, row) => {
    let column = 0;
    for (const run of line) {
      const tone = Number.parseInt(run[0], 16);
      for (const glyph of run.slice(1)) {
        const col = column++;
        if (glyph === ' ' || tone === 0 || (col + row) % 2) continue;
        const seed = row * columns + col;
        const angle = noise(seed) * Math.PI * 2;
        const distance = 50 + noise(seed + 1) * 235;
        const delay = col / columns * .17 + noise(seed + 2) * .12;
        particles.push({
          glyph, col, row, delay, activeRange: 1 / (1 - delay),
          vx: Math.cos(angle) * distance + 80,
          vy: Math.sin(angle) * distance - 45,
          alpha: tone / 15, size: .7 + noise(seed + 3) * 1.5,
        });
      }
    }
  });
  portraitParticles = particles;
  return particles;
}

function createGlyphAtlas(particles, fontSize, ratio, color) {
  const glyphs = [...new Set(particles.map(particle => particle.glyph))];
  const sheet = document.createElement('canvas');
  const slot = Math.ceil(fontSize * 2 * ratio) + 4;
  const margin = 2;
  sheet.width = slot * glyphs.length;
  sheet.height = slot;
  const context = sheet.getContext('2d');
  if (!context) return null;
  context.scale(ratio, ratio);
  context.font = `700 ${fontSize}px "Courier New", monospace`;
  context.textBaseline = 'top';
  context.fillStyle = color;
  const offsets = new Map();
  glyphs.forEach((glyph, index) => {
    const offset = index * slot;
    offsets.set(glyph, offset);
    context.fillText(glyph, (offset + margin) / ratio, margin / ratio);
  });
  return { sheet, slot, margin: margin / ratio, size: slot / ratio, offsets };
}

// Sample the actual ASCII glyph positions, so the portrait itself breaks apart.
export default function PortraitParticles({ revealed, surface }) {
  const canvas = useRef(null);
  const progress = useRef(0);
  const glyphCache = useRef(null);
  const reduced = useReducedMotion();
  const paused = useContext(StudioMotionContext);
  useEffect(() => {
    const element = canvas.current;
    const root = surface.current;
    const target = revealed ? 1 : 0;
    if (!element || (progress.current === target && element.dataset.active !== 'true')) {
      progress.current = target;
      return;
    }
    const pre = root?.querySelector('.s-portrait-art pre');
    if (!pre) return;
    const context = element.getContext('2d');
    if (!context) return;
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
    const cellWidth = text.width / columns;
    const width = bounds.width + pad * 2, height = bounds.height + pad * 2;
    const ratio = Math.min(devicePixelRatio || 1, 2);
    const pixelWidth = Math.ceil(width * ratio);
    const pixelHeight = Math.ceil(height * ratio);
    if (element.width !== pixelWidth) element.width = pixelWidth;
    if (element.height !== pixelHeight) element.height = pixelHeight;
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    const color = getComputedStyle(root).getPropertyValue('--s-on-dark').trim();
    const particles = getPortraitParticles();
    const glyphKey = `${fontSize}/${ratio}/${color}`;
    if (glyphCache.current?.key !== glyphKey) {
      glyphCache.current = { key: glyphKey, atlas: createGlyphAtlas(particles, fontSize, ratio, color) };
    }
    const { atlas } = glyphCache.current;
    const originX = text.left - bounds.left + pad;
    const originY = text.top - bounds.top + pad;
    const start = progress.current;
    const duration = 1150 * Math.abs(target - start);
    let began;
    let frame;
    element.dataset.active = 'true';
    context.fillStyle = color;
    if (!atlas) {
      context.font = `700 ${fontSize}px "Courier New", monospace`;
      context.textBaseline = 'top';
    }
    function draw(time) {
      began ??= time;
      const elapsed = Math.min(1, (time - began) / duration);
      const value = start + (target - start) * elapsed;
      progress.current = value;
      context.clearRect(0, 0, width, height);
      for (const p of particles) {
        const t = Math.max(0, Math.min(1, (value - p.delay) * p.activeRange));
        const spread = t * t * (3 - 2 * t);
        context.globalAlpha = t === 0 ? p.alpha : p.alpha * Math.pow(1 - t, .85);
        const x = originX + p.col * cellWidth + p.vx * spread;
        const y = originY + p.row * lineHeight + p.vy * spread + 65 * t * t;
        if (t >= .12) {
          const size = p.size * (1 - t * .5);
          context.fillRect(x, y, size, size);
        } else if (atlas) {
          const { sheet, slot, margin, size, offsets } = atlas;
          context.drawImage(sheet, offsets.get(p.glyph), 0, slot, slot, x - margin, y - margin, size, size);
        } else {
          context.fillText(p.glyph, x, y);
        }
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
