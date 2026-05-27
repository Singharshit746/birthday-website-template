# Celebration Template

A reusable celebration website template built with React, TypeScript, Vite, Tailwind CSS, and Framer Motion.

Use it for birthdays, anniversaries, milestones, or any personal event page.

## Features

- Animated hero, sections, and transitions
- Editable text content in one place
- Optional background music toggle
- Mobile-friendly responsive layout
- Ready for static deployment (including Firebase Hosting)

## Requirements

- Node.js 18+ (Node.js 20+ recommended)
- npm 9+

## Getting Started

```bash
npm install
npm run dev
```

Open the local URL shown by Vite (usually `http://localhost:5173`).

## Available Scripts

- `npm run dev` - start local dev server
- `npm run build` - type-check and build production files
- `npm run preview` - preview production build locally
- `npm run lint` - run ESLint
- `npm run format` - format source files with Prettier

## How To Edit The Template

### 1) Update all celebration text

Edit `src/data/content.ts`:

- `RECIPIENT_NAME` - name shown in hero section
- `HERO_SUBLINE` - top intro message
- `REASONS` - reason cards with emoji
- `FUTURE_ADVENTURES` - future plans section
- `COMPLIMENTS` - rotating compliment text
- `LETTER` - final long-form message

### 2) Add music

This template expects a track at:

- `public/music/lofi.mp3`

You can replace it with your own file (same name/path), or update the path in `src/components/MusicToggle.tsx`.

### 3) Add photos

The gallery currently uses placeholders in `src/components/PolaroidGallery.tsx`.

You can:

- replace placeholders with real `<img>` tags, or
- load images from `public/photos/` and map over them

### 4) Page metadata and browser title

Edit `index.html`:

- `<title>` for browser tab title
- `<meta name="description">` for SEO/share description

## Build For Production

```bash
npm run build
```

Production output is generated in `dist/`.

## Deploy To Firebase Hosting (Optional)

`firebase.json` is already configured for SPA rewrites.

```bash
npm run build
firebase deploy
```

## Project Structure

- `src/data/content.ts` - main editable content
- `src/components/` - UI sections and effects
- `public/` - static assets (music/images/icons)
- `index.html` - metadata and root document
- `firebase.json` - Firebase hosting config
