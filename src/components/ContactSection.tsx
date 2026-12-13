'use client';

import { ArrowUpRight, Check, Copy, Send } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import { type FormEvent, useRef, useState } from 'react';
import { PROFILE } from '../data/portfolioData';
import { AnimatedHeading } from './AnimatedHeading';
import { KineticButton } from './KineticButton';
import { SectionKicker } from './SectionKicker';
import { useHydrated } from '../hooks/useHydrated';

const ZAYLA_WAVE_GRADIENT_SRC = '/images/aurora-wave.jpg';

const PROJECT_SCOPES = [
  'Full-Stack Web App',
  'AI Product / RAG',
  'UI Revamp & Motion',
  'Full-Time / Contract',
];

export function ContactSection() {
  const hydrated = useHydrated();
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  // Gentle scroll-linked zoom & parallax on the colorful aurora background
  const cardScale = useTransform(scrollYProgress, [0, 0.45, 1], [0.96, 1, 0.99]);
  const waveY = useTransform(scrollYProgress, [0, 1], ['-5%', '5%']);

  const [copied, setCopied] = useState(false);
  const [composerOpen, setComposerOpen] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [scope, setScope] = useState(PROJECT_SCOPES[0]);
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please enter your name, email address, and a brief note.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    `${scope} — Inquiry from ${name || 'Portfolio Visitor'}`
  )}&body=${encodeURIComponent(
    `Hi Fareed,\n\nName: ${name}\nEmail: ${email}\nFocus: ${scope}\n\n${message}`
  )}`;

  const whatsappHref = `${PROFILE.whatsappUrl}?text=${encodeURIComponent(
    `Hi Fareed, I'm ${name} (${email}). Reaching out regarding: ${scope}. ${message}`
  )}`;

  return (
    <section
      id="contact"
      ref={sectionRef}
      aria-labelledby="contact-heading"
      className="relative py-24 sm:py-36 px-4 sm:px-8 bg-black overflow-hidden"
    >
      {/* Full-bleed dreamy cobalt-violet-vermilion-gold aurora wave behind frosted glass */}
      <motion.div
        aria-hidden="true"
        style={hydrated ? { y: waveY } : undefined}
        className="pointer-events-none absolute -inset-y-12 inset-x-0 z-0 overflow-hidden will-change-transform"
      >
        <img
          src={ZAYLA_WAVE_GRADIENT_SRC}
          alt=""
          className="w-full h-full object-cover object-center animate-wave-breathe brightness-[1.08] saturate-[1.15] select-none"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, #000000 0%, rgba(0,0,0,0.06) 24%, rgba(0,0,0,0.06) 76%, #000000 100%)',
          }}
        />
      </motion.div>

      <motion.div
        style={hydrated ? { scale: cardScale } : undefined}
        className="relative z-10 max-w-[1660px] mx-auto rounded-[14px] border border-white/15 overflow-hidden px-6 sm:px-12 py-24 sm:py-36 shadow-[0_30px_100px_rgba(0,0,0,0.72)] will-change-transform"
      >
        {/* Heavy saturated frosted glass refracting the colorful aurora glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundColor: 'rgba(28, 28, 32, 0.34)',
            backdropFilter: 'blur(42px) saturate(145%)',
            WebkitBackdropFilter: 'blur(42px) saturate(145%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/30 to-transparent"
        />

        <div className="relative z-10 max-w-3xl mx-auto flex flex-col items-center text-center space-y-6">
          <SectionKicker label="Book a call" />

          <AnimatedHeading
            id="contact-heading"
            lines={['READY TO', 'TRANSFORM', 'YOUR VISION?']}
            align="center"
            className="!text-[32px] sm:!text-[46px] lg:!text-[56px] !font-semibold !leading-[0.96] !tracking-[-0.04em]"
          />

          <p className="text-sm sm:text-base leading-relaxed text-[#BFBBBB] max-w-md">
            Let&apos;s discuss how we can bring your ideas to life. Start a project brief or reach out directly and I&apos;ll guide you through the next steps.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
            <KineticButton
              label={composerOpen ? 'CLOSE FORM' : 'BOOK A CALL'}
              onClick={() => setComposerOpen((prev) => !prev)}
              variant="accent"
            />
            <KineticButton
              label="WHATSAPP"
              href={PROFILE.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="outline"
            />
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-[6px] bg-black/45 backdrop-blur-md border border-white/20 text-xs sm:text-sm font-semibold text-white hover:border-[#FD321C] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-[#FF8A00]" />
                  COPIED
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  {PROFILE.email}
                </>
              )}
            </button>
          </div>
        </div>

        {composerOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 mt-12 max-w-2xl mx-auto rounded-[10px] bg-black/82 backdrop-blur-2xl border border-white/15 p-6 sm:p-8 shadow-2xl"
          >
            {submitted ? (
              <div className="space-y-6 text-left">
                <div className="space-y-2">
                  <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.08em] text-[#FF8A00]">
                    <Check className="w-4 h-4" />
                    Brief Prepared
                  </div>
                  <h3 className="font-display text-2xl font-semibold uppercase text-white">
                    Thank you, {name}. Choose how to send it.
                  </h3>
                  <p className="text-sm text-[#BFBBBB]">
                    Your inquiry regarding <span className="text-white font-medium">{scope}</span> is ready to deliver directly via email or WhatsApp.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={mailtoHref}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-[6px] text-xs sm:text-sm font-bold uppercase text-white bg-zayla-gradient-105 hover:brightness-110 transition-all whitespace-nowrap shrink-0"
                  >
                    Open Email App
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-[6px] text-xs sm:text-sm font-bold uppercase border border-white/20 text-white hover:border-[#FD321C] transition-colors whitespace-nowrap shrink-0"
                  >
                    Send via WhatsApp
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName('');
                      setEmail('');
                      setMessage('');
                    }}
                    className="px-4 py-2.5 text-xs font-semibold uppercase text-[#8F8F8F] hover:text-white transition-colors cursor-pointer"
                  >
                    Write another
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5 text-left" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="z-name" className="block text-xs font-semibold uppercase text-[#BFBBBB]">
                      Your Name
                    </label>
                    <input
                      id="z-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Amina Tariq"
                      className="w-full px-4 py-2.5 text-sm rounded-[6px] bg-[#121212] border border-white/15 text-white placeholder:text-white/30 focus:outline-none focus:border-[#FD321C] transition-colors"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="z-email" className="block text-xs font-semibold uppercase text-[#BFBBBB]">
                      Email Address
                    </label>
                    <input
                      id="z-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="amina@company.com"
                      className="w-full px-4 py-2.5 text-sm rounded-[6px] bg-[#121212] border border-white/15 text-white placeholder:text-white/30 focus:outline-none focus:border-[#FD321C] transition-colors"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <span className="block text-xs font-semibold uppercase text-[#BFBBBB]">
                    Project Scope
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    {PROJECT_SCOPES.map((option) => {
                      const active = scope === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setScope(option)}
                          className={`px-3.5 py-2.5 text-left text-xs font-semibold uppercase rounded-[6px] border transition-colors cursor-pointer ${
                            active
                              ? 'border-[#FD321C] bg-zayla-gradient-105 text-white'
                              : 'border-white/12 bg-[#121212] text-[#BFBBBB] hover:text-white hover:border-white/30'
                          }`}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="z-message" className="block text-xs font-semibold uppercase text-[#BFBBBB]">
                    Project Summary
                  </label>
                  <textarea
                    id="z-message"
                    rows={3}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your goals, rough timeline, or the role you have in mind..."
                    className="w-full px-4 py-2.5 text-sm rounded-[6px] bg-[#121212] border border-white/15 text-white placeholder:text-white/30 focus:outline-none focus:border-[#FD321C] transition-colors resize-y"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-xs font-semibold text-[#FF8A00]">
                    {error}
                  </p>
                )}

                <div className="flex items-center justify-between gap-4 pt-1">
                  <span className="text-xs text-[#8F8F8F]">Typically replies within 24 hours.</span>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-[6px] text-xs sm:text-sm font-bold uppercase text-white bg-zayla-gradient-105 hover:brightness-110 transition-all cursor-pointer whitespace-nowrap shrink-0"
                  >
                    Prepare Brief
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        )}
      </motion.div>
    </section>
  );
}
