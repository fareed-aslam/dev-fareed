'use client';

import { useEffect, useRef } from 'react';
import { ArrowUpRight, Mail, MessageCircle, X } from 'lucide-react';
import { profile } from './portfolio-data';

export default function ContactDialog({ open, onClose }) {
  const dialog = useRef(null);
  const whatsapp = `https://wa.me/${profile.phoneUrl.replace(/\D/g, '')}`;
  useEffect(() => {
    if (!open) return;
    const element = dialog.current;
    const overflow = document.body.style.overflow;
    element.showModal();
    document.body.style.overflow = 'hidden';
    return () => { element.close(); document.body.style.overflow = overflow; };
  }, [open]);
  return <dialog ref={dialog} className="s-contact-dialog" aria-labelledby="contact-dialog-title" aria-describedby="contact-dialog-description" onCancel={onClose} onClick={event => { if (event.target === event.currentTarget) onClose(); }}>
    <div className="s-contact-dialog-header"><span>Start a conversation</span><button onClick={onClose} aria-label="Close contact options"><X size={20} /></button></div>
    <h2 id="contact-dialog-title">Let’s talk.</h2>
    <p id="contact-dialog-description">Choose the way that works for you.</p>
    <div className="s-contact-options">
      <a href={whatsapp} target="_blank" rel="noopener noreferrer" onClick={onClose}><span className="s-contact-option-icon"><MessageCircle size={22} /></span><span><strong>WhatsApp</strong><small>{profile.phone}</small></span><ArrowUpRight size={19} /></a>
      <a href={`mailto:${profile.email}`} onClick={onClose}><span className="s-contact-option-icon"><Mail size={22} /></span><span><strong>Email</strong><small>{profile.email}</small></span><ArrowUpRight size={19} /></a>
    </div>
  </dialog>;
}
