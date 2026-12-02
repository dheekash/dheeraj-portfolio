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
- **Hero:** status pill, "Hi, I'm", name, role, tagline with a rotating tool name, Contact / Download CV / LinkedIn / GitHub, portrait in a soft grey halo, a row of three case-study results under it (linking to their case studies, read from `src/data/work.ts`), four-figure strip below.
- **About:** two paragraphs and a left-bordered callout ("Does this help people make better decisions?") on the left; three figures and a 2x2 grid of facts on the right.
- **Projects:** pill filter above the grid (All / BI & Analytics / Data Engineering / Data Science, from each study's `track` in `src/data/work.ts`); every case study as a card in a 3 / 2 / 1 column grid: headline result on a dotted cover, title, a short summary, top four tools (tool rows keep a two-row height so card bottoms align). The full problem, solution and results are on the case-study page. The whole card is the link.
- **Experience:** one vertical timeline, current role first, dates on a rail at the left, one card per role (title, three figures, bullets), all left-aligned, with a "Current" badge. Dates sit above each card on narrow screens.
- **Certifications:** six key certifications as cards (newest first) with a "View all 14 certifications" button, then centred education cards.
- **Contact:** the four contact tiles in one row; the form states "Replies within 24 hours".
- **Section surfaces:** every other section sits on a slightly different tint, with a fading hairline between sections.
- **Theme toggle:** a plain grey line icon (sun / moon) in a bordered circle.
- **Headings:** Title Case with a trailing full stop ("About Me.", "Work Experience.", "Certifications & Education.", "Let's Work Together.").

## Rules

- The first screen must show who this is: name, role, photo and a way to make contact.
- Keep every fact; add no figure the owner has not supplied.
- WCAG AA contrast in both themes, visible focus, reduced-motion support.
- No backdrop blur on phones; only the floating hero cards blur, from 1024px up.
- The floating cards enter once. No looping float.
- Copy says what was built and for whom, with figures from the owner's own data. No filler openers, buzzwords, placeholder text, invented testimonials or unsourced statistics.
- No emoji icons, no purple-to-blue gradients, no generated imagery. Cards are tiered: projects, experience, certifications and skills are full panels; facts, figures and education are outlined only.
- Every link and button must work: internal anchors resolve, external links return 200, the form shows an error rather than a fake success.
- No dead code: unused components, types, data fields and CSS rules are removed, and comments name the current design.
- When removing dead CSS, delete only the dead selector from a list (including inside `:is()`), never the whole rule; then compare button shapes, heading weights and icons on screen before publishing.
- Icons on white tiles use dark ink in both themes.
