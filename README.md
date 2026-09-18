# Chandan Mahapatra — Portfolio

A handcrafted engineering portfolio built with **React 19**, **TanStack Start**, and **Framer Motion**. Designed with editorial typography, OKLCH color science, and platform-adaptive materials.

**[chandanmahapatra.com](https://chandanmahapatra.com)**

---

## Architecture

```
src/
├── assets/Images/          # Project screenshots, portrait photo, signature
├── components/
│   ├── portfolio/          # Domain components (Hero, Work, Skills, About, etc.)
│   │   ├── data.ts         # Single source of truth — all project/profile data
│   │   ├── media.ts        # Centralized Vite image imports
│   │   └── motion/         # Motion primitives
│   ├── ui/                 # Shared primitives (Reveal, SectionMark, etc.)
│   └── ThemeProvider.tsx   # SSR-safe two-phase theme management
├── hooks/                  # usePlatformDetect (iOS/macOS/Windows/Android)
├── lib/                    # Motion utilities, easing curves, scroll hooks
├── routes/
│   ├── __root.tsx          # HTML shell, fonts, JSON-LD, theme script
│   ├── index.tsx           # Home — Intro → Hero → Work → Skills → About → etc.
│   └── work.$slug.tsx      # Dynamic case study pages
├── server/                 # Server actions (contact form via Resend)
└── styles.css              # Design system — OKLCH tokens, utilities, keyframes
```

## Technology Stack

| Layer | Technology |
|-------|-----------|
| Framework | [TanStack Start](https://tanstack.com/start) (React 19 + SSR) |
| Styling | [Tailwind CSS v4](https://tailwindcss.com) + vanilla CSS custom properties |
| Animation | [Framer Motion](https://www.framer.com/motion/) |
| Smooth Scroll | [Lenis](https://lenis.darkroom.engineering/) |
| Icons | [Lucide React](https://lucide.dev) |
| Email | [Resend](https://resend.com) |
| Validation | [Zod](https://zod.dev) |
| Deploy | [Vercel](https://vercel.com) (Edge Network) |
| Build | [Vite 8](https://vite.dev) + [Nitro](https://nitro.unjs.io) |

## Features

### Design System
- **OKLCH color science** — perceptually uniform, theme-aware tokens
- **Two themes** — warm dark (default) + editorial cream light
- **Platform-adaptive glass** — iOS liquid glass, macOS vibrancy, Windows Mica, Android Material You
- **Film grain overlay** — SVG fractal noise for tactile depth
- **450ms luxury theme transitions** with smooth OKLCH interpolation

### Typography
- **Fraunces** — editorial display face with optical sizing
- **Inter Tight** — body text, engineered for UI density
- **JetBrains Mono** — code and technical labels
- Responsive fluid type via `clamp()` functions

### Motion
- **Cinematic intro** — 3-scene dissolve sequence with skip handler
- **Solar system skills** — CSS orbital animations with Kepler-inspired speed ratios
- **Spring-physics navigation** — Framer Motion `layoutId` liquid pill
- **Scroll reveals** — intersection-triggered entry animations
- **Cursor parallax** — hero portrait follows mouse with spring damping
- **Reduced motion** — full `prefers-reduced-motion` support

### Engineering
- **SSR-safe hydration** — two-phase theme initialization eliminates mismatch warnings
- **Zero TypeScript errors** — strict mode compilation
- **Server actions** — Zod-validated contact form with Resend integration
- **Lazy loading** — images use `loading="lazy"` + skeleton states
- **Command palette** — Cmd+K quick navigation

### SEO & Metadata
- JSON-LD structured data (Person + WebSite schemas)
- OpenGraph + Twitter Card meta tags on every route
- Canonical URLs, sitemap.xml, robots.txt, humans.txt
- Web manifest for PWA-like installation

### Security
- Content Security Policy (CSP)
- HSTS with preload (2-year max-age)
- X-Frame-Options: DENY
- Referrer-Policy: strict-origin-when-cross-origin
- Permissions-Policy (camera, microphone, geolocation disabled)

## Performance

- Vite code splitting with dynamic imports
- Hashed asset filenames with immutable cache headers
- Google Fonts preloaded as stylesheets
- Minimal JavaScript — no heavy charting libraries on the main page
- `will-change` hints on animated elements for GPU compositing

## Accessibility

- WCAG AA color contrast across both themes
- Full keyboard navigation with visible focus indicators
- Semantic HTML5 with proper heading hierarchy
- ARIA labels on all interactive elements
- `prefers-reduced-motion` respected globally
- Touch targets ≥ 44px on mobile

## Development

### Prerequisites
- Node.js 18+
- npm 9+

### Setup

```bash
git clone https://github.com/im-chandanmahapatra/portfolio-v2.git
cd portfolio-v2
npm install
cp .env.example .env    # Add your Resend API key
npm run dev             # http://localhost:3000
```

### Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Production build |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |
| `npm run format` | Format with Prettier |

### Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `RESEND_API_KEY` | Yes | API key from [resend.com](https://resend.com/api-keys) for contact form |

## Deployment

This project is configured for **Vercel** deployment:

1. Connect the GitHub repository to Vercel
2. Set `RESEND_API_KEY` in Vercel environment variables
3. Deploy — Vercel auto-detects TanStack Start + Nitro

The `vercel.json` includes security headers, cache policies, and URL cleanup.

## License

This is a personal portfolio. The code structure and design system are open for learning and reference. Project content and personal assets remain property of Chandan Mahapatra.

---

Built with care in Odisha, India.