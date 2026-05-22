# Praava Legal Assignment - Floating Hero Section

This project recreates the "Legal Work Platform" hero section in Next.js with floating cards, responsive behavior, animations, and dark/light theme support.

## Live Demo

- https://praavalegal-assignment.vercel.app/

## Tech Stack

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Framer Motion (entrance + hover interactions)
- Lucide React (card icons)

## What We Built

### 1. Hero Layout

- A single-canvas hero composition (not strict 2-column only).
- Text sits in the top-left.
- Floating cards are absolutely positioned on desktop to match the visual style.
- Background decorative "semi-cylinder" blobs are placed on both sides.

### 2. Reusable Card Architecture

- `components/FloatingCard.tsx` is the reusable card component.
- Supports:
  - `color`
  - `rotation`
  - `icon`
  - `label`
  - `delay` (staggered entrance)
- Includes a `portal` variant for the special `John Doe - Portal` card layout.

### 3. Motion & Interaction

- Framer Motion is used for card entrance and hover behavior.
- Entrance: spring-based fade/slide-in with staggered delays.
- Hover: lift + scale + slight tilt adjustment based on card rotation.
- Subtle floating loop motion is applied via CSS utility classes (`float-slow`, `float-mid`).

### 4. Responsive Strategy

- Desktop (`lg` and above): full floating composition with absolute positioning.
- Mobile/tablet (`< lg`): smaller scattered card layout tuned to avoid overlap.
- Decorative blob sizes/positions are reduced on mobile and restored on desktop with `lg:` overrides.

### 5. Dark / Light Theme

- Theme toggle button is placed at top-right.
- Theme is saved in `localStorage`.
- Initial mode checks saved preference first, then system preference.
- Tailwind dark mode is configured with `darkMode: "class"` in `tailwind.config.ts`.

### 6. Avatar Support (Flaticon-ready)

- `John Doe` card supports custom avatar image through `avatarSrc`.
- Current path: `public/icons/flaticon-avatar.png`.
- Replace this file with your own Flaticon asset to change the avatar.

## Project Structure

```text
app/
  globals.css          # Global styles, keyframes, utilities
  layout.tsx           # Root layout + Google font (Plus Jakarta Sans)
  page.tsx             # Hero composition, theme toggle, card positioning
components/
  FloatingCard.tsx     # Reusable floating card + portal variant
public/
  icons/
    flaticon-avatar.png
```

## How to Run

```bash
npm install
npm run dev
```

Open:

- `http://localhost:3000`

## Production Build

```bash
npm run build
npm run start
```

## Notes

- The design uses many pixel-tuned position values to match the reference composition.
- If you want to tweak visual placement, adjust card coordinates in `app/page.tsx`.
- If animations should be reduced for accessibility, `prefers-reduced-motion` rules in `app/globals.css` already disable them.
