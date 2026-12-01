# Design

Classic personal portfolio in "midnight glass": near-black and violet, with ideas taken from an "Authkit" style reference. It keeps the classic portfolio layout; an earlier concept-led redesign ("The Mint") was rejected because the site no longer read as a portfolio.

## Page order

Hero → About → Skills → Projects → Experience → Certifications & education → Contact. Nav and footer follow the same order.

## Colour

Tokens live in `src/app/globals.css` (`--p-*` light, `--d-*` dark, plus the glass, grid and title tokens in the "Midnight glass" block).

- Dark (default): canvas `#05060F`, panels `#0C0E1A`, headings `#D8ECF8`, body `#A9B6CE`, blue-white accent text `#B6D9FC`.
- Light: a softer daylight version (`#F5F7FD` canvas, `#0B0D1F` text, deep violet accent).
- Violet `#663AF3` is for primary actions. Card edges and hover edges are blue-white.

## Type

Space Grotesk 500 for headings and figures, Inter for body, IBM Plex Mono for section labels, codes and small data.

## Key patterns

- **Grid and spotlight:** a faint 80px grid behind every page, faded at the edges; the hero has a brighter patch and a soft beam from above.
- **Glass panels:** project, skill, figure, contact and case-study cards: faint frost fill, lit top edge, faint inner glow, deep soft shadow.
- **Headings:** your name and page and section titles use an ice-to-blue gradient (ink to violet in light mode). Plain colour under print and forced colours.
- **Section openings:** centred, with a spaced mono capitals label between two fading lines. The contact label stays left with one trailing line.
- **Hero:** status pill, "Hi, I'm", name, role, tagline with a rotating tool name, Contact / Download CV / LinkedIn / GitHub, portrait in a violet halo, four-figure strip below.
- **Floating cards:** three case-study results beside the portrait, tilted over its edges from 1024px up and in a row under it below that. They link to their case studies and read from `src/data/work.ts`.
- **Projects:** every case study as a card in a 3 / 2 / 1 column grid. The whole card is the link.
- **Experience:** horizontal chevron timeline; vertical list on narrow screens.
- **Certifications:** timeline of key certifications, then education cards.

## Rules

- The first screen must show who this is: name, role, photo and a way to make contact.
- Keep every fact; add no figure the owner has not supplied.
- WCAG AA contrast in both themes, visible focus, reduced-motion support.
- No backdrop blur on phones; only the floating hero cards blur, from 1024px up.
- The floating cards enter once. No looping float.
