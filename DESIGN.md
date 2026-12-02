# Design

Classic personal portfolio in "Void": a near-black canvas with one-step grey surfaces, grey hairlines and white actions, from a Linear-style token set. An acid-lime accent was tried and dropped for looking odd. The layout is the classic portfolio; an earlier concept-led redesign ("The Mint") was rejected because the site no longer read as a portfolio.

## Page order

Hero → About → Skills → Projects → Experience → Certifications & education → Contact. Nav and footer follow the same order.

## Colour

Tokens live in `src/app/globals.css` (`--p-*` light, `--d-*` dark, plus the surface tokens in the "Void surfaces" block).

- Dark (default): canvas `#08090A`, cards `#0F1011`, raised `#161718`, hairlines `#23252A` / `#383B3F`, headings white, body `#B0B6C0`, accent text `#D0D6E0`.
- Light: a quiet daylight version (`#F7F8F8` canvas, white cards, `#08090A` text).
- No accent colour. The main buttons are white with dark text (dark with white text in light mode, and white again inside the dark footer). The active nav underline and scroll bar use `--accent-ink` (white in dark, near-black in light). The logo's D is the grey accent text colour.

## Type

Inter (variable) at weight 510 with tight tracking for headings and figures, Inter for body, IBM Plex Mono (the free stand-in for the reference's monospace) for section labels, codes and small data.

## Key patterns

- **Hero:** name, role, one still sentence naming the tools, Contact / Download CV / LinkedIn / GitHub, then the availability line; portrait with a row of three case-study results under it, and a four-figure strip below.
- **Headings:** a sentence-case line that says something ("The tools I build with", "6 projects and what they changed"), counts read from data. No label above, no full stop. The nav keeps the short section names.
- **No boxes around running text:** projects, skills, experience, certifications, facts and education sit on the page under a hairline (experience uses its timeline rail). Only the figure strip, the contact form and case-study result figures are panels.
- **Order inside an item:** the title first, then its company, domain or code line.
- **About:** two paragraphs and a left-bordered callout on the left; three figures and a 2x2 grid of facts on the right.
- **Projects:** pill filter (All / BI & Analytics / Data Engineering / Data Science, from each study's `track`); 3 / 2 / 1 column grid. The whole entry is the link.
- **Experience:** vertical timeline, current role first, dates on a rail, "Current" badge.
- **Backdrop:** a flat near-black page with a faint grid. No glows.
- **Motion:** nothing animates by itself. Motion only answers an action (hover, menu, download, filter) or the scroll bar tracking the page.
- **Theme toggle:** a plain grey line icon (sun / moon) in a bordered circle.

## Rules

- The first screen must show who this is: name, role, photo and a way to make contact.
- Keep every fact; add no figure the owner has not supplied.
- WCAG AA contrast in both themes, visible focus, reduced-motion support.
- No backdrop blur on phones.
- Never add: labels above headings, a single accented or italic word, gradients or glows, entrance or looping animation, rounded cards around paragraphs, numbered markers on things that are not steps, or mock dashboards.
- Copy says what was built and for whom, with figures from the owner's own data. No filler openers, buzzwords, placeholder text, invented testimonials or unsourced statistics.
- No emoji icons, no purple-to-blue gradients, no generated imagery. 
- Every link and button must work: internal anchors resolve, external links return 200, the form shows an error rather than a fake success.
- No dead code: unused components, types, data fields and CSS rules are removed, and comments name the current design.
- When removing dead CSS, delete only the dead selector from a list (including inside `:is()`), never the whole rule; then compare button shapes, heading weights and icons on screen before publishing.
- Icons on white tiles use dark ink in both themes.
