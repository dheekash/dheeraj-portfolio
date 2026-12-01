# Design

Classic personal portfolio, dark and blue. Replaces "The Mint" (struck medals), which the owner rejected because the site no longer read as a portfolio.

## Page order

Hero → About → Skills → Projects → Experience → Certifications & education → Contact. Nav and footer follow the same order.

## Colour

Tokens live in `src/app/globals.css` (`--p-*` light, `--d-*` dark).

- Dark (default): onyx canvas `#171721`, graphite cards `#1E1E2A`, raised `#272735`, ivory text `#EDEDF3`.
- Light: `#F6F6F9` canvas, white cards, `#171721` text.
- Blue `#5266EB` is the action colour (primary button, focus and hover edges).

## Type

Archivo (wide) for headings and figures, Inter for body, IBM Plex Mono for codes and small data labels.

## Key patterns

- **Hero:** status pill, "Hi, I'm", name, role, one-line tagline with a rotating tool name, Contact / Download CV / LinkedIn / GitHub, portrait on an offset blue block, four-figure strip below.
- **Projects:** every case study as a card in a 3 / 2 / 1 column grid: cover with the headline result and technology mark, then problem, solution, other results, stack. The whole card is the link.
- **Experience:** horizontal chevron timeline; vertical list on narrow screens.
- **Certifications:** timeline of key certifications, then education cards.

## Rules

- The first screen must show who this is: name, role, photo and a way to make contact.
- Keep every fact; add no figure the owner has not supplied.
- WCAG AA contrast in both themes, visible focus, reduced-motion support.
- No backdrop blur on phones.
