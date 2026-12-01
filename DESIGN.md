# Design

Classic personal portfolio in "Void and lime": a near-black canvas with one-step grey surfaces and a single acid-lime accent, from a Linear-style token set. The layout is the classic portfolio; an earlier concept-led redesign ("The Mint") was rejected because the site no longer read as a portfolio.

## Page order

Hero → About → Skills → Projects → Experience → Certifications & education → Contact. Nav and footer follow the same order.

## Colour

Tokens live in `src/app/globals.css` (`--p-*` light, `--d-*` dark, plus the surface tokens in the "Void surfaces" block).

- Dark (default): canvas `#08090A`, cards `#0F1011`, raised `#161718`, hairlines `#23252A` / `#383B3F`, headings white, body `#B0B6C0`, accent text `#D0D6E0`.
- Light: a quiet daylight version (`#F7F8F8` canvas, white cards, `#08090A` text).
- Lime `#E4F222` is the only colour. It marks the main buttons, the active nav underline, the scroll bar, the rotating tool name, the full stops after headings and the logo's D. Button text on lime is `#08090A`. In light mode, lime-coloured text becomes dark olive `#4D5500` (`--accent-ink`) so it stays readable.

## Type

Inter (variable) at weight 510 with tight tracking for headings and figures, Inter for body, IBM Plex Mono (the free stand-in for the reference's monospace) for section labels, codes and small data.

## Key patterns

- **Surfaces:** flat cards on one step above the canvas, 12px corners, a grey hairline, a faint lit top edge. No gradients on headings.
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
