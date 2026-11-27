'use client';

import { useContext, useEffect, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion, useInView, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowUpRight, ArrowDown, ArrowRight, Check, ChevronDown, Code2, Copy, Database, GitBranch as Github, Globe2, Layers3, BriefcaseBusiness as Linkedin, Menu, Play, Server, X } from 'lucide-react';
import { profile, projects, experience, skillGroups } from './portfolio-data';
import useStudioChoreography from './use-studio-choreography';
import TextPressure from './text-pressure';
import HeroPortrait from './hero-portrait';
import HoverPointer from './hover-pointer';
import HeroTitle from './hero-title';
import AboutScene from './about-scene';
import ContactDialog from './contact-dialog';
import RollingLabel from './rolling-label';
import { BuildRolodex, SkillsOrbit } from './portfolio-timelines';
import { AssemblyShowcase } from './portfolio-showcase';
import { ProjectScreenshot, ProjectGallery } from './project-screenshots';
import { MotionRibbon, NetworkBackdrop, StudioMotionContext, TiltButton } from './studio-motion';

const filters = ['All projects', 'AI & SaaS', 'Web platforms', 'Commerce'];
const layers = [
  { name: 'Interface', icon: Layers3, code: '<Experience />', description: 'Responsive interfaces and thoughtful interactions, built for the people using them.', tools: ['React', 'Next.js', 'TypeScript'] },
  { name: 'API', icon: Server, code: 'GET /possibilities', description: 'Clear contracts, secure authentication, and business logic that does the heavy lifting.', tools: ['Node.js', 'ASP.NET Core', 'REST'] },
  { name: 'Database', icon: Database, code: 'SELECT possibility', description: 'Considered data models and efficient queries. A reliable foundation for every feature.', tools: ['PostgreSQL', 'MongoDB', 'Redis'] },
  { name: 'Deploy', icon: Globe2, code: 'ready to ship_', description: 'From a local idea to a working product, with reproducible builds and cloud infrastructure.', tools: ['AWS', 'Docker', 'CI/CD'] },
];

function Brand() {
  return (
    <span className="s-brand-slot">
      <a href="/#home" className="s-brand" aria-label="Muhammad Fareed home">
        <span className="s-brand-mark" aria-hidden="true">f<span>.</span></span>
        <span className="s-brand-name" aria-hidden="true">
          <span className="s-brand-first-name">Muhammad</span>
          <TextPressure className="s-brand-wordmark" text="fareed." maxDistance={48} restWeight={600} restWidth={95} />
        </span>
      </a>
    </span>
  );
}

function Reveal({ children, className = '', delay = 0 }) {
  return <motion.div className={className} initial={false} transition={{ duration: 0.85, delay, ease: [0.22, 1, 0.36, 1] }}>{children}</motion.div>;
}

function StackExplorer() {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const paused = useContext(StudioMotionContext);
  const reduced = useReducedMotion();
  const scene = useRef(null);
  const visible = useInView(scene, { amount: 0.2 });
  useEffect(() => {
    if (!playing || paused || reduced || !visible) return;
    const timer = setInterval(() => setActive(current => (current + 1) % layers.length), 2800);
    return () => clearInterval(timer);
  }, [playing, paused, reduced, visible]);
  const layer = layers[active];
  const Icon = layer.icon;
  return <div className="s-explorer" ref={scene}>
    <div className="s-explorer-top"><span>The full picture</span><button onClick={() => setPlaying(!playing)} aria-label={playing ? 'Pause stack rotation' : 'Play stack rotation'} aria-pressed={playing}><span>{playing ? 'Auto exploring' : 'Explore a layer'}</span>{playing ? <span className="m-pause-icon" aria-hidden="true">Ⅱ</span> : <Play size={14} />}</button></div>
    <div className="s-stack-scene"><NetworkBackdrop /><div className="s-scene-grid" aria-hidden="true" /><div className="s-scene-caption"><span>One idea. Every layer.</span><span>0{active + 1} / 04</span></div>
      <div className="s-stack-planes" aria-hidden="true">{layers.map((item, index) => <div key={item.name} className={`s-plane s-plane-${index}${active === index ? ' is-active' : ''}`}><item.icon size={34} strokeWidth={1} /><span>{item.name}</span><i /></div>)}</div>
      <div className="s-scene-note"><span>From the first interaction</span><span>to the infrastructure underneath.</span></div>
    </div>
    <div className="s-layer-buttons" role="group" aria-label="Explore the development stack">{layers.map((item, index) => <button key={item.name} aria-pressed={active === index} onClick={() => { setActive(index); setPlaying(false); }}><span>0{index + 1}</span>{item.name}</button>)}</div>
    <div className="s-layer-detail" aria-live={playing ? 'off' : 'polite'}><AnimatePresence mode="wait"><motion.div key={active} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.25 }}><div><Icon size={17} /><code>{layer.code}</code></div><p>{layer.description}</p><span>{layer.tools.join(' / ')}</span></motion.div></AnimatePresence></div>
  </div>;
}

function ProjectCard({ project, index, order, onSelect }) {
  const stage = useRef(null);
  const paused = useContext(StudioMotionContext);
  const reduced = useReducedMotion();
  const animate = !paused && !reduced;
  const { scrollYProgress } = useScroll({ target: stage, offset: ['start 95%', 'start 36%'] });
  const fromLeft = order % 2 === 0;
  const imageX = useTransform(scrollYProgress, [0, 1], [fromLeft ? '-9%' : '9%', '0%']);
  const titleX = useTransform(scrollYProgress, [.22, .9], [fromLeft ? -14 : 14, 0]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [.91, 1]);
  const titleY = useTransform(scrollYProgress, [.22, .9], [26, 0]);
  const detailsY = useTransform(scrollYProgress, [.4, 1], [20, 0]);
  const detailsOpacity = useTransform(scrollYProgress, [.4, 1], [.25, 1]);

  return (
    <article className={`s-project-stage s-project s-project-${index}`} ref={stage}>
      <motion.div className="s-project-visual" style={animate ? { x: imageX, scale: imageScale } : undefined}>
        <TiltButton className="s-project-preview s-roll-action" onClick={() => onSelect(project)} aria-label={`Explore ${project.shortTitle}`}>
          <ProjectScreenshot project={project} />
          <span className="s-project-open"><RollingLabel>Explore project</RollingLabel> <ArrowUpRight size={19} /></span>
        </TiltButton>
      </motion.div>
      <div>
        <motion.div className="s-project-caption" style={animate ? { x: titleX, y: titleY } : undefined}>
          <div><span>0{index + 1}</span><h3><button onClick={() => onSelect(project)}>{project.shortTitle}</button></h3></div>
          <a className="s-project-live-icon" href={project.liveUrl} target="_blank" rel="noreferrer" aria-label={`Visit ${project.shortTitle} live website`}><ArrowUpRight size={22} /></a>
        </motion.div>
        <motion.div style={animate ? { y: detailsY, opacity: detailsOpacity } : undefined}>
          <p className="s-project-description">{project.description}</p>
          <div className="s-project-links">
            <div className="s-tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
            <a className="s-roll-action" href={project.liveUrl} target="_blank" rel="noreferrer"><RollingLabel>Visit live site</RollingLabel> <ArrowUpRight size={14} /></a>
          </div>
        </motion.div>
      </div>
    </article>
  );
}

function ProjectDialog({ project, onClose }) {
  const dialog = useRef(null);
  useEffect(() => {
    const element = dialog.current;
    if (!project || !element) return;
    const previousOverflow = document.body.style.overflow;
    element.showModal();
    document.body.style.overflow = 'hidden';
    return () => { element.close(); document.body.style.overflow = previousOverflow; };
  }, [project]);
  return <dialog ref={dialog} className="s-dialog" aria-labelledby="project-dialog-title" onCancel={onClose} onClick={event => { if (event.target === event.currentTarget) onClose(); }}><div className="s-dialog-body">{project && <><div className="s-dialog-top"><span>{project.type}</span><button onClick={onClose} aria-label="Close project"><X /></button></div><h2 id="project-dialog-title">{project.shortTitle}</h2><p>{project.description}</p><ProjectGallery key={project.id} project={project} /><h3>Behind the build</h3><ul>{project.features.map(feature => <li key={feature}><Check size={17} /><span>{feature}</span></li>)}</ul><div className="s-tags">{project.stack.map(tag => <span key={tag}>{tag}</span>)}</div><div className="s-dialog-links">{project.liveUrl && <a className="s-button" href={project.liveUrl} target="_blank" rel="noreferrer">Visit project <ArrowUpRight size={17} /></a>}{project.githubUrl && <a className="s-text-link" href={project.githubUrl} target="_blank" rel="noreferrer">Source code <Github size={17} /></a>}{!project.liveUrl && !project.githubUrl && <a className="s-button" href={`mailto:${profile.email}?subject=${encodeURIComponent(`Tell me about ${project.shortTitle}`)}`}>Ask about this project <ArrowUpRight size={17} /></a>}</div></>}</div></dialog>;
}

function PortfolioContent() {
  const [contactOpen, setContactOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [filter, setFilter] = useState('All projects');
  const [selected, setSelected] = useState(null);
  const [copied, setCopied] = useState(false);
  const copyTimeout = useRef(null);
  const menuButton = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 34 });
  const progressTip = useTransform(progress, [0, 1], ['0%', '100%']);
  useEffect(() => {
    const observer = new IntersectionObserver(entries => { entries.forEach(entry => { if (entry.isIntersecting) setActiveSection(entry.target.id); }); }, { rootMargin: '-15% 0px -55% 0px', threshold: 0 });
    document.querySelectorAll('main > section[id], footer[id]').forEach(section => observer.observe(section));
    return () => { observer.disconnect(); clearTimeout(copyTimeout.current); };
  }, []);
  useEffect(() => {
    function closeOnEscape(event) { if (event.key === 'Escape' && menuOpen) { setMenuOpen(false); menuButton.current?.focus(); } }
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [menuOpen]);
  async function copyEmail() {
    try { await navigator.clipboard.writeText(profile.email); setCopied(true); clearTimeout(copyTimeout.current); copyTimeout.current = setTimeout(() => setCopied(false), 2500); }
    catch { window.location.href = `mailto:${profile.email}`; }
  }
  const visibleProjects = projects.filter(project => filter === 'All projects' || project.category === filter);
  return <>
    <a href="#main-content" className="s-skip">Skip to content</a>
    <div className="s-progress" aria-hidden="true">
      <motion.span className="s-progress-fill" style={{ scaleX: reduced ? scrollYProgress : progress }} />
      <motion.span className="s-progress-tip" style={{ left: progressTip }} />
    </div>
    <header className="s-header"><div className="s-nav-inner"><Brand /><nav id="site-nav" className={menuOpen ? 's-nav is-open' : 's-nav'} aria-label="Main navigation">{[['Work', 'work'], ['About', 'about'], ['Experience', 'experience']].map(([label, id]) => <a key={id} href={`#${id}`} aria-current={activeSection === id ? 'location' : undefined} onClick={() => setMenuOpen(false)}>{label}<span /></a>)}<a href="/resume">Résumé <ArrowUpRight size={13} /></a></nav><button className="s-nav-cta s-roll-action" aria-haspopup="dialog" onClick={() => { setMenuOpen(false); setContactOpen(true); }}><RollingLabel>Let's talk</RollingLabel> <ArrowUpRight size={16} /></button><button ref={menuButton} className="s-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} aria-controls="site-nav">{menuOpen ? <X size={22} /> : <Menu size={22} />}</button></div></header>
    <main id="main-content">
      <section className="s-hero s-shell" id="home"><div className="s-hero-meta"><span>Independent thinking. Full-stack building.</span><span><Globe2 size={14} /> Karachi, Pakistan</span></div><div className="s-hero-grid"><div className="s-hero-copy"><Reveal><p className="s-intro">Hey, I'm Fareed.</p><HeroTitle /><p className="s-hero-description">I build digital products that feel right and work hard. From the first interaction to the last API call.</p><div className="s-hero-actions"><a className="s-button s-roll-action" href="#work"><RollingLabel>Explore my work</RollingLabel> <ArrowDown size={17} /></a><a className="s-secondary s-roll-action" href="/resume"><RollingLabel>The longer version</RollingLabel> <ArrowUpRight size={16} /></a></div><div className="s-signoff"><TextPressure className="s-signature" text="Fareed." /><span>Full stack developer.<br />A little obsessive about the details.</span></div></Reveal></div><Reveal className="s-hero-visual" delay={0.1}><HeroPortrait><StackExplorer /></HeroPortrait></Reveal></div><div className="s-hero-bottom"><span>Design-minded. Engineering-driven.</span><a href="#work">Selected work, below <ArrowDown size={14} /></a><span>Portfolio / 2026</span></div></section>
      <div className="s-toolband"><div className="s-shell"><p>Good tools.<br /><strong>Better possibilities.</strong></p><div>{[Code2, Layers3, Server, Database, Globe2].map((Icon, index) => <span key={index}><Icon size={22} strokeWidth={1.3} />{['React & Next.js', 'TypeScript', 'Node & .NET', 'PostgreSQL', 'AWS'][index]}</span>)}</div></div></div>
      <MotionRibbon />
      <section className="s-work s-shell s-space" id="work"><Reveal className="s-section-head"><div><span className="s-section-label">01 / Selected work</span><h2>Less talk.<br />More built.</h2></div><p>Different problems. The same attention to detail.<br />A selection of products I've brought to life.</p></Reveal><div className="s-work-toolbar"><div className="s-filters" role="group" aria-label="Filter projects">{filters.map(name => <button key={name} className="s-roll-action" aria-pressed={filter === name} onClick={() => setFilter(name)}><RollingLabel>{name}</RollingLabel>{filter === name && <motion.span layoutId="filter-selection" className="s-filter-bg" transition={{ duration: 0.25 }} />}</button>)}</div><span className="s-result" aria-live="polite">{String(visibleProjects.length).padStart(2, '0')} projects</span></div><div className={`s-project-grid${filter !== 'All projects' ? ' is-filtered' : ''}`}>{visibleProjects.map((project, order) => <ProjectCard key={project.id} project={project} index={projects.indexOf(project)} order={order} onSelect={setSelected} />)}</div><Reveal className="s-work-end"><span>Built with curiosity. Improved with every iteration.</span><a className="s-text-link" href={profile.github} target="_blank" rel="noreferrer">More on GitHub <ArrowUpRight size={17} /></a></Reveal></section>

      <section className="s-about" id="about"><div className="s-shell s-space"><Reveal className="s-about-grid"><div className="s-identity"><span className="s-section-label">02 / A little about me</span><AboutScene /><p><Globe2 size={16} /><span>Based in Karachi.<br />Thinking beyond borders.</span></p></div><div className="s-about-copy"><h2>The whole picture.<br />Not just the <span className="a-underline">pixels.</span></h2><p className="s-about-lead">I like connecting the dots between a good-looking interface and everything that makes it work.</p><p>I'm a full stack developer and Computer Science student at FAST NUCES. My work moves between React interfaces, backend services, databases, and the cloud. I care as much about a clear API as I do about a well-placed button.</p><p>No unnecessary complexity. No details left as an afterthought. Just considered software, built one good decision at a time.</p><a className="s-text-link" href="/resume">Get the full story <ArrowUpRight size={17} /></a></div></Reveal><BuildRolodex /><div className="s-capability-heading"><span>What I bring to the table</span><span>From first component to final deployment.</span></div><div>{skillGroups.filter(group => ['Frontend', 'Backend', 'Databases', 'Cloud & DevOps'].includes(group.label)).map((group, index) => { const Icon = [Layers3, Code2, Database, Globe2][index]; return <Reveal key={group.label} className="s-capability"><span>0{index + 1}</span><Icon size={24} strokeWidth={1.3} /><h3>{['Interfaces that feel right.', 'Logic that holds up.', 'Data, well considered.', 'Ready for the real world.'][index]}<small>{group.label}</small></h3><p>{group.items.join(' / ')}</p><ArrowUpRight size={18} /></Reveal>; })}</div></div></section>
      <section className="s-shell s-space" aria-label="Technical skills"><h2 className="a-skills-heading">Technical skills</h2><SkillsOrbit /></section>
      <section className="s-experience s-shell s-space" id="experience"><Reveal className="s-section-head"><div><span className="s-section-label">03 / Along the way</span><h2>Real teams.<br />Real experience.</h2></div><p>Learning by building.<br />Alongside good people.</p></Reveal><div className="s-experience-list">{experience.map((role, index) => <Reveal key={role.id}><details className="s-experience-row" open={index === 0}><summary><span className="s-experience-index">0{index + 1}</span><span className="s-company">{role.title}<small>{role.summary}</small></span><span className="s-period">{role.label.split(' / ')[0]}<small>{role.label.split(' / ').slice(1).join(' / ')}</small></span><span className="s-accordion-icon"><ChevronDown size={18} /></span></summary><div className="s-experience-detail"><p>{role.description}</p><ul>{role.details.map(detail => <li key={detail}>{detail}</li>)}</ul><div className="s-tags">{role.tags.map(tag => <span key={tag}>{tag}</span>)}</div></div></details></Reveal>)}</div><Reveal className="s-education"><span className="s-education-icon"><Code2 size={26} /></span><div><small>Always learning</small><h3>BS Computer Science</h3></div><p>FAST NUCES, Karachi<span>2023 — Ongoing</span></p><a href="/resume" className="s-text-link">View résumé <ArrowUpRight size={16} /></a></Reveal></section>
      <section className="s-process"><div className="s-shell s-space"><Reveal className="s-section-head"><div><span className="s-section-label">04 / The approach</span><h2>Good software doesn't<br />happen by accident.</h2></div><p>A clear process. Room for discovery.<br />No disappearing into a black box.</p></Reveal><div className="s-process-grid">{[{ title: 'Understand first.', text: 'The goal, the people, the constraints. Ask the right questions before writing the first line.' }, { title: 'Connect the pieces.', text: 'Map the journey, shape the architecture, and make the important decisions while they are still easy to change.' }, { title: 'Build. Refine. Ship.', text: 'Work in useful increments. Test the details. Keep improving until the whole experience comes together.' }].map((step, index) => <Reveal className="s-process-step" delay={index * 0.08} key={step.title}><div><span>0{index + 1}</span><ArrowRight size={25} strokeWidth={1} /></div><h3>{step.title}</h3><p>{step.text}</p></Reveal>)}</div></div></section>
      <AssemblyShowcase />
      <section className="s-notebook s-shell s-space"><Reveal><span className="s-section-label">05 / Thinking out loud</span><h2>Notes from<br />the build.</h2><a className="s-text-link" href="/blog">Open the notebook <ArrowUpRight size={17} /></a></Reveal><div>{[{ tag: 'Engineering process', title: 'Before the first line of code.', text: 'On asking better questions before choosing the stack.', anchor: 'planning' }, { tag: 'Performance', title: 'Make it work. Then make it fast.', text: 'Measure the bottleneck. Not the assumption.', anchor: 'performance' }].map((note, index) => <Reveal key={note.anchor}><a className="s-note" href={`/blog#${note.anchor}`}><div><span>{note.tag}</span><span>0{index + 1}</span></div><h3>{note.title}</h3><p>{note.text}<ArrowUpRight size={22} /></p></a></Reveal>)}</div></section>
    </main>
    <footer className="s-footer" id="contact"><div className="s-shell"><Reveal><div className="s-footer-top"><span>Good work starts with a conversation.</span><span>Have something in mind?</span></div><button className="s-footer-invitation" aria-haspopup="dialog" onClick={() => setContactOpen(true)}>Let's make<br /><span>something matter.</span><ArrowUpRight strokeWidth={1} /></button><div className="s-footer-contact"><div><span>Your next idea starts here</span><a href={`mailto:${profile.email}`}>{profile.email}</a></div><button onClick={copyEmail} className="s-copy s-roll-action" aria-label={copied ? 'Email address copied' : 'Copy email address'}>{copied ? <Check size={18} /> : <Copy size={18} />}<span aria-live="polite"><RollingLabel>{copied ? 'Copied!' : 'Copy email'}</RollingLabel></span></button><a className="s-footer-resume" href="/resume">Prefer the short version?<span>View my résumé <ArrowUpRight size={16} /></span></a></div></Reveal><div className="s-footer-bottom"><Brand /><span>© 2026 Muhammad Fareed<br />Thoughtfully built in Karachi, Pakistan.</span><div><a href={profile.github} target="_blank" rel="noreferrer"><Github size={15} /> GitHub <ArrowUpRight size={13} /></a><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={15} /> LinkedIn <ArrowUpRight size={13} /></a><a href="#home" className="s-back-top" aria-label="Back to top"><ArrowUpRight size={19} /></a></div></div></div></footer>
    <ProjectDialog project={selected} onClose={() => setSelected(null)} />
    <ContactDialog open={contactOpen} onClose={() => setContactOpen(false)} />
  </>;
}

export default function Portfolio() {
  const [paused, setPaused] = useState(false);
  const scope = useRef(null);
  useStudioChoreography(scope, paused);
  return <MotionConfig reducedMotion={paused ? 'always' : 'user'}><StudioMotionContext.Provider value={paused}><div ref={scope} className={paused ? 's-paused' : ''}><PortfolioContent /><HoverPointer /><div className="s-motion-control"><button aria-pressed={paused} onClick={() => setPaused(!paused)}>{paused ? 'Resume ambient motion' : 'Pause ambient motion'}</button></div></div></StudioMotionContext.Provider></MotionConfig>;
}
