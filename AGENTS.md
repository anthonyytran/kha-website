# Repository Summary

## Overview
- Promotional site for professional boxer Kha Lu, live at https://khalu.com.au.
- Single-page React app with five routes: Home, About, Record, Sponsors, Contact.
- Main goal: win sponsors. Fans and personal training clients come second.
- Kha fights out of Northern Boxing Academy. He has left Lionsden, so do not mention it or pick photos that show its branding.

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
- **New bout**: add it to the top of `bouts` in `src/data/fights.ts`. Totals, title counts, running records and the number of bouts in Melbourne (Home) are calculated from that list, and the fight history on Record is built from it. Leave out `rounds`, `weight` or `photo` if not confirmed.
- **Home page story**: `chapters` in `src/pages/Home/sections/Story.tsx`. Each chapter needs a photo that fades to black at its edges.
- **Titles, honours and career facts**: `src/pages/About/About.tsx`. Won titles also appear in the home page hero and story, in the descriptions in `src/data/site.ts` and `index.html`, and in the structured data in `index.html`.
- **Fight night clip**: `fight-night.mp4` and `fight-night-poster.webp` in `public/video/`, on About. It downloads only when someone presses play.
- **Sponsors**: `src/data/sponsors.ts`. All sponsors are equal, with no tiers. Logos are white on transparent in a 480x240 frame, SVG where there is one and WebP otherwise, and are turned black in CSS. Size each so its width times its height is about 200x200, and no wider than 440. If the number of sponsors changes, check that the last row on Sponsors is still full (`Sponsors.css`). A sponsor without a logo is shown as text. What sponsors can get is described as a possibility, never a promise.
- **Social links, email, page titles and descriptions**: `src/data/site.ts`. Icons are paired with links in `src/data/channels.ts`.
- **Training details**: `training` in `src/data/site.ts`. Add `mapUrl` and `duration` once Kha confirms them, and they appear on their own.
- **Training video**: replace `kha-training.mp4` and `kha-training-poster.webp` in `public/video/` together, with any silent upright clip and a still from it.
- **Logo**: the KL mark is `src/components/Monogram/`. The icons in `public/` use the same path on blue: `favicon.svg`, `favicon.ico` (16 and 32px), `apple-touch-icon.png`, `icon-192.png` and `icon-512.png`. When they change, raise `?v=` in `index.html` and `site.webmanifest`.

## Project Structure
- `public/`: `404.html` (GitHub Pages redirect for paths with no file), `CNAME`, icons, `site.webmanifest` (Android icons), `og.jpg` share image, training video.
- `vite.config.ts`: the `page-html` plugin writes an HTML file per page (`dist/about.html` and so on), `sitemap.xml` and `robots.txt` from `pages` in `src/data/site.ts`. Each file holds the page's full content, drawn by a second build of the app (`src/prerender.tsx`).
- `src/main.tsx`: takes over the saved HTML if it belongs to the current address, otherwise draws the page from scratch.
- `src/data/`: all shared content.
- `src/assets/`: `photos/`, `ring/` (the 3D ring on Sponsors, saved as still images), `sponsors/`.
- `src/lib/`: `motion.ts` (GSAP setup and the reduced motion query), `smoothScroll.ts` (Lenis), `scrollHistory.ts` (where each page was left, for back and forward), `pointerDepth.ts` (layers that shift with the mouse).
- `src/components/`
  - `Navbar`: takes its colours from the `data-theme` of the section beneath it and hides on scroll down. Native `<dialog>` menu on small screens.
  - `Footer`: KL mark, platform links, page links and Back to top. Contact gets a compact version without the platform links, which it already lists.
  - `SponsorButton`: the main action, used on Home. Everything else uses `.button`.
  - `RecordLink`: the "See every fight" button on Home and About.
  - `Monogram`, `SponsorLogo`, `TrainingVideo`, `Icons`.
  - `RouteEffects`: scroll position (new visits open at the top, back and forward return to where the page was left), page title, description and canonical URL on route change.
- `src/pages/`: one folder per route. Home is split into `sections/`.
- `src/index.css`: design tokens, base styles and shared classes (`.display`, `.section`, `.actions`, `.button`).

## Design
- The site is lit like a fight night. The hero is bright, the lights cut to black, then each chapter comes up out of the dark. Sections are full-width blocks of light, black or blue.
- Colours: black `#000`, light `#eef0f3`, Northern Boxing Academy blue `#0270c2`. `--blue-on-black` is for blue text on black, and `--blue-on-light` for small blue text on light.
- Type: Archivo only. `.display` is extra condensed, heavy and uppercase. Body text is regular width and sentence case.
- Kha is cut out of his hero photo so type can pass behind him (`kha-front.webp`). Avoid placing a cutout on flat colour without light around it. Other photos are darkened so their edges reach pure black.
- Career headlines on Home sit on a soft pool of dark (`.chapter__shade`), set per chapter and layout in `Story.css`. Keep every headline above 3:1 without the pool being noticeable.
- On phones the home page hero has its own layout and timing (`PHONE` in `src/lib/motion.ts`): Kha stands below the lettering, never over it.
- The Northern Boxing Academy and training sections put text and media side by side, never overlapping, and are only as tall as their content. Both are plain layouts without scroll scenes. Headings there are sized to fill their column (`cqi`).
- `kha-back-lit.webp`, `haze.webp` and `public/video/kha-vid.mp4` are the previous gym and training media. They are unused, and kept until permission for the new photo and clip is confirmed.
- Buttons and links change over `--hover`.
- On the record page blue marks a win or a title, and a loss is grey. Each bout is a `<details>` row, so it works from the keyboard, without JavaScript and in the saved HTML.

## Motion
- Put every scroll scene inside `gsap.matchMedia()` with `MOTION_OK`, and its sticky layout inside `@media (prefers-reduced-motion: no-preference)`. Without motion each page must still read as a plain page.
- Use sticky positioning for held scenes, not ScrollTrigger pinning.
- Never tie text or lights going out to the scroll position, because a visitor can stop halfway and see nothing. On Home, scrolling picks the career chapter and the change then plays by itself.

## Notes
- Never publish a title, statistic or date that cannot be confirmed. BoxRec is the source for bouts.
- `index.html` holds analytics, share tags and structured data. The build replaces its title, description, canonical and matching share tags for every page, and fails if one of those tags is missing.
- Components are also drawn at build time, where there is no window or document. Read those in effects, and make the first render the same for everyone.
- GitHub Pages serves `about.html` at `/about` with a 200. Without that file, or with `about/index.html`, the URL would return a 404 or redirect to `/about/`. A new route needs an entry in `pages` as well as in `App.tsx`.
