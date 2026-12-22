# Repository Summary

## Overview
- Promotional site for professional boxer Kha Lu, live at https://khalu.com.au.
- Single-page React app with five routes: Home, About, Record, Sponsors, Contact.
- Main goal: win sponsors. Fans and personal training clients come second.
- Kha fights out of Northern Boxing Academy. He has left Lionsden, so do not mention it or pick photos that show its branding. The logo in `src/assets/brand/` still includes it and is waiting for a replacement.

## Tech Stack
- React 18, TypeScript, Vite 5 (ESM), react-router-dom, lucide-react icons.
- GSAP with ScrollTrigger for scroll scenes, Lenis for smooth wheel scrolling.
- Plain CSS, one file next to each component. No UI or carousel libraries.
- Self-hosted Archivo from `@fontsource-variable`, using its width axis.
- Deployed to GitHub Pages with `gh-pages`.

## Commands
- `npm run dev`, `npm run build`, `npm run preview`
- `npm run typecheck`, `npm run lint`
- `npm run deploy` builds and publishes to the live site.

## Updating Content
- **New bout**: add it to the top of `bouts` in `src/data/fights.ts`. Totals and running records are calculated from that list. Leave out `rounds`, `weight` or `photo` if not confirmed.
- **Home page story**: `chapters` in `src/pages/Home/sections/Story.tsx`. Each chapter needs a photo that fades to black at its edges.
- **Titles, honours and career facts**: `src/pages/About/About.tsx`. Won titles also appear in the home page hero and story, and in the descriptions in `src/data/site.ts` and `index.html`.
- **Sponsors**: `src/data/sponsors.ts`. All sponsors are equal, with no tiers. Logos are white on transparent, 480x240 WebP, and are turned black in CSS. A sponsor without a logo is shown as text.
- **Social links, email, page titles and descriptions**: `src/data/site.ts`. Icons are paired with links in `src/data/channels.ts`.
- **Logo**: replace both `logo.webp` (dark backgrounds) and `logo-on-light.webp` (light backgrounds).

## Project Structure
- `public/`: `404.html` (GitHub Pages redirect for paths with no file), `CNAME`, icons, `og.jpg` share image, training video.
- `vite.config.ts`: the `page-html` plugin writes an HTML file per page (`dist/about.html` and so on) and `sitemap.xml` from `pages` in `src/data/site.ts`.
- `src/data/`: all shared content.
- `src/assets/`: `brand/`, `photos/`, `sponsors/`.
- `src/lib/`: `motion.ts` (GSAP setup and the reduced motion query), `smoothScroll.ts` (Lenis).
- `src/components/`
  - `Navbar`: takes its colours from the `data-theme` of the section beneath it and hides on scroll down. Native `<dialog>` menu on small screens.
  - `Footer`: platform links with logos. They are left out on Contact, which already lists them.
  - `SponsorButton`: the main action, used on Home. Everything else uses `.button`.
  - `SponsorLogo`, `TrainingVideo`, `Icons`.
  - `RouteEffects`: scroll position, page title, description and canonical URL on route change.
- `src/pages/`: one folder per route. Home is split into `sections/`.
- `src/index.css`: design tokens, base styles and shared classes (`.display`, `.section`, `.actions`, `.button`).

## Design
- The site is lit like a fight night. The hero is bright, the lights cut to black, then each chapter comes up out of the dark. Sections are full-width blocks of light, black or blue.
- Colours: black `#000`, light `#eef0f3`, Northern Boxing Academy blue `#0270c2`. `--blue-on-black` is for blue text on black.
- Type: Archivo only. `.display` is extra condensed, heavy and uppercase. Body text is regular width and sentence case.
- Kha is cut out of his photos so type can pass behind him (`kha-front.webp`, `kha-back.webp`). `kha-back-lit.webp` is the same photo relit in blue for the Northern Boxing Academy scene, with `haze.webp` behind it. Avoid placing a cutout on flat colour without light around it. Other photos are darkened so their edges reach pure black.
- On the record page a win is lit, a loss is grey and blue marks a title fight.

## Motion
- Put every scroll scene inside `gsap.matchMedia()` with `MOTION_OK`, and its sticky layout inside `@media (prefers-reduced-motion: no-preference)`. Without motion each page must still read as a plain page.
- Use sticky positioning for held scenes, not ScrollTrigger pinning.

## Notes
- Never publish a title, statistic or date that cannot be confirmed. BoxRec is the source for bouts.
- `index.html` holds analytics, share tags and structured data. The build replaces its title, description, canonical and matching share tags for every page, and fails if one of those tags is missing.
- GitHub Pages serves `about.html` at `/about` with a 200. Without that file, or with `about/index.html`, the URL would return a 404 or redirect to `/about/`. A new route needs an entry in `pages` as well as in `App.tsx`.
