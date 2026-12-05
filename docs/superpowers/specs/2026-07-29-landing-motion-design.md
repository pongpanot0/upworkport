# Landing Page Motion Upgrade — Design Spec

Date: 2026-07-29

## Goal

Add a richer, cohesive motion layer to the portfolio landing page across four areas: hero polish, scroll-driven effects, ambient background motion, and text/section transitions.

## Constraints

- Framer Motion only (v12, already installed). No GSAP, no smooth-scroll library.
- All motion uses GPU-friendly properties only (transform, opacity, clip-path).
- Respect `prefers-reduced-motion` via `useReducedMotion`: reduced mode disables parallax, ambient loops, and per-word text animation, falling back to simple fades.
- No layout, content, or data changes. No new dependencies.

## Architecture

All new motion primitives live in `src/components/shared/motion.tsx` (or sibling files in `shared/` if it grows past ~200 lines), then are applied inside existing section components.

### New primitives

1. **`AnimatedText`** — splits a string into words, animates each with staggered rise + fade. Props: `text`, `as` (h1/h2/p), `delay`, `className`. Used by hero headline and `section-heading.tsx`.
2. **`ScrollProgress`** — fixed top bar (2–3px, primary→gold gradient), `scaleX` scrubbed to `useScroll().scrollYProgress`. Rendered once in `page.tsx` (or navbar).
3. **`Parallax`** — wrapper mapping element scroll position to a small `y` translate via `useScroll` + `useTransform`. Props: `offset` (px range).
4. **`MouseTilt`** — desktop-only wrapper tilting children a few degrees toward the cursor (spring-smoothed `rotateX/rotateY`). Used on the hero product illustration.

### Applications

- **Hero** (`sections/hero.tsx`): headline via `AnimatedText`; blurred orbs get slow infinite drift/pulse loops; gradient sweep on the radial background; illustration wrapped in `MouseTilt`; hero content wrapped in a scroll-linked fade/translate-out as the user scrolls past.
- **Navbar** (`layout/navbar.tsx`): after scrolling ~80px, animates to compact height with blur backdrop; active section link gets an animated underline using `layoutId`.
- **Section headings** (`shared/section-heading.tsx`): upgraded reveal (per-word rise), applies to all sections automatically.
- **Projects/skills cards**: `whileHover` lift (y: -4 to -6), shadow and border-glow intensify; spring transition. `whileTap` scale 0.98 on buttons; arrow icons nudge on hover.
- **Process** (`sections/process.tsx`): vertical connector line draws itself (scaleY scrubbed to section scroll progress).

## Error handling / edge cases

- SSR: all scroll/mouse hooks live in `"use client"` components (already the pattern).
- Mobile: `MouseTilt` inert without a fine pointer (matchMedia `(pointer: fine)`); parallax ranges kept small so nothing overlaps.
- Reduced motion: single `useReducedMotion` check per primitive; fall back to static or simple fade.

## Testing / verification

Manual verification via dev server preview: check hero entrance, scroll progress bar, navbar shrink, card hovers, process line draw; verify reduced-motion fallback via emulation; check no horizontal overflow on mobile width; confirm no console errors.
