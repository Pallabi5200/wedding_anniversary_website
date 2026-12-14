# Project Briefing & Progress Tracker — 1st Wedding Anniversary Website

## Project Overview
- **Creator:** Pallabi (complete beginner learning to vibecode step by step)
- **Recipient:** Vijay (Husband)
- **Occasion:** 1st Wedding Anniversary — December 15, 2026 (Engaged June 2025, Married December 15, 2025)
- **Finale Surprise:** Interactive date invitation to **The Lake House, Pune** with reacting cute avatars and playful Yes/No buttons.

## Strict Technical Rules
- **Tech Stack:** Plain HTML5, CSS3, and vanilla JavaScript ONLY.
  - No React, Vite, Tailwind, npm, or build tools.
  - Google Fonts via `<link>` is allowed.
- **Audio:** Skipped for now.
- **Source of Truth:** `contents.md` holds all text and image paths.
- **Workflow:** Layout first, animations/interactivity second. Build one page/step at a time and wait for Pallabi's approval before moving on.

## Visual Design System (Soft Pastel Floral Romance)
- **Colors:**
  - Warm Cream (page background): `#FDF8F5`
  - Soft Blush (cards & alternating sections): `#FAF0EE`
  - Pastel Sage (botanical accents): `#B8CBB8` (darker shade `#7A957A` for text/icons)
  - Dusty Rose (primary buttons & highlights): `#C98A95` (darker shade `#A66572` for hover)
  - Subtle Pastel Blue (soft secondary accent): `#C8DAE6`
  - Warm Charcoal / Plum-Brown Text: `#4A3B3E` (muted: `#7C6A6E`)
- **Fonts:**
  - Headings: `Cormorant Garamond` (romantic serif)
  - Body: `Nunito` (soft, friendly sans-serif)
- **Accents:** Delicate inline SVG botanical/floral touches; responsive for both mobile and desktop.

## Site Structure (4 Pages + Shared CSS & JS)
1. `index.html` — Romantic welcome hero (`images/Photo_5.JPG`)
2. `our-story.html` — Timeline (Dec 15 2025 Wedding `Photo_6.JPG`, Year 1 `Photo_12.jpg`) + Love Letter
3. `memories.html` — Wedding & Year-One photo gallery (lightbox added later)
4. `date-invite.html` — Cute reacting avatars (`images/avatar_1.avif`, `avatar_2.avif`, `avatar_3.avif`) + playful Yes/No proposal for The Lake House, Pune
5. `style.css` — Shared design system & page layouts
6. `script.js` — Shared interactivity (lightbox + Yes/No logic + gentle polish, added after static layouts are approved)

## Available Images (`images/`)
- Photos: `Photo_1.JPG`–`Photo_10.JPG` (uppercase `.JPG`), `Photo_11.jpg`–`Photo_17.jpg` (lowercase `.jpg`), `Photo_18.JPG`–`Photo_20.JPG` (uppercase `.JPG`)
- Avatars: `avatar_1.avif`, `avatar_2.avif`, `avatar_3.avif`

## Step-by-Step Progress
- [x] **Step 0:** Inspect folder, verify `images/` filenames, update `agents.md` and `contents.md`
- [x] **Step 1:** Shared `style.css` design system + static `index.html` *(approved!)*
- [x] **Step 2:** Static `our-story.html` (Timeline + Love Letter)
- [x] **Step 3:** Static `memories.html` (Photo Gallery layout with all 20 photos & crisp web copies)
- [x] **Step 4:** Static `date-invite.html` (The Lake House, Pune Date Proposal layout with reacting avatars)
- [x] **Step 5:** Add `script.js` interactivity (Lightbox on Memories + Yes/No & avatar reactions on Date Invite)
- [x] **Step 6:** Gentle animations, mobile polish & final walkthrough
