# Krea AI

Modern Next.js app that recreates a Krea-like landing experience with a hero carousel, responsive grid of tools, a theme toggle (light/dark) powered by next-themes, and Tailwind CSS styling.

## Tech Stack

- Next.js App Router (TypeScript)
- Tailwind CSS
- next-themes for dark mode
- framer-motion for subtle animations
- lucide-react icons

## Features

- Responsive navbar with mobile menu
- Hero carousel with animated slides and CTA
- Generate section with responsive, animated grid
- Light/Dark theme toggle with system preference support

## Getting Started

1) Install dependencies

```bash
npm install
```

2) Run the dev server

```bash
npm run dev
```

3) Open the app

Visit http://localhost:3000

## Project Structure

- `app/layout.tsx` — Root layout; wraps content with ThemeProvider and base light/dark classes on `body`.
- `app/page.tsx` — Home page that composes the main components.
- `app/globals.css` — Global styles; uses Tailwind and defines CSS vars that respond to `.dark`.
- `src/components/Navbar.tsx` — Sticky, responsive navbar with mobile menu and ThemeToggle.
- `src/components/HeroCarousel.tsx` — Animated hero with responsive heights and typography.
- `src/components/GenerateSection.tsx` — Responsive grid of tool cards with auto-cycling pages.
- `src/components/Footer.tsx` — Footer section.
- `src/components/theme-provider.tsx` — Wrapper around next-themes ThemeProvider.
- `src/components/ui/*` — Small UI pieces (Button, Avatar, ThemeToggle, etc.).

## Dark Mode Setup

We use next-themes with `attribute="class"`:

- Provider: `src/components/theme-provider.tsx`
- Usage: Wrapped in `app/layout.tsx`
- Tailwind: `darkMode: 'class'` in `tailwind.config.js`
- Global CSS: selectors use `.dark` (not `[data-theme="dark"]`).

Toggling is handled by `src/components/ui/ThemeToggle.tsx` using `resolvedTheme` to ensure correct behavior when the default is `system`.

## Tailwind Configuration

`tailwind.config.js` includes both `src/**` and root `app/**` in `content` globs:

```js
content: [
  './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
  './src/components/**/*.{js,ts,jsx,tsx,mdx}',
  './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  './app/**/*.{js,ts,jsx,tsx,mdx}',
]
```

If you change content paths, restart the dev server so Tailwind picks up changes.

## Scripts

```bash
npm run dev       # start development server
npm run build     # build production bundle
npm run start     # start production server
```

## Path Aliases

Configured in `tsconfig.json`:

```json
{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["src/*"]
    }
  }
}
```

This allows imports like `import { Navbar } from '@/components/Navbar'`.

## Assets Note

For hero images, use direct image URLs that can be fetched by the browser (e.g., Unsplash `images.unsplash.com` links). Linking to an Unsplash page URL (e.g., `https://unsplash.com/photos/...`) will not render an image background.

## Troubleshooting

- Dark mode toggle does nothing
  - Ensure `ThemeProvider` is used in `app/layout.tsx` and `attribute="class"` is set.
  - Confirm `app/globals.css` uses `.dark` selectors and not `[data-theme="dark"]`.
  - Verify `tailwind.config.js` contains the `app/**` and `src/**` content globs.
  - Restart the dev server after updating Tailwind config.

- Styles not updating
  - Stop and restart `npm run dev`. Tailwind needs a restart after changes to `content` globs.

## License

This project is for educational/demo purposes and is not affiliated with Krea.
