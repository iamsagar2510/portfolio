# Sagar Das — Personal Portfolio

A modern, fully responsive personal portfolio website built with **Next.js 15**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**. Designed with an Apple + Linear + Stripe aesthetic — dark/light theme, smooth animations, SEO-optimised, and deploy-ready for Vercel.

---

## Live Preview

> Deploy to Vercel and update this URL.

---

## Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Production build
npm run build

# Start production server
npm start

# Lint
npm run lint
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript 5 |
| Styling | Tailwind CSS 3 |
| Animations | Framer Motion 11 |
| Icons | Lucide React |
| Theming | next-themes |
| Command Palette | cmdk |
| Utilities | clsx + tailwind-merge |
| Font | Geist Sans + Geist Mono (Google Fonts) |
| Deployment | Vercel |

---

## Project Structure

```
Portfolio/
├── public/
│   ├── avatar.png          # Profile photo
│   ├── resume.pdf          # Downloadable resume — replace with your actual file
│   └── og-image.png        # Open Graph image for social sharing — create and add
│
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout: ThemeProvider, fonts, metadata, JSON-LD
│   │   ├── page.tsx            # Assembles all sections
│   │   ├── globals.css         # CSS variables, Tailwind base, keyframes
│   │   ├── error.tsx           # Section-level error boundary
│   │   ├── global-error.tsx    # App-level fatal error boundary
│   │   ├── sitemap.ts          # Auto-generated sitemap.xml
│   │   └── robots.ts           # Auto-generated robots.txt
│   │
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.tsx      # Sticky navbar: scroll-spy, theme toggle, mobile menu
│   │   │   └── Footer.tsx      # Footer with social links
│   │   │
│   │   ├── sections/
│   │   │   ├── Hero.tsx        # Typing effect, mouse-glow, CTA buttons, avatar
│   │   │   ├── About.tsx       # Bio, quick stats, highlights
│   │   │   ├── Experience.tsx  # Timeline: Amdocs, NIC Tripura
│   │   │   ├── Skills.tsx      # Animated category cards with icons
│   │   │   ├── Projects.tsx    # Filterable project cards with links
│   │   │   ├── Achievements.tsx# Animated stat counters
│   │   │   ├── Education.tsx   # Education timeline
│   │   │   └── Contact.tsx     # Contact form (Formsubmit.co) + social links
│   │   │
│   │   └── shared/
│   │       ├── ThemeProvider.tsx       # next-themes wrapper
│   │       ├── ThemeToggle.tsx         # Sun/Moon toggle button
│   │       ├── SectionWrapper.tsx      # Scroll-reveal HOC + SectionHeader
│   │       ├── LoadingScreen.tsx       # Animated splash screen (lazy-loaded)
│   │       ├── BackToTop.tsx           # Floating back-to-top button
│   │       ├── CommandMenu.tsx         # Ctrl+K spotlight (lazy-loaded)
│   │       └── ClientOnlyOverlays.tsx  # SSR-safe wrapper for lazy client components
│   │
│   ├── hooks/
│   │   ├── useTypingEffect.ts  # Typewriter cycling through role titles
│   │   └── useScrollSpy.ts     # Highlights active nav section on scroll
│   │
│   ├── lib/
│   │   ├── data.ts             # All portfolio content — single source of truth
│   │   ├── utils.ts            # cn() class merge helper
│   │   └── scroll.ts           # Shared scrollToSection() utility
│   │
│   └── types/
│       └── index.ts            # TypeScript interfaces for all data models
│
├── tailwind.config.ts      # Design tokens, animations, safelist
├── next.config.ts          # Next.js config (image domains, etc.)
├── tsconfig.json           # TypeScript compiler config
├── postcss.config.mjs      # PostCSS (Tailwind + Autoprefixer)
├── vercel.json             # Vercel deployment config
└── package.json
```

---

## Updating Portfolio Content

All content lives in **one file**: `src/lib/data.ts`.

| Export | What it controls |
|--------|-----------------|
| `NAV_ITEMS` | Navbar links |
| `TYPING_ROLES` | Hero typing effect strings |
| `EXPERIENCES` | Work experience timeline |
| `PROJECTS` | Project cards |
| `SKILLS` | Skill category cards |
| `ACHIEVEMENTS` | Stat counter cards |
| `EDUCATION` | Education timeline |
| `SOCIAL_LINKS` | All social/contact links (email, phone, GitHub, LinkedIn, LeetCode) |

---

## Replacing the Resume

Replace `public/resume.pdf` with your actual PDF file — the filename must stay `resume.pdf`.

---

## Contact Form

The contact form uses [Formsubmit.co](https://formsubmit.co) — free, no signup required.

- Submissions are sent to `dassagar2510@gmail.com`
- **First submission** triggers an activation email from Formsubmit — click the confirmation link once to enable delivery
- After activation, all future messages arrive directly in your inbox

To change the recipient email, update this line in `src/components/sections/Contact.tsx`:

```ts
const res = await fetch("https://formsubmit.co/ajax/YOUR_EMAIL_HERE", {
```

---

## Theme System

| Setting | Value |
|---------|-------|
| Default | System preference (`prefers-color-scheme`) |
| Persistence | `localStorage` via next-themes |
| Toggle | Sun/Moon button in navbar (top-right) |
| Transition | Smooth CSS variable swap |

Light and dark CSS variables are defined in `src/app/globals.css` under `:root` (light) and `.dark` (dark).

---

## Deployment — Vercel

```bash
# Option 1: Vercel CLI
npm i -g vercel
vercel

# Option 2: GitHub integration
# Push to GitHub → Import in vercel.com → Auto-deploy on every push
```

`vercel.json` is already configured. No environment variables are required.

---

## Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `Ctrl + K` | Open command palette |
| `Esc` | Close command palette |
| `↑ / ↓` | Navigate command menu items |
| `Enter` | Execute selected command |
| `Tab` | Skip to main content (accessibility) |

---

## Accessibility

- WCAG 2.1 AA targeted
- Skip-to-main-content link (keyboard users)
- All interactive elements have accessible labels
- Form inputs linked to labels via `htmlFor`/`id`
- `aria-pressed` on filter toggle buttons
- `aria-expanded` + `aria-controls` on mobile menu
- `aria-live="polite"` on loading screen
- `prefers-reduced-motion` — all animations disabled when user opts out
- Semantic HTML (`<main>`, `<nav>`, `<header>`, `<footer>`, `<section>`)
