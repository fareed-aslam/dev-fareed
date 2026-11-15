'use client';

import { ArrowLeft, ArrowUpRight, Printer } from 'lucide-react';
import { profile, projects, experience, skillGroups } from '../portfolio-data';

export default function Resume() {
  return <main className="subpage">
    <nav className="subpage-nav" aria-label="Résumé navigation"><a href="/"><ArrowLeft size={16} /> Back to portfolio</a><button className="s-button" onClick={() => window.print()}>Print / Save PDF <Printer size={17} /></button></nav>
    <span className="s-section-label">The short version / Résumé</span><h1>Muhammad Fareed</h1><p className="subpage-intro">Full Stack Developer / Karachi, Pakistan</p>
    <div className="subpage-contact"><a href={`mailto:${profile.email}`}>{profile.email}</a><a href={profile.phoneUrl}>{profile.phone}</a><a href={profile.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={13} /></a><a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={13} /></a></div>
    <section><h2>Experience</h2>{experience.map(role => <article key={role.id}><h3>{role.title} — {role.summary}</h3><small>{role.label}</small><p>{role.description}</p><ul>{role.details.map(detail => <li key={detail}>{detail}</li>)}</ul></article>)}</section>
    <section><h2>Selected projects</h2>{projects.map(project => <article key={project.id}><h3>{project.shortTitle}</h3><p>{project.description}</p><small>{project.stack.join(' / ')}</small></article>)}</section>
    <section><h2>Education</h2><h3>BS Computer Science — FAST NUCES</h3><p>2023 — Ongoing / Karachi / GPA 3.48 / 4.00</p></section>
    <section><h2>Technical skills</h2>{skillGroups.map(group => <p key={group.label}><strong>{group.label}:</strong> {group.items.join(', ')}</p>)}</section>
    <div className="s-subpage-end"><a className="s-text-link" href={`mailto:${profile.email}`}>Let's build something <ArrowUpRight size={17} /></a><span>Muhammad Fareed / Karachi</span></div>
  </main>;
}
