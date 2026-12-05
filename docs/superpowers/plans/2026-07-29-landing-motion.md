# Landing Page Motion Upgrade Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a cohesive motion layer (hero polish, scroll-driven effects, ambient motion, text reveals) to the portfolio landing page.

**Architecture:** New Framer Motion primitives in `src/components/shared/motion-extras.tsx` (kept separate so `motion.tsx` stays focused), applied inside existing section components. No layout/content changes.

**Tech Stack:** Next.js 15 (App Router), React 19, framer-motion v12, Tailwind v4.

## Global Constraints

- Framer Motion only — no new dependencies.
- Animate only `transform`, `opacity`, `clip-path`.
- Every primitive respects `useReducedMotion()` — reduced mode falls back to static render or simple fade.
- No layout, content, or data changes.
- There is no unit-test infra in this repo; each task is verified in the browser via the dev server (`.claude/launch.json` config) — check rendering, console errors, and no horizontal overflow at mobile width.

---

### Task 1: Motion primitives (`motion-extras.tsx`)

**Files:**
- Create: `src/components/shared/motion-extras.tsx`

**Interfaces:**
- Produces:
  - `AnimatedText({ text: string; as?: "h1"|"h2"|"p"; className?: string; delay?: number; once?: boolean })` — per-word staggered rise reveal. `once` defaults true; animates `whileInView` unless `delay` is set with `as="h1"` (hero uses immediate `animate`, controlled via prop `immediate?: boolean`).
  - `ScrollProgress()` — fixed top progress bar.
  - `MouseTilt({ children, className?, maxDeg? })` — pointer-fine-only tilt wrapper.
  - `HeroScrollFade({ children, className? })` — fades/translates children out as user scrolls past the hero.

- [ ] **Step 1: Create the file with the four primitives**

```tsx
"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useMotionValue,
} from "framer-motion";
import { cn } from "@/lib/utils";

const wordEase = [0.22, 1, 0.36, 1] as const;

type AnimatedTextProps = {
  text: string;
  as?: "h1" | "h2" | "p";
  className?: string;
  delay?: number;
  immediate?: boolean;
};

export function AnimatedText({
  text,
  as: Tag = "p",
  className,
  delay = 0,
  immediate = false,
}: AnimatedTextProps) {
  const reduce = useReducedMotion();
  const words = text.split(" ");
  const MotionTag = motion[Tag];

  if (reduce) {
    return (
      <MotionTag
        className={className}
        initial={{ opacity: 0 }}
        {...(immediate
          ? { animate: { opacity: 1 } }
          : { whileInView: { opacity: 1 }, viewport: { once: true } })}
        transition={{ duration: 0.4, delay }}
      >
        {text}
      </MotionTag>
    );
  }

  return (
    <MotionTag
      className={className}
      initial="hidden"
      {...(immediate
        ? { animate: "visible" }
        : {
            whileInView: "visible",
            viewport: { once: true, margin: "-60px" },
          })}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: 0.05, delayChildren: delay } },
      }}
      aria-label={text}
    >
      {words.map((word, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.1em] -mb-[0.1em] align-bottom">
          <motion.span
            className="inline-block"
            aria-hidden
            variants={{
              hidden: { y: "100%", opacity: 0 },
              visible: {
                y: 0,
                opacity: 1,
                transition: { duration: 0.5, ease: wordEase },
              },
            }}
          >
            {word}
            {i < words.length - 1 ? " " : ""}
          </motion.span>
        </span>
      ))}
    </MotionTag>
  );
}

export function ScrollProgress() {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 30,
    restDelta: 0.001,
  });

  if (reduce) return null;

  return (
    <motion.div
      className="fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-gradient-to-r from-primary via-primary to-gold"
      style={{ scaleX }}
      aria-hidden
    />
  );
}

type MouseTiltProps = {
  children: React.ReactNode;
  className?: string;
  maxDeg?: number;
};

export function MouseTilt({ children, className, maxDeg = 5 }: MouseTiltProps) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 120, damping: 18 });
  const sry = useSpring(ry, { stiffness: 120, damping: 18 });

  if (reduce) return <div className={className}>{children}</div>;

  return (
    <motion.div
      ref={ref}
      className={cn("[transform-style:preserve-3d]", className)}
      style={{ rotateX: srx, rotateY: sry, perspective: 900 }}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse" || !ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width - 0.5;
        const py = (e.clientY - rect.top) / rect.height - 0.5;
        ry.set(px * maxDeg * 2);
        rx.set(-py * maxDeg * 2);
      }}
      onPointerLeave={() => {
        rx.set(0);
        ry.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}

export function HeroScrollFade({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const opacity = useTransform(scrollYProgress, [0, 0.9], [1, 0]);
  const y = useTransform(scrollYProgress, [0, 1], [0, 80]);

  if (reduce) return <div className={className}>{children}</div>;

  return (
    <motion.div ref={ref} className={className} style={{ opacity, y }}>
      {children}
    </motion.div>
  );
}
```

- [ ] **Step 2: Verify it compiles**

Run: `npx tsc --noEmit`
Expected: no errors (pre-existing errors, if any, unchanged).

- [ ] **Step 3: Commit**

```bash
git add src/components/shared/motion-extras.tsx
git commit -m "feat: add motion primitives (AnimatedText, ScrollProgress, MouseTilt, HeroScrollFade)"
```

---

### Task 2: Hero upgrades + scroll progress bar

**Files:**
- Modify: `src/components/sections/hero.tsx`
- Modify: `src/app/page.tsx`

**Interfaces:**
- Consumes: `AnimatedText`, `MouseTilt`, `HeroScrollFade`, `ScrollProgress` from `@/components/shared/motion-extras`.

- [ ] **Step 1: In `hero.tsx`, import primitives and upgrade the headline**

Add to imports:

```tsx
import {
  AnimatedText,
  MouseTilt,
  HeroScrollFade,
} from "@/components/shared/motion-extras";
```

Replace the `motion.h1` block (lines ~108–115) with:

```tsx
<AnimatedText
  as="h1"
  immediate
  delay={0.05}
  text={siteConfig.headline}
  className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1]"
/>
```

- [ ] **Step 2: Add ambient drift to the background orbs**

Replace the two static orb divs (lines ~93–94) with:

```tsx
<motion.div
  className="pointer-events-none absolute -top-24 right-0 size-[420px] rounded-full bg-primary/20 blur-3xl"
  animate={{ x: [0, 30, 0], y: [0, 20, 0], scale: [1, 1.08, 1] }}
  transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
/>
<motion.div
  className="pointer-events-none absolute bottom-0 left-0 size-[320px] rounded-full bg-gold/10 blur-3xl"
  animate={{ x: [0, -24, 0], y: [0, -16, 0], scale: [1, 1.12, 1] }}
  transition={{ duration: 16, repeat: Infinity, ease: "easeInOut", delay: 2 }}
/>
```

(Framer disables these loops automatically under reduced motion? No — it does not. Guard them: `const reduce = useReducedMotion();` at the top of `HeroSection` and pass `animate={reduce ? undefined : {...}}` on both orbs. Import `useReducedMotion` from framer-motion.)

- [ ] **Step 3: Wrap illustration in MouseTilt and hero grid in HeroScrollFade**

Wrap the existing illustration `motion.div` (lines ~168–174) content:

```tsx
<motion.div
  initial={{ opacity: 0, scale: 0.96 }}
  animate={{ opacity: 1, scale: 1 }}
  transition={{ duration: 0.7, delay: 0.2 }}
>
  <MouseTilt>
    <ProductIllustration />
  </MouseTilt>
</motion.div>
```

Wrap the inner content grid (the `div.relative.mx-auto.grid` at line ~96) with `HeroScrollFade`:

```tsx
<HeroScrollFade>
  <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
    ...existing children unchanged...
  </div>
</HeroScrollFade>
```

- [ ] **Step 4: Add `ScrollProgress` to `page.tsx`**

```tsx
import { ScrollProgress } from "@/components/shared/motion-extras";
```

and render `<ScrollProgress />` as the first child inside the fragment, before `<Navbar />`.

- [ ] **Step 5: Verify in browser**

Start dev server via preview tools; check: headline words rise in on load, orbs drift slowly, illustration tilts with cursor, hero fades out on scroll, progress bar tracks scroll. No console errors.

- [ ] **Step 6: Commit**

```bash
git add src/components/sections/hero.tsx src/app/page.tsx
git commit -m "feat: hero word reveal, ambient orbs, mouse tilt, scroll fade + progress bar"
```

---

### Task 3: Section heading word reveal

**Files:**
- Modify: `src/components/shared/section-heading.tsx`

**Interfaces:**
- Consumes: `AnimatedText` from `@/components/shared/motion-extras`.

- [ ] **Step 1: Replace the `h2` with `AnimatedText`**

Add import:

```tsx
import { AnimatedText } from "@/components/shared/motion-extras";
```

Replace the `<h2>...</h2>` block with:

```tsx
<AnimatedText
  as="h2"
  text={title}
  className={cn(
    "text-3xl font-semibold tracking-tight text-balance sm:text-4xl",
    light ? "text-navy-foreground" : "text-foreground"
  )}
/>
```

(SectionHeading stays a server component; it just renders a client child.)

- [ ] **Step 2: Verify in browser** — scroll through all sections; each heading reveals word-by-word once.

- [ ] **Step 3: Commit**

```bash
git add src/components/shared/section-heading.tsx
git commit -m "feat: per-word reveal on section headings"
```

---

### Task 4: Navbar active-link underline

**Files:**
- Modify: `src/components/layout/navbar.tsx`

- [ ] **Step 1: Track the active section and render a `layoutId` underline**

Add imports:

```tsx
import { motion } from "framer-motion";
```

Inside `Navbar`, add state + observer after the `scrolled` effect:

```tsx
const [active, setActive] = useState<string>("");

useEffect(() => {
  const ids = siteConfig.nav
    .map((n) => n.href.replace("#", ""))
    .filter(Boolean);
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) setActive(`#${entry.target.id}`);
      }
    },
    { rootMargin: "-40% 0px -55% 0px" }
  );
  ids.forEach((id) => {
    const el = document.getElementById(id);
    if (el) observer.observe(el);
  });
  return () => observer.disconnect();
}, []);
```

Update the desktop nav links to render the underline:

```tsx
<nav className="hidden items-center gap-1 md:flex">
  {siteConfig.nav.map((item) => (
    <a
      key={item.href}
      href={item.href}
      className={cn(
        "relative rounded-lg px-3 py-2 text-sm font-medium transition-colors",
        scrolled
          ? "text-muted-foreground hover:text-foreground"
          : "text-white/75 hover:text-white",
        active === item.href && (scrolled ? "text-foreground" : "text-white")
      )}
    >
      {item.label}
      {active === item.href ? (
        <motion.span
          layoutId="nav-underline"
          className={cn(
            "absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full",
            scrolled ? "bg-primary" : "bg-gold"
          )}
          transition={{ type: "spring", stiffness: 380, damping: 32 }}
        />
      ) : null}
    </a>
  ))}
</nav>
```

- [ ] **Step 2: Verify in browser** — scroll through sections; underline slides between nav items.

- [ ] **Step 3: Commit**

```bash
git add src/components/layout/navbar.tsx
git commit -m "feat: animated active-section underline in navbar"
```

---

### Task 5: Process line draw + card/button micro-interactions

**Files:**
- Modify: `src/components/sections/process.tsx`
- Modify: `src/components/shared/motion.tsx` (add `HoverLift` primitive)
- Modify: `src/components/sections/projects.tsx`

**Interfaces:**
- Produces: `HoverLift({ children, className? })` in `motion.tsx` — spring-based `whileHover={{ y: -6 }}` / `whileTap={{ scale: 0.98 }}` wrapper.

- [ ] **Step 1: Add `HoverLift` to `motion.tsx`**

```tsx
export function HoverLift({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      className={cn("h-full", className)}
      whileHover={{ y: -6 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 300, damping: 22 }}
    >
      {children}
    </motion.div>
  );
}
```

- [ ] **Step 2: Use it in `projects.tsx`**

Import `HoverLift` alongside the other motion imports, then wrap each `Card` in `<HoverLift>` and remove the CSS-hover translate class from the Card:

```tsx
<StaggerItem key={project.id}>
  <HoverLift>
    <Card
      className={cn(
        "group h-full border-border/80 bg-card shadow-sm transition-all duration-300 hover:shadow-xl",
        accentStyles[project.accent]
      )}
    >
      ...unchanged children...
    </Card>
  </HoverLift>
</StaggerItem>
```

(Only change: `hover:-translate-y-1` removed — motion now owns the lift.)

- [ ] **Step 3: Process connector line draws on scroll**

`process.tsx` is a server component; the animated line must be a client child. Add to `motion-extras.tsx`:

```tsx
export function DrawLine({ className }: { className?: string }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 80%", "end 40%"],
  });
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 26 });

  return (
    <div ref={ref} className={className} aria-hidden>
      <motion.div
        className="h-full w-full origin-left bg-gradient-to-r from-transparent via-primary/40 to-transparent"
        style={reduce ? undefined : { scaleX }}
      />
    </div>
  );
}
```

In `process.tsx`, replace the static line div (line 18) with:

```tsx
<DrawLine className="pointer-events-none absolute top-8 right-0 left-0 hidden h-px md:block" />
```

and import `DrawLine` from `@/components/shared/motion-extras`.

- [ ] **Step 4: Verify in browser** — cards lift with spring on hover, process line draws in as the section scrolls into view.

- [ ] **Step 5: Full pass + reduced-motion check**

Run `npx tsc --noEmit` (expect clean). In browser: emulate `prefers-reduced-motion` (DevTools rendering tab) and confirm the page renders statically with simple fades, no loops/parallax. Check mobile width (375px) for horizontal overflow.

- [ ] **Step 6: Commit**

```bash
git add src/components/shared/motion.tsx src/components/shared/motion-extras.tsx src/components/sections/projects.tsx src/components/sections/process.tsx
git commit -m "feat: card hover lift, process line draw, reduced-motion pass"
```
