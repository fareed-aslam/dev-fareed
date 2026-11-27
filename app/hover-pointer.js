'use client';

import { useContext, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { motion, useSpring } from 'framer-motion';
import { StudioMotionContext } from './studio-motion';
import usePointerCapability from './use-pointer-capability';

const idleSize = 14;
const spring = { stiffness: 420, damping: 31, mass: 0.55 };
const controls = 'a[href], button:not(:disabled), summary';

export default function HoverPointer() {
  const paused = useContext(StudioMotionContext);
  const enabled = usePointerCapability();
  const markerRef = useRef(null);
  const x = useSpring(-100, spring);
  const y = useSpring(-100, spring);
  const width = useSpring(idleSize, spring);
  const height = useSpring(idleSize, spring);

  useEffect(() => {
    const marker = markerRef.current;
    if (!marker) return;
    let point;
    let frame = null;
    let observedBrand = null;
    const brandResize = new ResizeObserver(schedule);

    function trackBrand(target) {
      const brand = target?.classList.contains('s-brand') ? target : null;
      if (brand === observedBrand) return;
      if (observedBrand) brandResize.unobserve(observedBrand);
      if (brand) brandResize.observe(brand);
      observedBrand = brand;
    }

    function hide() {
      point = undefined;
      trackBrand(null);
      delete marker.dataset.visible;
    }

    function render() {
      frame = null;
      if (!point) return;
      const hit = document.elementFromPoint(point.x, point.y);
      if (!hit || hit.closest('dialog, input, textarea, select, [contenteditable="true"]') || document.querySelector('dialog[open]')) {
        trackBrand(null);
        delete marker.dataset.visible;
        return;
      }

      const control = hit.closest(controls);
      const target = control?.querySelector('.s-project-open') ?? control;
      trackBrand(target);
      const rect = target?.getBoundingClientRect();
      const padding = 4;
      marker.toggleAttribute('data-expanded', Boolean(rect));
      marker.toggleAttribute('data-light', Boolean(hit.closest('.s-footer, .s-explorer, .s-portrait-front, .s-motion-control, .m-ribbon')));

      const update = marker.hasAttribute('data-visible') ? 'set' : 'jump';
      x[update](rect ? rect.left - padding : point.x - idleSize / 2);
      y[update](rect ? rect.top - padding : point.y - idleSize / 2);
      width[update](rect ? rect.width + padding * 2 : idleSize);
      height[update](rect ? rect.height + padding * 2 : idleSize);
      marker.dataset.visible = '';
    }

    function schedule() {
      if (point && frame === null) frame = requestAnimationFrame(render);
    }

    function move(event) {
      if (event.pointerType !== 'mouse') { hide(); return; }
      point = { x: event.clientX, y: event.clientY };
      schedule();
    }

    function leave(event) {
      if (!event.relatedTarget) hide();
    }

    function keyboard(event) {
      if (event.key === 'Tab' || event.key === 'Escape') hide();
    }

    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('pointerout', leave);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    window.addEventListener('blur', hide);
    window.addEventListener('keydown', keyboard);
    return () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerout', leave);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      window.removeEventListener('blur', hide);
      window.removeEventListener('keydown', keyboard);
      if (frame !== null) cancelAnimationFrame(frame);
      hide();
      brandResize.disconnect();
    };
  }, [enabled, paused, x, y, width, height]);

  if (!enabled || paused) return null;
  return createPortal(
    <motion.div ref={markerRef} className="p-hover-pointer" style={{ x, y, width, height }} aria-hidden="true" />,
    document.body,
  );
}
