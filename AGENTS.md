# Repository Summary

## Overview
- Promotional site for professional boxer Kha Lu, live at https://khalu.com.au.
- Single-page React app with five routes: Home, About, Record, Sponsors, Contact.
- Main goal: win sponsors. Fans and personal training clients come second.

## Tech Stack
- React 18, TypeScript, Vite 5 (ESM), react-router-dom, lucide-react icons.
- Plain CSS, one file next to each component. No UI, carousel or animation libraries.
- Self-hosted fonts from `@fontsource-variable`.
- Deployed to GitHub Pages with `gh-pages`.

## Commands
- `npm run dev`, `npm run build`, `npm run preview`
- `npm run typecheck`, `npm run lint`
- `npm run deploy` builds and publishes to the live site.

## Updating Content
- **New bout**: add it to the top of `bouts` in `src/data/fights.ts`. Totals, running records and the results strip are calculated from that list. Leave out `rounds` or `weight` if not confirmed.
- **Titles and honours, career facts**: `src/pages/About/About.tsx`. Won titles also appear in the home page hero line and record text (`src/pages/Home/Home.tsx`) and in the descriptions in `src/data/site.ts` and `index.html`.
- **Sponsors**: `src/data/sponsors.ts`. All sponsors are equal, with no tiers. Logos are white on transparent, 480x240 WebP. A sponsor without a logo is shown as text.
- **Social links, email, page titles and descriptions**: `src/data/site.ts`.

## Project Structure
- `public/`: `404.html` (GitHub Pages redirect for deep links), `CNAME`, favicon, `og.jpg` share image, training video.
- `src/data/`: all shared content.
- `src/assets/`: `brand/` (logo, satin texture), `photos/`, `sponsors/`.
- `src/components/`
  - `Waistband`: the h1 on every page.
  - `SponsorWall`: all sponsor logos at equal size.
  - `ResultMark`, `ResultStrip`: win and loss marks, and the career strip on Home.
  - `TrainingVideo`: looping clip with a pause button.
  - `RouteEffects`: scroll position, page title, description and canonical URL on route change.
  - `Navbar` (native `<dialog>` menu on small screens), `Footer`.
- `src/pages/`: one folder per route.
- `src/index.css`: design tokens, base styles and shared classes (`.section`, `.stack`, `.actions`, `.button`, `.text-link`, `.photo`).

## Design
- The idea comes from Kha's fight trunks. Each page title is lettered on a white satin waistband. On Home, his photo rises out of the band and the sponsor logos sit under it, as they do on his shorts.
- The waistband is the one bold element. Keep everything around it quiet.
- Colours: black `#000`, satin `#f1f2f5`, Lionsden gold `#cc9629`, `--ash` for secondary text on black, `--slate` for secondary text on satin.
- Type: Rokkitt for headings (it matches the lettering on his trunks), Archivo for text.
- Results use solid and outlined marks, not red and green. Gold marks title fights.
- Motion: one entrance on the home hero and a short fade between pages. Both are off for reduced motion.

## Notes
- Never publish a title, statistic or date that cannot be confirmed. BoxRec is the source for bouts.
- `index.html` holds analytics, share tags and structured data.
