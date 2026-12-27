# Design

The portfolio is drawn like a good report, after the IBCS notation listed on the owner's résumé: black ink on white, grey for the earlier value, solid for the later one, and one colour, green, only to mark an improvement. It replaced a dark, near-monochrome look copied from a software company's tokens, which could have belonged to anyone.

## Page order

Hero, About, Skills, Projects, Experience, Certifications and education, Contact. Nav follows the same order. The footer is one line.

The home page summarises; detail has its own page. Projects shows three with a link to `/projects` (all of them, with the filter). Experience shows one line per role with a link to `/experience` (every result). Certifications links to `/certifications`.

## One section, one screen

From 1000px wide and 620px tall, each home section (`.screen`) fills the window below the bar, with its content centred, so the next heading never peeks. A section taller than the window grows; nothing is cut or hidden to make it fit. Narrower screens stack at natural height. Keep new home content within one screen at 1536 by 791.

## Colour

Tokens are at the top of `src/app/globals.css`.

Uiverse.io elements (2026-12-16, chosen by the owner; keep each credit comment): rotating-word loader in the hero (`WordLoader.tsx`, exactly four words, three passes of 4s and then it rests on the first word), solid red/blue/green hover cards for the five skills stages (`.uv-cards`, others blur), a round download button floating on every page (`FloatingDownload.tsx`; it replaced the header and menu "Download CV"), and the lifting pill (`.uv-pill`) on the other download links. Later the same day the owner asked for the theme's colours: the stage cards were then restyled to a mockup the owner supplied (the owner found five solid teal cards "too much green"): white cards with one colour per stage on the top edge and icon (`--c-*` tokens and close shades), a rule above "Used in", and an outlined "Read case study" button; hovering still grows the card and blurs the others, with no colour fill. The mockup's "Watch overview" and "Read documentation" buttons were left out because no video or documentation exists. The loader has no dark box and uses `--ink-3` and `--accent`. The download button and the pill keep their own colours. The menu button uses the three-bar-to-cross animation (`MenuIcon.tsx`, Uiverse.io by Shubh0408), driven by the button's `aria-expanded`.

Soft surfaces (2026-12-16, from a soft-UI kit the owner supplied; shapes and shadows only, the kit's lavender and Nunito were not used): raised white cards (`--card`, `--raise`, thin `--soft-edge`) for the skills stages, home project rows and role rows; pill buttons and fields, round icon buttons and round badges for icons and contact links; progress rings (`Ring.tsx`) for results that are percentages. Rules: every control keeps a visible edge (`--edge`, 3:1 or more), the ring only repeats a number that is also written beside it, and the home sections must stay one laptop screen tall (skills and contact have reduced padding for this). Rings use only figures already on the site (`compare()` cut, or a single percentage), never new ones.

Colour: Cobalt & Slate (2026-12-16, supplied by the owner; replaces the teal accent). One accent for buttons, links, the current menu item, key numbers and “after” bars; teal (`--good`) only for results that improved; red only for errors. Home sections alternate white and pale slate. Logos always show in their own colours.

- Light (default): paper `#F4F6FA`, wash and cards `#FFFFFF`, ink `#0F172A`, secondary `#475569`, rules `#E2E8F0`, control edges `#64748B`, accent `#1D4ED8` (hover `#1E40AF`, soft tint `#DBEAFE`), improvement `#0F766E`.
- Dark: paper `#0B1120`, wash `#111827`, cards `#172033`, rules `#1E293B`, accent `#60A5FA`, improvement `#2DD4BF`.
- Pipeline stages (`--c-*`): Ingest `#2563EB`, Store `#0891B2`, Transform `#D97706`, Model `#059669`, Visualise `#7C3AED`, lighter in dark. They colour icons and card edges, not body text.

## Type

IBM Plex Sans 400/500/600 for everything read, with tabular figures for results. IBM Plex Mono only inside code samples. Sentence case. No spaced capitals, no italics for emphasis, no reduced-opacity text.

## Width

The page fills the window: content runs to `--wrap: 1680px` with side gutters of 16px on phones, 24px from 768px and 28px from 1024px (`globals.css`, last `@media screen` block). Keep text measures capped so wide screens get wider rows, not longer lines. Check at 676px (the Claude app's preview pane), 1536px and 1920px.

## Type and screens

Text sizes are in rem, so the root size sets the scale: 17px, 18px from 1280px, 20px from 1900px (`globals.css`). Nothing on the home page goes under about 15px; write new sizes in rem, not px. Each home section is a screen of its own (`.portfolio.home > section` in `portfolio.css`): at least the window height under the bar, content centred, a rule between sections, and scrolling settles on a section's top when you stop near it (`scroll-snap-type: y proximity`, so a taller section still scrolls freely). Anchor links scroll smoothly except for visitors who ask for reduced motion. The menu switches from the hamburger at 1140px because seven links need the room.

Note (2026-12-16): the home page was restyled after this file was written (DM Sans, light zinc, `portfolio.css` on top of `globals.css`, a `/lab` data page). Where the sections above on colour, type and one-screen sections disagree with the code, the code is right.

## Layout: each section has its own

- **Hero:** name, résumé headline, one sentence on what he builds, one on the record, Contact and Download CV, LinkedIn and GitHub; portrait with square corners beside it. On phones the portrait sits small beside the name.
- **About:** headline in the left margin, prose and the guiding question beside it, facts as a ruled ledger.
- **Skills:** the path data takes (Ingest, Store, Transform, Model, Visualise) drawn along one line with arrowheads, tools as text under each, then the work alongside in a ledger.
- **Projects:** one ruled row per project, story left, headline result right as a before and after pair with the change in green. The home rows stop there; `/projects` adds the text filter, tools, other results and a read link. On phones the summary is left to the case study.
- **Experience:** ledger, newest first. Home: dates, title and company, one figure. `/experience`: dates in the margin, three figures and every result per role, nothing folded.
- **Certifications:** a table with vendor logos, education beside it. On the home page the ones closest to the headline role come first (DP-700, DP-600, PL-300), then Databricks, Snowflake and Airflow.
- **Added 2026-12-16 (second audit):** home project cards carry the case study’s one-line summary, with tools and role on one line under it; the current role shows its first résumé line; Microsoft certifications show their exam code; governance and delivery is a row of chips under the skill cards; card shadows are lighter.
- **Added 2026-12-16 (third audit):** the floating download button uses the accent colour and shows “CV” under the arrow; the arrow on a home project card moves on hover; between 1024px and 1279px the five skill cards use tighter spacing and drop the button icon.
- **Added 2026-12-16 (fourth audit):** one corner rule: cards and the form box 18px, form fields 12px, buttons and tags fully rounded. The skill-card zoom and blur are off when the visitor asks for reduced motion.
- **Added 2026-12-16:** university logos beside each degree (`SchoolLogo.tsx`), in their own colours on a white chip (stacked above the text on phones, left off the printed CV). Files: `deakin-university.svg` from the Deakin article on English Wikipedia, `reva-university.png` from Wikimedia Commons. Both are the universities' marks.
- **Added 2026-12-16:** employer logos beside each home Experience row, with no tile behind them: above the job title below 1024px, beside it from there up. They are inline vectors (`companyMarks.tsx`): DataStream, Frontizo and Amplify Analytix redrawn from the companies' logos (DataStream and Frontizo images supplied by the owner), Amazon from `Amazon_icon.svg` on Wikimedia Commons. Colours are the `.mk-*` classes; dark mode lightens the dark ones and keeps the hue. All are the companies' marks.
- **Alignment (2026-12-16):** the home project cards give results a fixed 18rem column from 1024px, so rings and results start at one point; employer logos share a left edge.
- **Contact:** the only full contact block and form on the site, on a wash background.
- **Phones, under 560px (2026-12-28, ideas from a portfolio concept the owner supplied; none of its code, fonts or images were used):** the three home projects scroll sideways one card at a time with the next peeking, and "Project 1 of 3" counts them (`SwipeList.tsx`, an IntersectionObserver, no scroll listener); the earlier roles fold to logo, dates, title and company with the result a tap away, the current role starting open (`RoleRow.tsx`; the whole card is the tap target, the round button is only its mark). Both are CSS in `portfolio.css` keyed on width, so tablets, the app's side pane and laptops keep the stacked lists and the same section heights. Without script every result stays showing. The career break has nothing to open and does not fold.
- **Case studies:** title and facts ledger, large before and after pair, section list, architecture as a line of steps, outcome, previous and next.

## Laws of UX (lawsofux.com, applied 2026-12-20)

The site already followed most of the laws (Jakob's: conventional header, logo home, skip link; Common region: bordered cards; Pareto: three of six projects on the home page; Von Restorff: one primary button per screen; Hick's: a collapsed "More tools"). The pass added:

| Law | Where |
|---|---|
| Goal-gradient | A 3px reading-progress line on the header, on every long page (pure CSS, scroll-driven); "Project N of 6" on case studies |
| Fitts's | Every link and button is a 44px target in both directions, including the header Contact and the footer |
| Chunking, Miller's, Occam's | The footer's eleven loose links are two labelled groups (six and four) |
| Peak-end, Doherty | The contact form ends with what happens next (reply within 24 hours, to the address given), a CV link and LinkedIn; focus and view move to it |
| Zeigarnik | "More tools (26)" says how much is folded away |
| Working memory | Visited project titles turn to the secondary text colour (the only property a visited link allows) |

When adding something new, check it against these before shipping: fewer choices on screen, one emphasised action, groups no larger than about seven, feedback at once, and a clear sense of where you are and what is left.

## Icons

Icons identify something: a tool (its vendor's logo, in its own colour, from `public/logos` or simple-icons; a grey line icon when there is none), a pipeline or architecture step, the area of a project, the kind of a result (green only when it got better), or a way to get in touch. `Mark` and `Tool` in `components/common/Mark.tsx` hold the tool marks. They sit beside the name, never in a coloured square or circle, never on a section heading, and never as filler. Do not use a logo for a product it is not (simple-icons' "Delta" is the airline).

## The forest band

One exception to the rules below, asked for by the owner: a layered forest between the hero and About that drifts with the scroll (`components/sections/Forest.tsx`). It is drawn in code in flat sage and olive, with its own darker set for the dark theme. It moves only while the page is scrolled, stays still for reduced motion, carries no text, and is hidden from screen readers and print. Do not add other parallax or use third-party artwork for it.

## Before and after pairs

`compare()` in `src/lib/results.ts` reads the pair from the figure's own text. "4 hrs → 15 min" is drawn to scale; "under 1%" gives "over 91% lower"; a bare percentage is indexed to 100 and says so. Never draw a pair the figure does not support.

## Facts

The résumé (`src/data/resume.ts`, matching the PDF) is the source of truth. Experience is read from it. Where the résumé covers a case study or certificate, the page agrees with it. Four case studies are not on the résumé; the owner has approved them.

## Rules

- The first screen shows who this is: name, role, photo and a way to make contact.
- Add no figure, client, school or credential the owner has not supplied, including in metadata and structured data.
- WCAG 2.2 AA in both themes, visible focus, keyboard operation, tap targets at least 24px (44px for primary controls).
- Material: raised and sunken surfaces come from the `--raise`, `--raise-sm`, `--raise-lift` and `--sunk` tokens only (slate-tinted in light, black in dark). No glows, backdrop blur or gradient fills; the one gradient is the fade mask on the rotating hero word. Corners follow the single rule under Layout.
- Motion: transform and opacity only, and reduced motion is respected. Nothing listens to the scroll event: scroll-linked effects use CSS scroll-driven animation (the reading-progress line, hidden where unsupported) and position tracking uses IntersectionObserver (the header's current-section link, the case-study contents). The hero word loader is the one ambient loop.
- Type: DM Sans with its optical-size axis (`axes: ["opsz"]` in `layout.tsx`), so display sizes use the finer display cut. Headline tracking is tuned to it (hero h1 -0.022em); re-check it if the font setup changes.
- Copy: no em or en dashes as separators (use "to", a comma or a hyphen), and no more than one middle dot on a line. Project meta reads "Client, year · role at employer".
- Never add: decorative grids or dots, status dots, labels above headings, centred section headings, entrance animation, emoji, stock or generated imagery, filler copy, or the same layout twice in a row.
- No dead code. When removing CSS, delete only the dead selector, then compare the page on screen before publishing.
