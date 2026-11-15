'use client';

import { useContext, useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';
import { StudioMotionContext } from './studio-motion';
import { portraitPoints } from './portrait-particle-data';

// Positions are sampled at build time; hover never scans or paints thousands of glyphs.
export default function PortraitParticles({ revealed, surface }) {
  const canvas = useRef(null);
  const progress = useRef(0);
  const cache = useRef(null);
  const reduced = useReducedMotion();
  const paused = useContext(StudioMotionContext);
  useEffect(() => {
    const root = surface.current;
    if (!root) return;
    const observer = new ResizeObserver(() => { cache.current = null; });
    observer.observe(root);
    return () => observer.disconnect();
  }, [surface]);
  useEffect(() => {
    const element = canvas.current;
    const root = surface.current;
    const image = root?.querySelector('.s-ascii-portrait');
    if (!element || !image) return;
    const context = element.getContext('2d');
    if (!context) return;
    const target = revealed ? 1 : 0;
    function clear() {
      context.clearRect(0, 0, element.width, element.height);
      element.dataset.active = 'false';
    }
    if (reduced || paused || document.hidden || progress.current === target) {
      progress.current = target;
      clear();
      return;
    }
    if (!cache.current) {
      const bounds = root.getBoundingClientRect();
      const box = image.getBoundingClientRect();
      const scale = Math.min(box.width / 960, box.height / 1040);
      const left = box.left - bounds.left + (box.width - 960 * scale) / 2 + 70;
      const top = box.top - bounds.top + (box.height - 1040 * scale) / 2 + 70;
      const small = bounds.width < 420 || (navigator.hardwareConcurrency || 8) <= 4;
      const noise = n => { const value = Math.sin(n * 127.1 + 311.7) * 43758.5453; return value - Math.floor(value); };
      const points = portraitPoints.filter((_, index) => !small || index % 2 === 0).map(([column, row, tone], index) => {
        const angle = noise(index) * Math.PI * 2;
        const distance = 35 + noise(index + 1) * 190;
        return {
          x: left + column * 6 * scale, y: top + row * 10 * scale,
          vx: Math.cos(angle) * distance + 65, vy: Math.sin(angle) * distance - 35,
          delay: column / 160 * .14 + noise(index + 2) * .1,
          alpha: tone / 15, size: 1 + noise(index + 3) * 1.5,
        };
      });
      cache.current = { width: Math.ceil(bounds.width + 140), height: Math.ceil(bounds.height + 140), points };
    }
    const { width, height, points } = cache.current;
    if (element.width !== width) element.width = width;
    if (element.height !== height) element.height = height;
    element.dataset.count = String(points.length);
    element.dataset.active = 'true';
    context.fillStyle = '#f0f3e9';
    const start = progress.current;
    const duration = 780 * Math.abs(target - start);
    let began, previous;
    let frame, stride = 1;
    function draw(time) {
      began ??= time;
      if (previous && time - previous > 32) stride = 2;
      previous = time;
      const elapsed = Math.min(1, (time - began) / duration);
      const value = start + (target - start) * elapsed;
      progress.current = value;
      context.clearRect(0, 0, width, height);
      for (let index = 0; index < points.length; index += stride) {
        const p = points[index];
        const t = Math.max(0, Math.min(1, (value - p.delay) / (1 - p.delay)));
        const spread = t * t * (3 - 2 * t);
        context.globalAlpha = p.alpha * (1 - t);
        context.fillRect(p.x + p.vx * spread, p.y + p.vy * spread + 50 * t * t, p.size, p.size);
      }
      context.globalAlpha = 1;
      if (elapsed < 1) frame = requestAnimationFrame(draw);
      else clear();
    }
    function hide() {
      if (document.hidden) { cancelAnimationFrame(frame); progress.current = target; clear(); }
    }
    document.addEventListener('visibilitychange', hide);
    frame = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(frame); document.removeEventListener('visibilitychange', hide); };
  }, [revealed, reduced, paused, surface]);
  return <canvas ref={canvas} className="s-portrait-particles" aria-hidden="true" data-active="false" />;
}
