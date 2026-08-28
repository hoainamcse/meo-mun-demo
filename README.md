# Mèo Mun — Meow Lab Studio

A responsive brand case study for Mèo Mun, a cat café in Đà Lạt. The original static HTML, CSS, and JavaScript experience has been rebuilt with Next.js and reusable React components.

## Tech stack

- Next.js 16 with the App Router
- React 19
- CSS Modules and global CSS
- `next/font` for optimized typography

## Getting started

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available scripts

- `npm run dev` — start the development server
- `npm run build` — create a production build
- `npm run start` — serve the production build

## Project structure

```text
app/
  globals.css        Global styles and design tokens
  layout.js          Root layout, fonts, and metadata
  page.js            Home page
components/
  CaseStudy.js       Case study composition
  CaseStudy.module.css
  case-study/        Focused sections, artwork, and interactions
```

The interface includes a responsive mobile menu, scroll-reveal animations, interactive artwork galleries, clipboard support, and reduced-motion accommodations.
