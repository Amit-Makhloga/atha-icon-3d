# ĀTHA ICON — 3D Scroll-Driven Real Estate Website

An interactive, zero-watermark **3D Scroll-Driven Real Estate Website** built directly from the 13 uploaded brochure photos of **ĀTHA ICON** (*3 & 4 BHK Luxurious Apartments & Shops — Indulge in urban serenity*).

No Spline account or paid subscription is required to run or deploy this site — it runs immediately on local Three.js (`vendor/three.min.js`), **works completely offline** (even double-clicking `index.html`), and also ships a ready-to-use **Next.js / Spline** kit inside `nextjs-spline/` matching Prompts 1–4 of your guide.

---

## Quick Launch

- **Instant**: Double-click `index.html` in File Explorer (works directly via `file://` thanks to local UMD Three.js).
- **Local Server (recommended)**:
  ```powershell
  python -m http.server 8080
  ```
  Then open `http://localhost:8080`.

---

## What's Inside

| Path | Description |
| --- | --- |
| `index.html` | Main luxury scroll-driven 3D real estate website |
| `styles.css` | Editorial twilight/day styling (`Cormorant Garamond` + `Plus Jakarta Sans`, champagne gold `#C9A864`) |
| `js/data.js` | Verified brochure data: Wings A/B/C, 5 exact unit plans & room dimensions, 11 amenities, 8 specifications, 8 scroll chapters, 12 gallery plates |
| `js/textures.js` | Procedural PBR Canvas textures (mala plaster, teak soffit, GVT tiles, china mosaic roof, asphalt roads, pavers, lawn, balustrade slats, illuminated storefronts, sky domes) |
| `js/exterior.js` | Procedural 3D architectural complex matching brochure elevations: 14 residential floors, chamfered protruding balcony bays, warm dusk window lighting, 28 ground retail shops, curved `TP Wide Road` & `18.00 m Wide Road`, monument sign, garden, multipurpose hall, play area, trees & cars |
| `js/floorplans.js` | Extruded 3D cutaway dollhouse models with bespoke furniture for all 5 brochure unit plans + room hover/click dimension picking |
| `js/app.js` | Scroll choreography engine, `Day / Golden / Dusk` lighting toggle, `Free Orbit 3D` mode, `Floor Focus (1–14)` slider, `3D Floor Plan Studio`, `2D Plate` comparison toggle, Brochure Gallery lightbox, and Enquiry modal |
| `vendor/` | Local `three.min.js` (r147.0) and `OrbitControls.js` |
| `assets/brochure/` | All 12 brochure pages rotated upright and optimized for fast web loading |
| `nextjs-spline/` | Ready-to-use `AthaIconSplineScene.tsx`, `page.tsx`, and `SPLINE_WORDPRESS_GUIDE.md` (Prompts 1–4 + WordPress Elementor embed snippet) |

---

## Free Deployment (Netlify / GitHub Pages / WordPress)

1. **Netlify Drop (1 minute)**: Zip or drag `index.html`, `styles.css`, `js/`, `vendor/`, and `assets/` onto Netlify Drop for a free HTTPS link.
2. **GitHub Pages**: Push the same files to a GitHub repo and enable **Settings → Pages → Deploy from `main`**.
3. **WordPress (Elementor)**: Embed the deployed URL inside an HTML widget using the iframe snippet in `nextjs-spline/SPLINE_WORDPRESS_GUIDE.md`.

---

## Key Features Built

- **8-Chapter Scroll-Driven 3D Fly-Through**: Smoothly glides from the twilight corner perspective across the 18m elevation, high aerial master plan, rear garden/multipurpose hall, and **straight into 3D furnished cutaway floor plans** before pulling back to golden-hour dusk.
- **Interactive 3D Floor Plan Studio**: Switch live between all 5 unit plans (`Wing A & B 4 BHK 1,455`, `3 BHK 1,236`, `3 BHK 1,213`, `Wing C 3 BHK 1,222`, `3 BHK 1,174`), drag to orbit 360°, hover/tap any room for exact brochure dimensions, or overlay the official 2D brochure plate.
- **Day / Golden / Dusk Lighting Switcher**: Instant real-time sky dome, sun angle, fog, and interior/shopfront illumination presets.
- **Floor Focus Slider (`1–14`)**: Highlight any residential floor band across Wings A, B, and C.
- **Free Orbit 3D Mode**: Unlock full 360° camera rotation and zoom without scroll interference.
- **12-Plate Brochure Lightbox**: Keyboard-navigable archive of all upright brochure pages.
