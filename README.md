<div align="center">
  <h1>MyMetaAds</h1>
  <p>
    <strong>A premium landing page template for Meta Ads agencies & freelancers</strong>
  </p>
  <p>
    <a href="https://mymetaads.vercel.app">Live Demo →</a>
  </p>
  <p>
    <img src="https://img.shields.io/badge/React-19-61DAFB?logo=react" alt="React 19">
    <img src="https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript" alt="TypeScript">
    <img src="https://img.shields.io/badge/Vite-8-646CFF?logo=vite" alt="Vite 8">
    <img src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss" alt="Tailwind CSS v4">
    <img src="https://img.shields.io/badge/Three.js-r184-000000?logo=threedotjs" alt="Three.js">
    <img src="https://img.shields.io/badge/license-MIT-blue" alt="MIT License">
  </p>
</div>

---

**MyMetaAds** is a free, open-source landing page template built for advertising agencies, freelancers, and marketers who need a stunning online presence. It combines immersive 3D visuals, scroll-driven storytelling, and a polished dark/light theme — all ready to deploy in minutes.

Built with **React 19**, **TypeScript**, **Vite 8**, **Three.js**, **Tailwind CSS v4**, **Framer Motion**, and **GSAP**.

## Features

- **Immersive 3D Hero** — Interactive Three.js canvas with floating panels, particle fields, and scroll-responsive geometry
- **Scroll-Driven Storytelling** — 500vh narrative section with animated phone mockups that change as you scroll
- **Dark / Light Theme** — Toggle between modes with persisted preference and 63 CSS custom properties
- **Animated Counters** — Scroll-triggered number animations (ROAS, revenue, leads)
- **Testimonial Carousels** — Dual infinite horizontal carousels with client cards
- **Blog / News System** — Full article listing and detail pages with categorized content
- **Responsive Design** — Mobile-aware layout with adaptive 3D rendering
- **Interactive Effects** — Magnetic buttons, glassmorphism cards, scratch-glow cursor trail, parallax headers
- **Performance Optimized** — Lazy loading, adaptive DPR, and GPU-friendly rendering

## Tech Stack

| Category | Technologies |
|---|---|
| **Framework** | React 19, TypeScript 6 |
| **Build** | Vite 8 |
| **Styling** | Tailwind CSS v4 |
| **Animation** | Framer Motion 12, GSAP 3, Lenis |
| **3D Graphics** | Three.js, React Three Fiber, Drei |
| **State** | Zustand |
| **Routing** | React Router DOM 7 |
| **Linting** | ESLint 10 |

## Getting Started

```bash
# Clone the repo
git clone https://github.com/<your-username>/mymetaads.git

# Install dependencies
cd mymetaads
npm install

# Start dev server
npm run dev

# Build for production
npm run build
```

## Project Structure

```
src/
├── components/     # UI components grouped by section
│   ├── hero/       # Hero + 3D canvas
│   ├── about/      # About section with stats
│   ├── process/    # 5-step methodology
│   ├── results/    # KPI metrics
│   ├── testimonials/ # Client carousels
│   ├── contact/    # Contact form
│   ├── insights/   # Blog/news section
│   ├── scroll-story/ # Scroll-driven phone demo
│   ├── effects/    # Visual effects
│   ├── layout/     # Navbar, Footer, ScrollProgress
│   └── ui/         # Reusable primitives (GlassCard, MagneticButton, etc.)
├── context/        # ThemeContext, ScrollContext
├── data/           # Blog/news content
├── hooks/          # Custom React hooks
├── pages/          # Route pages (Home, News, NewsDetail)
├── store/          # Zustand stores
└── utils/          # Constants, helpers
```

## Customization

All text content, stats, and links are centralized in easy-to-edit files:

- **`src/utils/constants.ts`** — Site copy, navigation links, stats, testimonials, process steps
- **`src/data/news.ts`** — Blog articles
- **`src/index.css`** — Theme colors (63 CSS custom properties for dark & light modes)
- **`public/`** — SVGs and favicon

Swap out the logo, update the copy, change the colors, and you're ready to go.

## Deployment

```bash
npm run build   # outputs to dist/
```

Deploy the `dist/` folder to any static host:

- [Vercel](https://vercel.com)
- [Netlify](https://netlify.com)
- [Cloudflare Pages](https://pages.cloudflare.com)
- GitHub Pages

## License

[MIT](LICENSE) — free for personal and commercial use.
