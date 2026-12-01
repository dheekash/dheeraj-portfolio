# Design

Classic personal portfolio in "Void": a near-black canvas with one-step grey surfaces, grey hairlines and white actions, from a Linear-style token set. An acid-lime accent was tried and dropped for looking odd. The layout is the classic portfolio; an earlier concept-led redesign ("The Mint") was rejected because the site no longer read as a portfolio.

## Page order

Hero → About → Skills → Projects → Experience → Certifications & education → Contact. Nav and footer follow the same order.

## Colour

Tokens live in `src/app/globals.css` (`--p-*` light, `--d-*` dark, plus the surface tokens in the "Void surfaces" block).

- Dark (default): canvas `#08090A`, cards `#0F1011`, raised `#161718`, hairlines `#23252A` / `#383B3F`, headings white, body `#B0B6C0`, accent text `#D0D6E0`.
- Light: a quiet daylight version (`#F7F8F8` canvas, white cards, `#08090A` text).
- No accent colour. The main buttons are white with dark text (dark with white text in light mode, and white again inside the dark footer). The active nav underline, scroll bar, rotating tool name and full stops after headings use `--accent-ink` (white in dark, near-black in light). The logo's D is the grey accent text colour.

## Type

Inter (variable) at weight 510 with tight tracking for headings and figures, Inter for body, IBM Plex Mono (the free stand-in for the reference's monospace) for section labels, codes and small data.

## Key patterns

- **Surfaces:** flat cards on one step above the canvas, 12px corners, a grey hairline, a faint lit top edge. On hover, a faint light follows the pointer across the card (`CardSpotlight.tsx`; mouse only, off under reduced motion). No gradients on headings.
- **Project covers:** a dot pattern fading out from the top-right corner behind the headline result.
- **Section motion:** each section is divided by a hairline that fades at both ends; the lines beside a section label draw outwards as the section opens (off under reduced motion).
- **Grid and spotlight:** a faint 80px grid behind every page, faded at the edges; the hero has a brighter patch and a soft grey beam from above.
- **Section openings:** centred, with a spaced mono capitals label between two fading lines. The contact label stays left with one trailing line.
- **Hero:** status pill, "Hi, I'm", name, role, tagline with a rotating tool name, Contact / Download CV / LinkedIn / GitHub, portrait in a soft grey halo, four-figure strip below.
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
