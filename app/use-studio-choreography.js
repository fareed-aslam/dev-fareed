'use client';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);

export default function useStudioChoreography(scope, paused) {
  useGSAP(() => {
    if (paused) return;
    const media = gsap.matchMedia();
    media.add({ motion: '(prefers-reduced-motion: no-preference)', desktop: '(min-width: 900px) and (hover: hover)' }, context => {
      if (!context.conditions.motion) return;
      const root = scope.current;
      if (!root) return;
      const title = root.querySelector('.s-hero-copy h1');
      const split = SplitText.create(title, { type: 'words,chars', mask: 'words', wordsClass: 's-title-word', charsClass: 's-title-char', aria: 'auto' });
      const entrance = gsap.timeline({ defaults: { ease: 'power4.out' } });
      entrance.from(split.chars, { yPercent: 115, rotate: 9, opacity: 0, duration: 1.05, stagger: 0.018, transformOrigin: '0% 100%' }, 0.12)
        .from(root.querySelector('.s-intro'), { y: 20, opacity: 0, duration: 0.65 }, 0)
        .from(root.querySelectorAll('.s-hero-description, .s-hero-actions, .s-signoff'), { y: 30, opacity: 0, duration: 0.85, stagger: 0.12 }, 0.5)
        .from(root.querySelector('.s-portrait-card'), { y: 45, clipPath: 'inset(8% 0 88% 0)', opacity: 0, duration: 1.15, clearProps: 'clipPath,opacity,transform' }, 0.2)
        .from(root.querySelector('.s-ascii-portrait'), { clipPath: 'inset(0 0 100% 0)', opacity: .2, duration: 1.15, ease: 'power2.out', clearProps: 'clipPath,opacity' }, 0.45)
        .from(root.querySelectorAll('.s-plane'), { y: 50, opacity: 0, duration: 1.1, stagger: 0.13, clearProps: 'opacity' }, 0.6);

      root.querySelectorAll('.s-section-head h2, .s-about-copy h2, .s-notebook h2').forEach(heading => {
        const words = SplitText.create(heading, { type: 'words', mask: 'words', wordsClass: 's-heading-word', aria: 'auto' });
        gsap.from(words.words, { yPercent: 115, rotate: 4, opacity: 0.1, stagger: 0.07, duration: 0.9, ease: 'power4.out', scrollTrigger: { trigger: heading, start: 'top 88%', once: true } });
      });

      root.querySelectorAll('.s-capability, .s-experience-list > div, .s-process-step, .s-note, .s-education').forEach((element, index) => {
        gsap.from(element, { y: 44, opacity: 0, duration: 0.8, delay: index % 3 * 0.06, ease: 'power3.out', scrollTrigger: { trigger: element, start: 'top 94%', once: true } });
      });

      const process = root.querySelector('.s-process-grid');
      gsap.fromTo(process, { '--process-progress': 0 }, { '--process-progress': 1, ease: 'none', scrollTrigger: { trigger: process, start: 'top 85%', end: 'bottom 45%', scrub: 0.6 } });
      const footer = root.querySelector('.s-footer-invitation');
      gsap.from(footer, { y: 75, opacity: 0.15, duration: 1.2, ease: 'power4.out', scrollTrigger: { trigger: footer, start: 'top 95%', once: true } });
      gsap.from(root.querySelector('.a-scene'), { y: 40, opacity: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: '.s-about', start: 'top 80%', once: true } });

      const header = root.querySelector('.s-header');
      const headerTrigger = ScrollTrigger.create({ start: 60, onUpdate: self => header.toggleAttribute('data-scrolled', self.scroll() > 60) });
      const listeners = [];
      if (context.conditions.desktop) {
        const explorer = root.querySelector('.s-explorer');
        const scene = root.querySelector('.s-stack-scene');
        const sceneX = gsap.quickTo(scene, '--mouse-x', { duration: 0.7, ease: 'power3.out' });
        const sceneY = gsap.quickTo(scene, '--mouse-y', { duration: 0.7, ease: 'power3.out' });
        const moveScene = event => {
          if (event.pointerType !== 'mouse') return;
          const bounds = explorer.getBoundingClientRect();
          sceneX(((event.clientX - bounds.left) / bounds.width - 0.5) * 28);
          sceneY(((event.clientY - bounds.top) / bounds.height - 0.5) * 20);
        };
        const resetScene = () => { sceneX(0); sceneY(0); };
        explorer.addEventListener('pointermove', moveScene);
        explorer.addEventListener('pointerleave', resetScene);
        listeners.push(() => { explorer.removeEventListener('pointermove', moveScene); explorer.removeEventListener('pointerleave', resetScene); });
        const spotlight = document.createElement('span');
        spotlight.className = 'p-scene-light';
        spotlight.setAttribute('aria-hidden', 'true');
        scene.prepend(spotlight);
        listeners.push(() => spotlight.remove());
        gsap.to(root.querySelector('.s-hero-visual'), { y: -45, rotate: 2, ease: 'none', scrollTrigger: { trigger: root.querySelector('.s-hero'), start: 'top top', end: 'bottom top', scrub: 0.8 } });
        root.querySelectorAll('.s-hero-actions .s-button, .s-nav-cta, .s-back-top, .s-copy').forEach(element => {
          const moveX = gsap.quickTo(element, 'x', { duration: 0.45, ease: 'power3.out' });
          const moveY = gsap.quickTo(element, 'y', { duration: 0.45, ease: 'power3.out' });
          const move = event => {
            const bounds = element.getBoundingClientRect();
            const offsetX = Number(gsap.getProperty(element, 'x')) || 0;
            const offsetY = Number(gsap.getProperty(element, 'y')) || 0;
            moveX((event.clientX - bounds.left + offsetX - bounds.width / 2) * 0.24);
            moveY((event.clientY - bounds.top + offsetY - bounds.height / 2) * 0.3);
          };
          const reset = () => { moveX(0); moveY(0); };
          element.addEventListener('pointermove', move);
          element.addEventListener('pointerleave', reset);
          listeners.push(() => { element.removeEventListener('pointermove', move); element.removeEventListener('pointerleave', reset); });
        });
      }
      const refresh = () => ScrollTrigger.refresh();
      document.fonts.ready.then(() => { if (root.isConnected) refresh(); });
      return () => {
        listeners.forEach(remove => remove());
        headerTrigger.kill();
        header.removeAttribute('data-scrolled');
      };
    });
    return () => media.revert();
  }, { scope, dependencies: [paused], revertOnUpdate: true });
}
