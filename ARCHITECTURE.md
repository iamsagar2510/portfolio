# Portfolio — Architecture & Technical Documentation

A complete technical reference for the Sagar Das portfolio project covering architecture decisions, data flow, component design, animation system, theming, SEO, and deployment pipeline.

---

## Table of Contents

1. [High-Level Architecture](#1-high-level-architecture)
2. [Technology Choices & Why](#2-technology-choices--why)
3. [Folder Structure & Module Responsibilities](#3-folder-structure--module-responsibilities)
4. [Data Architecture](#4-data-architecture)
5. [Component Architecture](#5-component-architecture)
6. [Theming System](#6-theming-system)
7. [Animation System](#7-animation-system)
8. [Routing & Page Structure](#8-routing--page-structure)
9. [Custom Hooks](#9-custom-hooks)
10. [Contact Form Workflow](#10-contact-form-workflow)
11. [SEO & Metadata Pipeline](#11-seo--metadata-pipeline)
12. [Performance Optimisations](#12-performance-optimisations)
13. [Accessibility Architecture](#13-accessibility-architecture)
14. [Build & Deployment Pipeline](#14-build--deployment-pipeline)
15. [Configuration Reference](#15-configuration-reference)

---

## 1. High-Level Architecture

```
Browser
  │
  ▼
Vercel CDN  ──────────────────────────────────────────────┐
  │                                                        │
  ▼                                                        │
Next.js 15 App Router (Static Export)                     │
  │                                                        │
  ├── Server: layout.tsx                                   │
  │     ├── Injects JSON-LD structured data               │
  │     ├── Sets metadata (OG, Twitter, canonical)        │
  │     └── Wraps body in ThemeProvider                   │
  │                                                        │
  └── Server: page.tsx                                     │
        ├── Navbar (client)                               │
        ├── ClientOnlyOverlays (lazy SSR=false)           │
        │     ├── LoadingScreen                           │
        │     └── CommandMenu                             │
        ├── main                                          │
        │     ├── Hero (client)                           │
        │     ├── About (client)                          │
        │     ├── Experience (client)                     │
        │     ├── Skills (client)                         │
        │     ├── Projects (client)                       │
        │     ├── Achievements (client)                   │
        │     ├── Education (client)                      │
        │     └── Contact (client)                        │
        ├── Footer (client)                               │
        └── BackToTop (client)                            │
                                                          │
External Services                                         │
  ├── Formsubmit.co  ←── Contact form POST (AJAX)        │
  └── Google Fonts   ←── Geist Sans + Geist Mono         │
                                                          │
Static Assets (public/)                                   │
  ├── avatar.png                                          │
  ├── resume.pdf                                          │
  └── og-image.png                                        │
```

The site is a **statically pre-rendered single page** — all HTML is generated at build time and served from Vercel's CDN edge. There is no database, no server-side session, and no API routes.

---

## 2. Technology Choices & Why

### Next.js 15 (App Router)
- **Static generation** — the whole site pre-renders to HTML at build time; zero cold-start latency
- **Metadata API** — `export const metadata` and `export const viewport` in `layout.tsx` generates all SEO tags server-side without client JS
- **`next/image`** — automatic WebP conversion, lazy loading, and layout-shift prevention for the profile photo
- **`next/font`** — self-hosts Geist fonts with zero layout shift and optimal caching headers
- **`next/dynamic` with `ssr: false`** — defers `LoadingScreen` and `CommandMenu` out of the critical JS path

### TypeScript
- Strict mode enabled (`"strict": true` in `tsconfig.json`)
- All data models are typed via `src/types/index.ts` — `Experience`, `Project`, `Skill`, `Achievement`, `Education`
- Prevents runtime errors from typos in icon names, category strings, and data shapes

### Tailwind CSS 3
- Utility-first — no separate CSS files per component
- CSS custom properties (`hsl(var(--background))`) bridge Tailwind and the theme system
- `darkMode: ["class"]` — dark mode toggled by adding/removing `.dark` class on `<html>` (controlled by next-themes)
- `safelist` ensures dynamic gradient classes from `data.ts` survive the CSS purge pass

### Framer Motion 11
- All scroll-reveal, stagger, hover, and transition animations in one library
- `whileInView` + `viewport: { once: true }` — triggers animation only on first entry (no re-trigger on scroll back)
- `AnimatePresence` — smooth mount/unmount for mobile menu, command menu overlay, project filter transitions
- `layoutId="activeSection"` — spring-animated active pill that slides between nav items

### next-themes
- Reads `prefers-color-scheme` on first load — default matches OS
- Writes `theme` to `localStorage` so preference survives page reload
- Applies `.dark` class to `<html>` which activates Tailwind's dark mode variant
- `resolvedTheme` (used in ThemeToggle) correctly returns `"light"` or `"dark"` even when stored value is `"system"`

### cmdk
- Powers the `Ctrl+K` command palette
- Provides keyboard navigation, fuzzy search, and `Command.List` / `Command.Item` primitives
- Wrapped in Framer Motion overlay for entrance/exit animation

### Formsubmit.co
- Zero-backend contact form — no account, no API key, no server function
- AJAX endpoint: `https://formsubmit.co/ajax/{email}`
- Returns `{ success: "true" }` on delivery
- First submission requires one-time email activation from Formsubmit

---

## 3. Folder Structure & Module Responsibilities

```
src/
├── app/                    Next.js App Router root
│   ├── layout.tsx          Server component — root HTML shell, fonts, global metadata, JSON-LD
│   ├── page.tsx            Server component — section assembly, imports all feature components
│   ├── globals.css         Tailwind directives, CSS custom properties, keyframe definitions
│   ├── error.tsx           Client component — section error boundary with "Try again"
│   ├── global-error.tsx    Client component — fatal error boundary (replaces entire HTML)
│   ├── sitemap.ts          Returns sitemap.xml structure (static date)
│   └── robots.ts           Returns robots.txt rules
│
├── components/
│   ├── layout/             App chrome — always visible
│   │   ├── Navbar.tsx      Sticky header: logo, nav links, Ctrl+K hint, theme toggle, mobile drawer
│   │   └── Footer.tsx      Bottom bar: logo, social links, copyright
│   │
│   ├── sections/           Page content — one component per scroll section
│   │   ├── Hero.tsx        Full-viewport intro with typing effect and profile photo
│   │   ├── About.tsx       Bio text, stat cards, highlight rows
│   │   ├── Experience.tsx  Vertical timeline of work history
│   │   ├── Skills.tsx      8-category grid of technology tags
│   │   ├── Projects.tsx    Filterable project cards with GitHub/live links
│   │   ├── Achievements.tsx Animated counter cards (LeetCode, CGPA, etc.)
│   │   ├── Education.tsx   Education timeline (NIT Agartala)
│   │   └── Contact.tsx     Form with validation, Formsubmit.co integration, social links
│   │
│   └── shared/             Reusable UI primitives and overlays
│       ├── ThemeProvider.tsx     next-themes provider wrapper
│       ├── ThemeToggle.tsx       Sun/Moon icon button using resolvedTheme
│       ├── SectionWrapper.tsx    Scroll-reveal motion.section + SectionHeader component
│       ├── LoadingScreen.tsx     Full-viewport splash on first load (SSR-excluded)
│       ├── BackToTop.tsx         Fixed-position scroll-to-top FAB
│       ├── CommandMenu.tsx       Ctrl+K spotlight modal (SSR-excluded)
│       └── ClientOnlyOverlays.tsx  SSR-safe dynamic() wrapper for ssr:false components
│
├── hooks/                  Custom React hooks
│   ├── useTypingEffect.ts  State machine for type → pause → delete → cycle
│   └── useScrollSpy.ts     IntersectionObserver-style scroll position → active section ID
│
├── lib/                    Shared utilities and data
│   ├── data.ts             All portfolio content as typed constants
│   ├── utils.ts            cn() = clsx + tailwind-merge
│   └── scroll.ts           scrollToSection(idOrHref) shared utility
│
└── types/
    └── index.ts            TypeScript interfaces: NavItem, Experience, Project, Skill,
                            Achievement, Education
```

---

## 4. Data Architecture

All content is defined once in `src/lib/data.ts` and imported by whichever component needs it. No prop drilling beyond one level.

```
data.ts
  │
  ├── NAV_ITEMS[]        → Navbar, CommandMenu
  ├── TYPING_ROLES[]     → Hero (useTypingEffect)
  ├── EXPERIENCES[]      → Experience section
  ├── PROJECTS[]         → Projects section
  ├── SKILLS[]           → Skills section
  ├── ACHIEVEMENTS[]     → Achievements section
  ├── EDUCATION[]        → Education section
  └── SOCIAL_LINKS{}     → Hero, About, Contact, Footer, CommandMenu
```

**To add a new project**, append an object to `PROJECTS[]`:

```ts
{
  title: "My New Project",
  description: "What it does.",
  tech: ["React", "FastAPI"],
  github: "https://github.com/iamsagar2510/repo",
  live: "https://example.com",          // optional
  category: ["All", "Frontend"],        // must include "All"
  featured: false,
}
```

**To add a new skill category**, append to `SKILLS[]`:

```ts
{
  category: "New Category",
  icon: "Code2",                        // must match ICON_MAP key in Skills.tsx
  items: ["Tool 1", "Tool 2"],
  color: "from-indigo-500 to-blue-500", // add both classes to tailwind.config.ts safelist
}
```

---

## 5. Component Architecture

### Section lifecycle

Every content section follows this pattern:

```
SectionWrapper (motion.section)
  │  whileInView: { opacity: 0→1, y: 40→0 }
  │  viewport: { once: true, margin: "-80px" }
  │
  ├── SectionHeader
  │     ├── subtitle (small caps label)
  │     ├── title (h2 with optional gradient highlight span)
  │     └── accent bar (animated scaleX: 0→1)
  │
  └── section-specific content
```

### Staggered animations

Sections that contain lists (Skills, Projects, Experience, Achievements) use `delay: index * 0.08` on each card so they cascade in left-to-right / top-to-bottom.

### Hero section internals

```
Hero
├── mouse-follow glow         radial-gradient centered on cursor (rAF throttled)
├── background grid           CSS linear-gradient mesh, masked with radial-gradient
├── gradient blobs            Two div elements with blur-3xl + animate-float
├── Text column
│   ├── Badge                 "Open to full-time opportunities"
│   ├── H1                    "Hi, I'm Sagar Das" with gradient span
│   ├── Typing effect         useTypingEffect() → display string + blinking cursor
│   ├── Bio paragraph
│   ├── Location chip
│   ├── CTA buttons           View Projects / Download Resume / Contact Me
│   └── Social icons row
└── Avatar column
    ├── Spinning gradient ring  animate-spin-slow on outer div
    ├── Profile photo           next/image, object-cover object-top
    ├── NIT badge               absolute-positioned below ring
    └── Floating tech chips     JS / Java / K8s — animate-float with staggered delays
```

### Navbar scroll-spy mechanism

```
useScrollSpy(sectionIds)
  │
  │  scroll event → window.scrollY + offset
  │  iterate sectionIds in reverse order
  │  first match where element.offsetTop <= scrollPosition
  │
  └── returns activeSection string
        │
        └── Navbar reads it → adds aria-current + layoutId spring pill
```

---

## 6. Theming System

```
User OS / localStorage
       │
       ▼
next-themes ThemeProvider
  attribute="class"
  defaultTheme="system"
  enableSystem
       │
       ▼
  adds/removes class="dark" on <html>
       │
       ▼
Tailwind darkMode: ["class"]
       │
  .dark .bg-background → reads --background (dark value)
  .bg-background       → reads --background (light value)
       │
       ▼
CSS Custom Properties in globals.css
  :root { --background: 0 0% 100%; ... }   ← light
  .dark  { --background: 224 71.4% 4.1%; } ← dark
```

**Color palette:**

| Token | Light | Dark |
|-------|-------|------|
| `--background` | `hsl(0 0% 100%)` white | `hsl(224 71.4% 4.1%)` near-black |
| `--foreground` | `hsl(224 71.4% 4.1%)` | `hsl(210 20% 98%)` near-white |
| `--primary` | `hsl(237 100% 67%)` indigo | `hsl(237 100% 70%)` lighter indigo |
| `--card` | white | slightly lighter than background |
| `--border` | light gray | dark navy |
| `--muted-foreground` | medium gray | cool light gray |

---

## 7. Animation System

### Framer Motion usage map

| Component | Animation type | API used |
|-----------|---------------|----------|
| All sections | Scroll reveal fade-up | `whileInView`, `viewport` |
| SectionHeader | Scale-in accent bar | `whileInView` with `scaleX` |
| Hero text | Staggered entrance | `variants` with `staggerChildren` |
| Navbar | Slide down on mount | `initial/animate` on `motion.header` |
| Mobile menu | Height expand/collapse | `AnimatePresence` + `height: 0 → auto` |
| Active nav pill | Spring slide | `layoutId="activeSection"` |
| CommandMenu | Scale + fade | `AnimatePresence` + `scale: 0.95→1` |
| Project filter | Fade transition | `AnimatePresence mode="wait"` |
| Skill cards | Hover lift | `whileHover: { y: -4, scale: 1.02 }` |
| Achievements | Viewport counter | `useInView` + `requestAnimationFrame` eased counter |
| Hero avatar ring | Continuous spin | `animate-spin-slow` (8s Tailwind keyframe) |
| Hero blobs | Float | `animate-float` (6s Tailwind keyframe) |
| Floating badges | Translate Y/X | `motion.div` with `animate: { y: [...] }` repeating |
| ThemeToggle | Icon swap | `AnimatePresence mode="wait"` rotate+scale |
| BackToTop | Appear/disappear | `AnimatePresence` y: 20→0 |
| LoadingScreen | Fade out | `AnimatePresence` opacity: 1→0 |

### `prefers-reduced-motion`

`globals.css` applies:

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

This disables all CSS animations. Framer Motion reads this via `window.matchMedia("(prefers-reduced-motion: reduce)")` and automatically skips animations.

---

## 8. Routing & Page Structure

This is a **single-page application** with no client-side routing. Navigation is entirely scroll-based.

```
/ (root)
├── #hero          Hero section
├── #about         About section
├── #experience    Experience timeline
├── #skills        Skills grid
├── #projects      Projects with filter
├── #achievements  Stat counters
├── #education     Education timeline
└── #contact       Contact form

/sitemap.xml       Auto-generated by sitemap.ts
/robots.txt        Auto-generated by robots.ts
```

`scrollToSection(id)` in `src/lib/scroll.ts` is the single shared scroll function used by Navbar, Hero CTAs, and CommandMenu.

---

## 9. Custom Hooks

### `useTypingEffect`

```
State: displayText (string), isDeleting (bool), currentIndex (int)
       │
       ▼
tick() called via setTimeout
  if not deleting:
    if displayText.length < currentText.length → append next char
    else → wait pauseDuration, then set isDeleting=true
  if deleting:
    if displayText.length > 0 → remove last char
    else → isDeleting=false, advance currentIndex
       │
       ▼
Returns: displayText  (rendered with blinking cursor span)
```

Default timings: type 80ms/char, delete 40ms/char, pause 2200ms.

### `useScrollSpy`

```
Input: sectionIds[] (ordered top to bottom), offset=100

On scroll:
  scrollPosition = window.scrollY + offset
  iterate sectionIds in reverse (bottom to top)
  for each id:
    element = document.getElementById(id)
    if element.offsetTop <= scrollPosition → setActiveSection(id), break

Initial state: sectionIds[0] (first section always highlighted at top)

Returns: activeSection (string)
```

---

## 10. Contact Form Workflow

```
User fills form
       │
       ▼
Client-side validation (validate() function)
  - name: required
  - email: required + regex
  - subject: required
  - message: required, min 10 chars
       │
  errors? → display inline errors with role="alert"
       │
  valid → POST to Formsubmit.co
       │
       ▼
fetch("https://formsubmit.co/ajax/dassagar2510@gmail.com", {
  method: "POST",
  headers: { "Content-Type": "application/json", Accept: "application/json" },
  body: JSON.stringify({ name, email, subject, message, _captcha: "false" })
})
       │
  200 OK → show success state (green checkmark, "Message Sent!")
  error  → show error message, allow retry
       │
       ▼
Formsubmit.co → sends email to dassagar2510@gmail.com
```

**First-run activation:** The very first form submission triggers an activation email to the recipient. Click the confirmation link once. All subsequent submissions deliver without friction.

---

## 11. SEO & Metadata Pipeline

### Next.js Metadata API (server-side)

```
layout.tsx
  export const metadata: Metadata = {
    metadataBase: new URL("https://sagardas.dev"),
    title: { default: "...", template: "%s | Sagar Das" },
    description: "...",
    alternates: { canonical: "https://sagardas.dev" },
    openGraph: { type: "website", images: ["/og-image.png"], ... },
    twitter: { card: "summary_large_image", ... },
    robots: { index: true, follow: true, googleBot: {...} },
  }
  export const viewport: Viewport = {
    themeColor: [...],
    width: "device-width",
    initialScale: 1,
  }
```

All tags are injected server-side into `<head>` — no JavaScript needed for crawlers.

### JSON-LD Structured Data

```json
{
  "@context": "https://schema.org",
  "@type": "Person",
  "name": "Sagar Das",
  "url": "https://sagardas.dev",
  "jobTitle": "Software Engineer",
  "alumniOf": {
    "@type": "EducationalOrganization",
    "name": "National Institute of Technology, Agartala"
  },
  "hasOccupation": { "@type": "Occupation", "name": "Software Engineer" },
  "knowsAbout": ["React", "Spring Boot", "FastAPI", "Kubernetes", ...],
  "sameAs": ["LinkedIn URL", "GitHub URL", "LeetCode URL"]
}
```

Injected via `<script type="application/ld+json">` in `<head>`.

### Sitemap & Robots

| File | Output URL | Purpose |
|------|-----------|---------|
| `src/app/sitemap.ts` | `/sitemap.xml` | Tells Google which URLs to crawl |
| `src/app/robots.ts` | `/robots.txt` | Allows all bots, points to sitemap |

---

## 12. Performance Optimisations

### Bundle splitting

| Component | Strategy | Reason |
|-----------|----------|--------|
| `LoadingScreen` | `next/dynamic` `ssr: false` | Not needed for initial HTML; deferred after hydration |
| `CommandMenu` | `next/dynamic` `ssr: false` | Large dependency (cmdk); only needed on Ctrl+K |
| Both wrapped in | `ClientOnlyOverlays.tsx` | `ssr: false` only allowed in Client Components |

### Image optimisation

`next/image` on the profile photo:
- Auto-converts to WebP
- Generates srcset for multiple viewport widths
- `priority` flag → preloads above-the-fold image
- `sizes` prop → correct srcset selection on all breakpoints
- Prevents layout shift (dimensions known at render time)

### Mouse-move throttling

```
mousemove event
     │
     └── rafRef.current exists? → skip (already queued)
           │
           └── requestAnimationFrame(() => {
                 setMousePos(...)
                 rafRef.current = null
               })
```

Limits state updates to ~60fps maximum, eliminating per-pixel React re-renders.

### CSS purging

Tailwind scans `src/**` and removes unused classes from the final CSS bundle. `tailwind.config.ts` includes `./src/lib/**/*.{js,ts}` so dynamic gradient classes in `data.ts` are retained. The `safelist` provides an explicit whitelist as a backup.

### Font loading

`next/font/google` downloads Geist at build time, serves it from the same origin, and injects `font-display: swap`. No third-party font request at runtime.

---

## 13. Accessibility Architecture

| Feature | Implementation |
|---------|---------------|
| Skip link | `<a href="#about">Skip to main content</a>` — visible on focus, `sr-only` otherwise |
| Landmark roles | `<main id="main-content">`, `<nav aria-label="Main navigation">`, `<header>`, `<footer>` |
| Active nav | `aria-current="true"` on current section button |
| Mobile menu | `aria-expanded`, `aria-controls` on toggle button; `role="navigation"` on drawer |
| Form labels | All inputs have `<label htmlFor="...">` matching `id` on the input |
| Form errors | `role="alert"` on error paragraphs; `aria-describedby` linking input to its error |
| Filter buttons | `aria-pressed={isActive}` on each filter toggle |
| Project links | `aria-label="Source code for {title}"` / `aria-label="Live demo for {title}"` |
| Loading screen | `role="status"` + `aria-live="polite"` |
| Command menu | `role="dialog"` + `aria-modal="true"` + `aria-label` |
| Icon buttons | `aria-label` on all icon-only buttons (theme toggle, mobile menu, social links) |
| Reduced motion | `@media (prefers-reduced-motion: reduce)` disables all CSS animations |
| Image alt text | `alt="Sagar Das"` on profile photo |
| Decorative icons | `aria-hidden="true"` on purely decorative Lucide icons |

---

## 14. Build & Deployment Pipeline

### Local development

```
npm run dev
  │
  └── next dev
        ├── Starts webpack dev server on :3000
        ├── Hot Module Replacement (HMR) for all changes
        └── TypeScript type-checking in background
```

### Production build

```
npm run build
  │
  └── next build
        ├── TypeScript compilation (tsc --noEmit)
        ├── ESLint lint pass
        ├── Tailwind CSS purge + minification
        ├── JavaScript bundling + code splitting + minification
        ├── Static HTML generation for all routes
        ├── next/image optimisation setup
        └── Output: .next/
```

### Vercel deployment

```
git push (or Vercel CLI: vercel --prod)
  │
  └── Vercel detects Next.js framework via vercel.json
        ├── Runs: npm install
        ├── Runs: npm run build
        ├── Serves static pages from CDN edge
        ├── Serves optimised images from edge cache
        └── Automatic HTTPS + custom domain support
```

`vercel.json` config:

```json
{
  "framework": "nextjs",
  "buildCommand": "npm run build",
  "outputDirectory": ".next",
  "installCommand": "npm install"
}
```

---

## 15. Configuration Reference

### `next.config.ts`

```ts
const nextConfig = {
  images: {
    remotePatterns: [],   // all images are local (public/)
  },
};
```

### `tailwind.config.ts` key sections

```ts
darkMode: ["class"]              // toggled by .dark on <html>
content: ["src/**"]              // scans all src files including data.ts
safelist: [...]                  // ensures dynamic gradient classes survive purge
theme.extend.colors              // maps Tailwind color names to CSS custom properties
theme.extend.animation           // float, pulse-glow, spin-slow, typing-cursor, etc.
plugins: [tailwindcss-animate]   // provides accordion animations
```

### `tsconfig.json` key settings

```json
"strict": true                   // full TypeScript strictness
"moduleResolution": "bundler"    // Next.js 15 recommended
"paths": { "@/*": ["./src/*"] }  // path alias for clean imports
"target": "ES2020"               // modern browser baseline
```

### Environment variables

No environment variables are required. The application is fully static.

If you want to extract the contact email to an environment variable:

1. Add `NEXT_PUBLIC_CONTACT_EMAIL=dassagar2510@gmail.com` to `.env.local`
2. Replace the hardcoded email in `Contact.tsx` with `process.env.NEXT_PUBLIC_CONTACT_EMAIL`

---

*Last updated: June 2026*
