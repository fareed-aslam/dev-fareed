import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { profile } from '../portfolio-data';

export const metadata = { title: 'Notebook | Muhammad Fareed', description: 'Working notes on planning, performance, and full stack engineering.' };

export default function Notes() {
  return <main className="subpage">
    <nav className="subpage-nav" aria-label="Notebook navigation"><a href="/"><ArrowLeft size={16} /> Back to portfolio</a><a href={`mailto:${profile.email}`}>Get in touch <ArrowUpRight size={16} /></a></nav>
    <span className="s-section-label">The notebook / Engineering in practice</span><h1>Notes from<br />the build.</h1>
    <p className="subpage-intro">Working notes on planning, performance, and connecting the pieces of a full stack application.</p>
    <div className="s-notes-index"><a href="#planning">01 / Planning</a><a href="#performance">02 / Performance</a><a href="#full-stack">03 / Full stack</a></div>
    <section id="planning"><small>01 / Engineering process</small><h2>Before the first line of code.</h2><p>Start with the outcome: what should someone be able to do, and what would get in their way? Map the main user journey before choosing the implementation. Write down the data it needs, the API contracts between services, and the boundaries of the first release.</p><p className="subpage-note">Keep milestones small enough to demonstrate. A working vertical slice—from interface to database—reveals more than several disconnected layers.</p></section>
    <section id="performance"><small>02 / Performance</small><h2>Make it work. Then make it fast.</h2><p>Measure before changing code. Separate rendering delays from slow network requests and database work. Inspect the largest payloads, unnecessary client-side JavaScript, and repeated queries, then address the largest bottleneck first.</p><p className="subpage-note">Check the same journey after each change. An optimization is useful when its effect can be observed, rather than assumed.</p></section>
    <section id="full-stack"><small>03 / Full stack</small><h2>The interface is only the beginning.</h2><p>A complete feature includes loading, empty, success, and failure states. The API needs authorization and input validation; the database needs sensible access patterns. Plan these alongside the happy path, so reliability becomes part of the feature.</p></section>
    <div className="s-subpage-end"><a className="s-text-link" href="/#work">Back to the work <ArrowUpRight size={17} /></a><span>Muhammad Fareed / Karachi</span></div>
  </main>;
}
