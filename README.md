# CHRONOS — Precision Beyond Time

A luxury Swiss watch company landing page built with **Next.js 13**, **Framer Motion**, and **Tailwind CSS**. Features a fully animated 3D watch face with a real-time live clock, immersive parallax hero, and a complete multi-section marketing site.

---

![CHRONOS Hero](./public/screenshots/hero.png)

---

## Full Page Preview

![CHRONOS Full Page](./public/screenshots/full-page.png)

---

## Features

- **Live 3D Watch Face** — SVG-based watch with real-time ticking clock hands, gold bezel, leather strap, and metal lugs
- **Mouse-parallax Hero** — The hero watch tilts in 3D following the cursor
- **Framer Motion Animations** — Scroll-triggered reveals, hover effects, marquee strip
- **Luxury Dark Design** — Deep charcoal background with gold gradient accents
- **Cormorant Garamond + Montserrat** — Serif/sans-serif pairing for editorial luxury feel
- **Fully Responsive** — Works across mobile, tablet, and desktop
- **Multi-section Layout:**
  - Hero with live watch + CTA
  - Scrolling marquee (SWISS MADE, HAUTE HORLOGERIE, etc.)
  - Collection (3 watch cards with hover 3D effect)
  - Craft & features grid
  - Heritage timeline (1872–2024)
  - CTA / acquisition section
  - Footer with social links

---

## Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| [Next.js](https://nextjs.org/) | 13.5.6 | React framework (App Router) |
| [Framer Motion](https://www.framer.com/motion/) | 11 | Animations & 3D transforms |
| [Tailwind CSS](https://tailwindcss.com/) | 3.4 | Utility-first styling |
| [TypeScript](https://www.typescriptlang.org/) | 5 | Type safety |
| React | 18 | UI library |

---

## Getting Started

```bash
# 1. Install dependencies (run in Git Bash)
npm install

# 2. Start the development server (run in Git Bash)
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Project Structure

```
Exceptionally_Ordinary/
├── app/
│   ├── globals.css       # Global styles, fonts, animations
│   ├── layout.tsx        # Root layout & metadata
│   └── page.tsx          # Full landing page (all components)
├── public/
│   └── screenshots/      # Preview images
├── next.config.mjs       # Next.js config
├── tailwind.config.ts    # Tailwind config
├── postcss.config.js     # PostCSS config (Tailwind processing)
└── tsconfig.json         # TypeScript config
```

---

## Design System

| Token | Value |
|---|---|
| Primary Gold | `#C9A84C` |
| Gold Light | `#F0D060` |
| Background | `#0C0B09` |
| Text | `#F0ECE4` |
| Heading Font | Cormorant Garamond (serif) |
| Body Font | Montserrat (sans-serif) |

---

## License

MIT — free to use and modify.
