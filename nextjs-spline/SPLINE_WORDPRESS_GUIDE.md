# ĀTHA ICON — Spline, WordPress, Framer/Webflow & Next.js Guide

All prompts below are tailored directly to your **12 upright brochure plates** in `../assets/brochure/`.

---

## Prompt 1 — Spline AI (3D Model from Brochure Floor Plans)

Upload `../assets/brochure/07-wing-ab-4bhk-1455.jpg` (or any of the 5 unit plans) into Spline AI and paste:

> "Generate a clean, low-poly 3D architectural cutaway model based on this ĀTHA ICON floor plan (`1,455 sq.ft.` 4 BHK). Match exact room proportions: Living/Dining `19'-0" x 14'-0"`, Main Balcony `20'-6" x 5'-0"`, Kitchen `10'-6" x 10'-0"`, Bedroom 01 `13'-3" x 13'-6"`, Bedroom 02 `10'-5" x 11'-0"`, Bedrooms 03 & 04 `14'-0" x 11'-0"`. Apply warm ivory mala-plaster walls, neutral GVT vitrified tile flooring, warm teak wood accents, minimalist modern furniture, and lush green balcony planter strips."

---

## Prompt 2 — Framer / Webflow Landing Page Layout

> "Create a luxury real estate landing page for ĀTHA ICON (3 & 4 BHK apartments & 28 shops, 'Indulge in urban serenity') with a full-screen interactive 3D canvas background, twilight slate `#0F151B` and champagne gold `#C9A864` palette, Cormorant Garamond serif display type, minimalist header navigation, and scrollytelling sections covering Wings A/B/C, 14 residential floors, 11 amenities, and 5 unit plans."

---

## Prompt 3 — Master General Prompt (WordPress / Raw HTML)

> "Analyze this ĀTHA ICON brochure (`04-ground-floor-plan.jpg` through `11-wing-c-3bhk-1174.jpg`) to generate a low-poly 3D architectural model matching Wings A, B & C (14 residential floors + 28 ground shops). Configure scroll-triggered camera keyframes for a smooth walkthrough, then export the public embed URL for an HTML iframe."

---

## Prompt 4 — Next.js / React (`@splinetool/react-spline` + Framer Motion)

Already implemented in this folder!
- Component: `AthaIconSplineScene.tsx`
- Example App Router page: `page.tsx`

Install packages in a Next.js project:
```bash
npm install @splinetool/react-spline @splinetool/runtime framer-motion
```

---

## Option A — Embed This Live 3D Website Inside WordPress (Elementor)

You do **not** need a paid Spline plan to embed the interactive Three.js site included in the parent folder (`../index.html`):

1. Upload the entire `3D apartment website` folder (except the raw `WhatsApp Image *.jpeg` originals) to **Netlify Drop** (`https://app.netlify.com/drop`) or **GitHub Pages** for free.
2. In WordPress -> **Elementor** -> drag an **HTML Widget** onto a full-width page.
3. Paste:

```html
<div style="position:relative;width:100%;height:92vh;overflow:hidden;border-radius:12px;">
  <iframe
    src="https://YOUR-SITE.netlify.app/"
    title="ĀTHA ICON 3D Walkthrough"
    style="width:100%;height:100%;border:0;"
    allow="fullscreen"
    loading="lazy">
  </iframe>
</div>
```

Or if you publish a scene on Spline instead, swap `src` with your Spline viewer URL (`https://my.spline.design/YOUR_SCENE_ID/`).
