# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary:** international clients hiring a freelance developer through Upwork (confirmed 2026-12-04). They open the site from a link in a proposal or profile, read in English, and decide quickly whether this developer can build their product.
- **Secondary:** Thai companies and agencies, who may switch the CV to Thai.

## Product Purpose

The personal site and web CV of Pongpanot Samarkkarn, a Senior Software Engineer in Bangkok, used to win freelance and remote work. Success = a client who finished reading sends an email about a project (confirmed 2026-12-04: email is the primary action; Upwork and LinkedIn are secondary).

## Positioning

One engineer who ships whole products end to end: API, database, web app, native iOS/Android apps and the release pipeline, including hard parts like on-device computer vision (C++ core) and Thai-specific business rules (court deadlines, VAT, withholding tax). Proof is shipped work: a live law-firm SaaS (samnuan.com) and a golf app in TestFlight and Google Play testing.

## Operating Context

- The CV page lives at `public/cv.html`: one static file with an EN/TH switch and a print-to-PDF button, served next to the Next.js landing page (Netlify).
- Clients compare several freelancers in tabs; the page must make its case in the first screen and stay scannable.
- `?lang=th` opens the Thai version for Thai readers.

## Capabilities and Constraints

- English and Thai copy for every line; Thai copy written natively, not word for word.
- Must print cleanly to an A4 PDF.
- Employer names are not shown: the current employer appears as "a B2B food service company" and the previous client as "a bank" (owner decision 2026-12-04). Other employers (Digile, Mconcrete, HIP Global) may be named.
- No phone number published.

## Brand Commitments

- Name: Pongpanot Samarkkarn. Title: Senior Software Engineer (matches LinkedIn).
- Contact: pongpanot0@gmail.com, github.com/pongpanot0, LinkedIn, Upwork profile, pongpanot.dev.

## Evidence on Hand

- Experience from LinkedIn (May 2022 – present, 4+ years as a developer); B.Sc. IT, Phranakhon Rajabhat University (2022–2024).
- Projects with real repos: Samnuan (live), GolfMigo (beta), Business Operations SaaS, IntrovertHubs, medremind, Tender Intelligence, caloriescraft, dormitory rental platform, law firm site, short-video pipeline.
- `portfolio-demo.mp4`, `portfolio-thumbnail.png` in the repo root.
- No profile photo, project screenshots, testimonials, client logos or ratings yet: do not invent any.

## Product Principles

1. Proof over adjectives: every claim points at shipped work, a date or a number.
2. The first screen answers "who, what level, what have you shipped, how do I contact you".
3. Honest about level: English is good for reading and listening, basic in conversation; years are counted from May 2022.
4. Both languages are first-class; neither is a translation afterthought.

## Accessibility & Inclusion

WCAG 2.2 AA contrast; keyboard reachable language switch and buttons; readable at 390 px phone width and in print.
