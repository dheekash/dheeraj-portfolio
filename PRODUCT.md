# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: hiring managers and recruiters screening candidates for senior BI, Power BI and Microsoft Fabric roles. They arrive from LinkedIn, a job application or a shared link, skim for under a minute, and need to judge fit quickly: what Dheeraj does, at what level, with what proof, and how to reach him or get his CV.

Secondary (unconfirmed weight): consulting clients and data leads evaluating him for project work.

## Product Purpose

A personal portfolio for Dheeraj Kashyap, Senior BI & Analytics Engineer (Bengaluru, open to remote). It exists to turn a recruiter's quick look into a conversation: contact, CV download or a LinkedIn visit. Success is a visitor who leaves knowing his specialism, seniority and measured results, and who acts on one of those three.

## Positioning

7+ years spanning support-floor reporting, Amazon risk and fraud analytics, and Microsoft Fabric lakehouse delivery for clients in 15 countries. A BI engineer who is credentialed across the whole stack (14 certifications: Microsoft Fabric DP-600/DP-700, Power BI PL-300, Azure, Databricks, Snowflake, Airflow) and who reports results as before/after numbers, not adjectives. Guiding question: "Does this help people make better decisions?"

## Operating Context

- Visitors arrive cold, often on a phone, from LinkedIn or an application link; desktop for deeper reads.
- Next.js 16 App Router site, deployed on Vercel from `main`; light and dark themes.
- Routes: home (summaries, one screen per section on desktop), `/projects` (all projects), `/experience` (every role in full), `/work/[slug]` case studies (6), `/certifications` (full register), `/cv` (printable web CV), `/Dheeraj_Kashyap_Resume.pdf` (one-click download; includes phone by the owner's choice).
- Contact form posts to `/api/contact` (Resend); email, LinkedIn and GitHub links.

## Capabilities and Constraints

- Keep the content: projects, experience, certifications, education, CV download, contact form. The résumé is the source of truth for facts (owner's decision, December 2026): where it covers a role, certificate or project, the site agrees with it. No new claims or figures without the owner's approval.
- Page order chosen by the owner: Hero → About → Skills → Projects → Experience → Certifications & education → Contact. The site must read clearly as a personal portfolio.
- Must stay fast on mobile (Lighthouse mobile ~90 target) and accessible (WCAG AA contrast; keyboard; reduced motion).
- Content lives in `src/data/` (work.ts, roles.ts, skills.ts, credentials.ts, resume.ts, profile.ts).

## Brand Commitments

- Name: Dheeraj Kashyap. Role line: Senior BI & Analytics Engineer (the résumé headline).
- Identity: reporting notation (grey before, solid after, green for improvement). See DESIGN.md.
- Professional portrait: `public/images/portrait.webp`.
- {DK} database-themed logo mark (src/components/common/Logo.tsx).
- Voice: plain, specific, results-first; British/Indian English spelling.

## Evidence on Hand

- Six case studies with before/after figures (src/data/work.ts). Two (Fabric migration, manufacturing suite) match résumé projects; the owner earlier approved the other four, which are not on the résumé.
- Résumé content (src/data/resume.ts), 14 certifications with dates and exam links (src/data/credentials.ts), education (MSc Data Science, Deakin, 2022–24; BE, REVA, 2014–18).
- No testimonials, client logos with permission, or project screenshots exist; do not fabricate them.

## Product Principles

1. Proof before prose: every claim a recruiter reads should sit next to a number, credential or case study.
2. One-minute legibility: specialism, seniority and contact routes must be clear from the first screen.
3. Every path ends in an action: contact, CV or LinkedIn is never more than a glance away.
4. Truthful by construction: no figure, client or credential that the owner has not supplied.

## Accessibility & Inclusion

WCAG 2.2 AA: text contrast, visible focus, keyboard operation, semantic headings, screen-reader labels, and reduced-motion support for every animation.
