### Travel App – Landing Page

A modern, responsive travel landing page built with Next.js, React, and Tailwind CSS. It showcases destinations, features, and calls-to-action with smooth scroll-reveal animations.

## Features
- **Hero section**: headline, rating stars, and primary CTAs.
- **Auto-rotating Camp slider**: simple carousel highlighting locations and social proof.
- **Guide section**: large image card with an overlay info widget.
- **Features grid**: key product features with icons and copy.
- **Get the App CTA**: dual buttons for iOS and Android with device imagery.
- **Responsive & accessible UI**: built on Tailwind CSS v4 utilities and semantic markup.
- **Scroll-reveal animations**: sections float in as they enter the viewport via an IntersectionObserver.

## Tech Stack
- **Next.js 15** (App Router)
- **React 19**
- **Tailwind CSS v4** with `@theme` design tokens in `app/globals.css`
- **TypeScript**

## Project Structure
```
app/
  layout.tsx        # Root layout, global styles
  page.tsx          # Home page composition
  globals.css       # Tailwind setup + design tokens + utilities
components/
  Navbar.tsx, Footer.tsx, MobileMenu.tsx
  Hero.tsx          # Landing hero with CTAs
  Camp.tsx          # Auto-rotating slider and quote card
  Guide.tsx         # Large media section with overlay card
  Features.tsx      # Features grid + device image
  GetApp.tsx        # Download CTA with buttons
  Button.tsx        # Reusable button
  Reveal.tsx        # Scroll-reveal wrapper (IntersectionObserver)
constants/
  index.ts          # Static data (e.g., features list, people avatars)
public/             # Images and SVG assets
```

## Getting Started
1) Install dependencies
```bash
npm install
```

2) Run the development server
```bash
npm run dev
```
Open `http://localhost:3000` to view the app.

3) Build and start production
```bash
npm run build
npm start
```

4) Lint
```bash
npm run lint
```

## Key Components & Behavior
### Hero (`components/Hero.tsx`)
- Headline, supporting copy, star ratings, and two buttons (`Button` component).
- Decorative map background via `.hero-map` class in `globals.css`.

### Camp (`components/Camp.tsx`)
- Simple in-memory slide deck rotates every 5 seconds.
- Dots allow manual navigation.
- Quote card overlays the slider on large screens.

### Guide (`components/Guide.tsx`)
- Full-width image with rounded corners and an absolute overlay info card.

### Features (`components/Features.tsx`)
- Two-column layout: device image on the left, features list on the right.
- Device image positioning handled by `.feature-phone` in `globals.css`.

### GetApp (`components/GetApp.tsx`)
- CTA container with patterned background, two download buttons, and device image.

### Buttons (`components/Button.tsx`)
- Variants: `btn-dark-green`, `btn_white`, and `btn_green` (Tailwind utilities in `globals.css`).

## Scroll-Reveal Animations
The app uses a reusable `Reveal` component to animate blocks when they enter the viewport.

Files:
- `components/Reveal.tsx`: wraps content and observes it with `IntersectionObserver`.
- `app/globals.css`: defines `.reveal-container`, `.reveal-out`, and `.reveal-in` classes.

Usage:
```tsx
import Reveal from '@/components/Reveal'

export default function Example() {
  return (
    <Reveal className="your-classes">
      <div>Content that floats in on scroll</div>
    </Reveal>
  )
}
```

Customization:
- Trigger sensitivity: pass `threshold` (number or array) and `rootMargin` to `Reveal`.
- One-time vs repeat: set `once={false}` to allow hide/show on enter/leave.
- Timing/feel: tweak the transition curve/duration in `.reveal-in` inside `globals.css`.

Example props:
```tsx
<Reveal once rootMargin="0px 0px -10% 0px" threshold={0.1}>
  ...
</Reveal>
```

## Styling & Utilities
- Tailwind utilities are used throughout; custom utility classes live in `app/globals.css`.
- Notable classes:
  - `.hero-map`, `.feature-phone`, `.get-app`, `.get-app-bg`
  - Button variants: `.btn-dark-green`, `.btn_white`, `.btn_green`
  - Typography scales: `.bold-*` and `.regular-*` families

## Assets
All static images and icons live in `public/` and are referenced with Next.js `Image` for optimization.

## Notes & Tips
- If a positioned image overlaps adjacent content, ensure its container is `relative` (e.g., wrap image in a `relative` parent or set z-index appropriately). In `Features`, the left image may require a `relative` container or z-index tuning.
- You can wrap additional blocks with `Reveal` for consistent animations.

## License
MIT – feel free to use and modify.
