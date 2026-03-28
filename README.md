# Space Voyages

[![Vite](https://img.shields.io/badge/Vite-5.x-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![React](https://img.shields.io/badge/React-18.x-20232A?logo=react&logoColor=61DAFB)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.x-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Vercel](https://img.shields.io/badge/Deployment-Vercel-black?logo=vercel)](https://vercel.com/)

A cinematic single-page space travel experience built with React, TypeScript, Vite, and Tailwind CSS.

## Overview

Space Voyages presents a premium sci-fi landing experience with immersive motion, mission cards, booking flows, and a glassmorphism visual style designed for desktop and mobile.

## Features

- Motion-rich hero and section transitions using Framer Motion
- Interactive mission cards with filters, seat progress, and modal details
- Booking flow integration for voyages and waitlists
- Responsive navigation with animated mobile overlay menu
- Atmospheric background video, starfield layers, and UI shimmer effects
- Componentized architecture (feature components + reusable UI primitives)

## Typography

The project uses a deliberate font pairing:

- `Termina Test` (local OTF via `@font-face`) for headings and hero display text
- `Poppins` (Google Fonts) for body copy and UI labels
- `Instrument Serif` as a secondary display fallback

Font files are sourced from:

- `font/termina-test/TerminaTest-Regular.otf`
- `font/termina-test/TerminaTest-Demi.otf`
- `font/termina-test/TerminaTest-Bold.otf`

## Tech Stack

- React 18 + TypeScript
- Vite 5
- Tailwind CSS + shadcn/ui patterns
- Framer Motion
- Vitest + Testing Library

## Getting Started

### Prerequisites

- Node.js 18+
- npm 9+

### Install

```bash
npm install
```

### Run in development

```bash
npm run dev
```

### Build for production

```bash
npm run build
```

### Preview production build

```bash
npm run preview
```

### Run tests

```bash
npm run test
```

## Project Structure

```text
src/
  components/
  pages/
  assets/
font/
  termina-test/
assets/
```

## Preview

### Mission imagery

![Mars voyage](./src/assets/voyage-mars.jpg)
![Europa voyage](./src/assets/voyage-europa.jpg)

### Footer art

![Footer art](./assets/footer.png)

## Deployment

The app is configured for Vercel deployment. Production builds are generated with `vite build` and published as a static site.

## License

For personal and portfolio use unless otherwise specified by asset licenses.
