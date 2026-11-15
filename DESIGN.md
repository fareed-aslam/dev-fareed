# Design notes

The site uses warm ivory, near-black, and deep teal, with locally hosted Manrope and DM Sans fonts. The homepage, notebook, and printable resume share the same typography and spacing.

## Content

Profile, project, and experience content lives in `app/portfolio-data.js`. Eight projects use actual screenshots and user-supplied live URLs. Project cards and dialogs link to those deployments. Grocria's deployment is branded GreenCart. No repository URL is invented where none was supplied.

## Interaction

- Hero text and portrait animate on page entry.
- The ASCII portrait breaks into canvas particles to reveal the stack explorer; returning reconstructs the portrait.
- The visible ASCII artwork is a pre-rendered WebP rather than thousands of hydrated text elements. Particle positions are sampled at generation time, capped at 640 (320 on small/low-core devices), and geometry is cached between hovers. The canvas uses CSS-pixel resolution, stops when idle/hidden, and hidden stack animations pause.
- The original hero mask/timing and dense 1.15-second glyph-to-dust transition are retained. A tiny pre-rendered glyph/dust texture atlas gives the dense appearance with bounded draw calls and no hover-time font rendering.
- The compact About card shows the complete portrait artwork with subtle motion and pointer tilt.
- Project cards use responsive screenshots, optional screenshot galleries, category filters, and native dialogs.
- Header and footer contact buttons open a native dialog with WhatsApp and email links derived from the profile data.
- Keyboard navigation, Escape dismissal, focus restoration, reduced motion, and ambient pause are supported.

## Implementation

`app/layout.js` loads the active styles. `app/page.js` selects `app/portfolio-home.js`. GSAP handles entrance and scroll choreography; Framer Motion handles interactive motion. Core content renders without JavaScript.

Old design experiments, unused components/styles, placeholder artwork, capture originals, and temporary reference files have been removed. Build outputs, dependencies, environment files, Vercel metadata, and browser-test screenshots are ignored by Git.
