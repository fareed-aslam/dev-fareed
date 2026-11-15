# Muhammad Fareed — Portfolio

A Next.js portfolio with responsive project galleries, an ASCII particle portrait, and WhatsApp/email contact options.

## Requirements

- Node.js 22.x
- npm

## Run locally

```sh
npm ci
npm run dev
```

Open http://localhost:3000.

## Production build

```sh
npm run build
npm start
```

## Deploy on Vercel

Import this repository and use:

- Framework: Next.js
- Root directory: repository root (`./`)
- Install command: `npm ci`
- Build command: `npm run build`
- Output directory: framework default
- Node.js: 22.x

The current website does not require environment variables. Vercel handles the production server; do not configure a custom start command.

## Project structure

- `app/`: homepage, notebook, resume, components, and styles.
- `app/portfolio-data.js`: profile, eight live projects, experience, and skills.
- `public/projects/`: actual project screenshots in WebP format.
- `public/art/`: About portrait artwork.
- `scripts/check-site.cjs`: browser smoke checks.
- `scripts/generate-ascii.cjs` and `scripts/build-portrait.cjs`: regenerate the cached ASCII artwork and lightweight particle map from a supplied photo path.
- `DESIGN.md`: visual and interaction notes.

## Browser checks

With the development server running on port 3000 and Microsoft Edge installed:

```sh
npm run check:browser
```

Checks contact destinations, project filters, dialogs, stack controls, clipboard, responsive layout, reduced motion, notebook, resume, print, and content without JavaScript. Screenshots are written to ignored `.test-artifacts/`.

To regenerate the portrait artwork and particle positions:

```sh
node scripts/generate-ascii.cjs "path/to/portrait.jpg"
```

The original personal photograph is not included in this repository.

To record production loading and rapid-hover frame timings with a 4x CPU slowdown, run `node scripts/measure-performance.cjs http://localhost:3021 after` against a production server on port 3021. Reports are written to ignored `.test-artifacts/`; timings vary by device and host load.
