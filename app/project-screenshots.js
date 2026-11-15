'use client';

import { useState } from 'react';
import Image from 'next/image';

export function ProjectScreenshot({ project, shot }) {
  const screenshot = shot || project.gallery?.[0] || { src: project.image, label: `${project.shortTitle} homepage` };
  return <div className="s-project-shot"><div className="s-browser-bar" aria-hidden="true"><span className="s-browser-dots"><i /><i /><i /></span><span>{new URL(project.liveUrl).hostname}</span><span className="s-browser-live">Live website</span></div><Image className="s-live-capture" src={screenshot.src} alt={screenshot.label} width={1440} height={1000} unoptimized /></div>;
}

export function ProjectGallery({ project }) {
  const [active, setActive] = useState(0);
  const gallery = project.gallery || [];
  return <div className="s-project-gallery"><ProjectScreenshot project={project} shot={gallery[active]} />{gallery.length > 1 && <div className="s-gallery-tabs" role="group" aria-label="Project screenshots">{gallery.map((shot, index) => <button key={shot.src} aria-pressed={active === index} onClick={() => setActive(index)}>{index === 0 ? 'Homepage' : 'Explore the page'}<span>0{index + 1}</span></button>)}</div>}</div>;
}
