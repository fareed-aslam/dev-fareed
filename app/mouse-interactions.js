'use client';

import { useContext, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { StudioMotionContext } from './studio-motion';
import usePointerCapability from './use-pointer-capability';

export default function MouseInteractions() {
  const paused = useContext(StudioMotionContext);
  const enabled = usePointerCapability();
  const [appearance, setAppearance] = useState({ mode: 'default', light: false });
  const currentAppearance = useRef('default:false');
  const position = useRef({ x: 0, y: 0, known: false });
  const targetX = useMotionValue(-100);
  const targetY = useMotionValue(-100);
  const opacity = useMotionValue(0);
  const scale = useMotionValue(1);
  const horizontal = useSpring(targetX, { stiffness: 480, damping: 36, mass: 0.45 });
  const vertical = useSpring(targetY, { stiffness: 480, damping: 36, mass: 0.45 });

  useEffect(() => {
    if (!enabled || paused) { opacity.set(0); return; }
    position.current.known = false;
    function hide() { opacity.set(0); scale.set(1); position.current.known = false; }
    function inspect(target) {
      if (!(target instanceof Element) || target.closest('input, textarea, select, [contenteditable="true"], dialog, [data-no-cursor]') || document.querySelector('dialog[open]') || !window.getSelection()?.isCollapsed) {
        opacity.set(0);
        return;
      }
      const mode = target.closest('.s-project-preview') ? 'project' : target.closest('a, button, summary') ? 'link' : 'default';
      const light = Boolean(target.closest('.s-footer, .s-explorer, .s-portrait-front, .s-motion-control, .m-ribbon'));
      const key = `${mode}:${light}`;
      if (currentAppearance.current !== key) {
        currentAppearance.current = key;
        setAppearance({ mode, light });
      }
      opacity.set(1);
    }
    function move(event) {
      if (event.pointerType !== 'mouse') { hide(); return; }
      if (!position.current.known) { horizontal.jump(event.clientX); vertical.jump(event.clientY); }
      position.current = { x: event.clientX, y: event.clientY, known: true };
      targetX.set(event.clientX);
      targetY.set(event.clientY);
      inspect(event.target);
    }
    function leave(event) { if (!event.relatedTarget) hide(); }
    function keyboard(event) { if (event.key === 'Tab' || event.key === 'Escape') hide(); }
    function down() { scale.set(0.8); }
    function up() { scale.set(1); }
    function scroll() {
      if (!position.current.known) return;
      inspect(document.elementFromPoint(position.current.x, position.current.y));
    }
    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('pointerout', leave);
    window.addEventListener('blur', hide);
    window.addEventListener('keydown', keyboard);
    window.addEventListener('pointerdown', down);
    window.addEventListener('pointerup', up);
    window.addEventListener('scroll', scroll, { passive: true });
    document.addEventListener('visibilitychange', hide);
    const dialog = document.querySelector('.s-dialog');
    const dialogObserver = new MutationObserver(() => { if (dialog?.open) hide(); });
    if (dialog) dialogObserver.observe(dialog, { attributes: true, attributeFilter: ['open'] });
    return () => {
      dialogObserver.disconnect();
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerout', leave);
      window.removeEventListener('blur', hide);
      window.removeEventListener('keydown', keyboard);
      window.removeEventListener('pointerdown', down);
      window.removeEventListener('pointerup', up);
      window.removeEventListener('scroll', scroll);
      document.removeEventListener('visibilitychange', hide);
      opacity.set(0);
    };
  }, [enabled, paused, targetX, targetY, horizontal, vertical, opacity, scale]);

  if (!enabled || paused) return null;
  return createPortal(<motion.div className="p-follower" data-mode={appearance.mode} data-light={appearance.light} style={{ x: horizontal, y: vertical, opacity }} aria-hidden="true"><motion.div className="p-follower-center" style={{ scale }}><motion.span className="p-follower-ring" animate={{ scale: appearance.mode === 'project' ? 1 : appearance.mode === 'link' ? 0.52 : 0.28 }} transition={{ type: 'spring', stiffness: 330, damping: 28 }} /><span className="p-follower-label">View<ArrowUpRight size={15} /></span></motion.div></motion.div>, document.body);
}
