/* =========================================================================
   ĀTHA ICON — Procedural Canvas Textures (PBR diffuse/bump/emissive maps)
   Zero external image dependencies — works offline & on file:// protocol.
   ========================================================================= */

window.ATHA_TEXTURES = (function () {
  function makeCanvas(w, h) {
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    return c;
  }

  function configure(canvas, rx, ry, isColor) {
    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(rx || 1, ry || 1);
    tex.anisotropy = 4;
    if (isColor !== false) tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  /* Subtle double-coat mala plaster texture matching brochure ivory */
  function createPlaster() {
    const c = makeCanvas(128, 128);
    const ctx = c.getContext("2d");
    ctx.fillStyle = "#EAE4DA";
    ctx.fillRect(0, 0, 128, 128);
    for (let i = 0; i < 900; i++) {
      const x = Math.random() * 128;
      const y = Math.random() * 128;
      const v = 220 + Math.floor(Math.random() * 26);
      ctx.fillStyle = `rgba(${v},${v - 5},${v - 12},0.16)`;
      ctx.fillRect(x, y, 2, 2);
    }
    ctx.strokeStyle = "rgba(180,170,155,0.18)";
    ctx.lineWidth = 1;
    for (let y = 0; y < 128; y += 32) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(128, y); ctx.stroke();
    }
    return configure(c, 2, 4, true);
  }

  /* Warm teak soffit & interior wood paneling */
  function createTeak() {
    const c = makeCanvas(256, 128);
    const ctx = c.getContext("2d");
    ctx.fillStyle = "#9C7552";
    ctx.fillRect(0, 0, 256, 128);
    for (let y = 0; y < 128; y += 16) {
      const tone = Math.random() * 14 - 7;
      ctx.fillStyle = `rgb(${152 + tone},${112 + tone},${76 + tone})`;
      ctx.fillRect(0, y, 256, 15);
      ctx.fillStyle = "rgba(62,40,22,0.35)";
      ctx.fillRect(0, y + 15, 256, 1);
      for (let s = 0; s < 14; s++) {
        ctx.fillStyle = `rgba(210,165,120,${Math.random() * 0.14})`;
        ctx.fillRect(0, y + Math.random() * 14, 256, 1);
      }
    }
    return configure(c, 2, 1, true);
  }

  /* Vitrified GVT tile flooring for 3D dollhouse rooms */
  function createFloorTile(baseHex, lineHex, rx, ry) {
    const c = makeCanvas(256, 256);
    const ctx = c.getContext("2d");
    ctx.fillStyle = baseHex || "#DDD6C9";
    ctx.fillRect(0, 0, 256, 256);
    const cells = 4;
    const step = 256 / cells;
    for (let gx = 0; gx < cells; gx++) {
      for (let gy = 0; gy < cells; gy++) {
        const shade = (Math.random() - 0.5) * 10;
        ctx.fillStyle = shade > 0 ? `rgba(255,252,244,${shade / 255})` : `rgba(80,70,58,${-shade / 255})`;
        ctx.fillRect(gx * step + 1, gy * step + 1, step - 2, step - 2);
        // subtle stone vein
        ctx.strokeStyle = "rgba(255,255,255,0.08)";
        ctx.beginPath();
        ctx.moveTo(gx * step + 8, gy * step + Math.random() * step);
        ctx.bezierCurveTo(
          gx * step + step * 0.4, gy * step + Math.random() * step,
          gx * step + step * 0.7, gy * step + Math.random() * step,
          gx * step + step - 8, gy * step + Math.random() * step
        );
        ctx.stroke();
      }
    }
    ctx.strokeStyle = lineHex || "rgba(120,112,100,0.32)";
    ctx.lineWidth = 2;
    for (let i = 0; i <= cells; i++) {
      ctx.beginPath(); ctx.moveTo(i * step, 0); ctx.lineTo(i * step, 256); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, i * step); ctx.lineTo(256, i * step); ctx.stroke();
    }
    return configure(c, rx || 2, ry || 2, true);
  }

  /* Asphalt road with subtle grain & lane markings */
  function createRoad() {
    const c = makeCanvas(256, 128);
    const ctx = c.getContext("2d");
    ctx.fillStyle = "#3A3E44";
    ctx.fillRect(0, 0, 256, 128);
    for (let i = 0; i < 1400; i++) {
      const x = Math.random() * 256;
      const y = Math.random() * 128;
      const v = 48 + Math.floor(Math.random() * 34);
      ctx.fillStyle = `rgba(${v},${v + 2},${v + 5},0.35)`;
      ctx.fillRect(x, y, 2, 2);
    }
    ctx.fillStyle = "rgba(232,216,178,0.48)";
    for (let x = 6; x < 256; x += 32) {
      ctx.fillRect(x, 30, 14, 2);
      ctx.fillRect(x, 96, 14, 2);
    }
    return configure(c, 5, 1, true);
  }

  /* Paver stone courtyard */
  function createPavers() {
    const c = makeCanvas(256, 256);
    const ctx = c.getContext("2d");
    ctx.fillStyle = "#BFB9AE";
    ctx.fillRect(0, 0, 256, 256);
    const rows = 8, cols = 4;
    const rh = 256 / rows, cw = 256 / cols;
    for (let r = 0; r < rows; r++) {
      const off = (r % 2) * (cw / 2);
      for (let col = -1; col <= cols; col++) {
        const g = 185 + Math.floor(Math.random() * 24);
        ctx.fillStyle = `rgb(${g},${g - 5},${g - 13})`;
        ctx.fillRect(col * cw + off + 2, r * rh + 2, cw - 4, rh - 4);
      }
    }
    return configure(c, 8, 8, true);
  }

  /* Manicured garden turf */
  function createLawn() {
    const c = makeCanvas(128, 128);
    const ctx = c.getContext("2d");
    ctx.fillStyle = "#5F7642";
    ctx.fillRect(0, 0, 128, 128);
    for (let i = 0; i < 900; i++) {
      const x = Math.random() * 128;
      const y = Math.random() * 128;
      const r = 74 + Math.floor(Math.random() * 34);
      const g = 104 + Math.floor(Math.random() * 38);
      const b = 50 + Math.floor(Math.random() * 24);
      ctx.fillStyle = `rgba(${r},${g},${b},0.42)`;
      ctx.fillRect(x, y, 2, 2);
    }
    ctx.fillStyle = "rgba(255,255,220,0.04)";
    for (let x = 0; x < 128; x += 16) ctx.fillRect(x, 0, 8, 128);
    return configure(c, 5, 5, true);
  }

  /* Baked aluminum sliding window texture with crisp dark mullions (replaces 504 3D mullion meshes!) */
  function createWindowPane(bgHex, glowHex) {
    const c = makeCanvas(256, 128);
    const ctx = c.getContext("2d");
    const g = ctx.createLinearGradient(0, 0, 0, 128);
    g.addColorStop(0, glowHex || bgHex);
    g.addColorStop(0.65, bgHex);
    g.addColorStop(1, "#222a32");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 256, 128);
    /* Crisp subtle curtain reflection */
    ctx.fillStyle = "rgba(255,255,255,0.06)";
    ctx.fillRect(10, 0, 38, 128);
    ctx.fillRect(148, 0, 28, 128);
    /* Aluminum outer frame + 3 vertical mullions */
    ctx.strokeStyle = "#22262b";
    ctx.lineWidth = 8;
    ctx.strokeRect(2, 2, 252, 124);
    ctx.fillStyle = "#22262b";
    [64, 128, 192].forEach((mx) => ctx.fillRect(mx - 3, 0, 6, 128));
    const tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  /* Vertical champagne/glass balcony railing alpha texture */
  function createBalustrade() {
    const c = makeCanvas(256, 128);
    const ctx = c.getContext("2d");
    // subtle tinted glass
    ctx.fillStyle = "rgba(182, 198, 210, 0.28)";
    ctx.fillRect(0, 0, 256, 128);
    // top & bottom brushed champagne handrail
    ctx.fillStyle = "#C6B28C";
    ctx.fillRect(0, 0, 256, 9);
    ctx.fillRect(0, 118, 256, 10);
    // fine vertical slats matching ĀTHA ICON elevation render
    for (let x = 0; x < 256; x += 12) {
      ctx.fillStyle = "rgba(220, 210, 192, 0.85)";
      ctx.fillRect(x, 8, 3, 112);
    }
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.ClampToEdgeWrapping;
    tex.repeat.set(3, 1);
    tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  /* Shopfront signage & glowing warm boutique interior texture */
  function createShopfront(brandLabel, accentHex) {
    const c = makeCanvas(256, 192);
    const ctx = c.getContext("2d");
    // upper fascia signboard
    ctx.fillStyle = "#EAE4DA";
    ctx.fillRect(0, 0, 256, 46);
    ctx.fillStyle = "#2E2F33";
    ctx.font = "bold 18px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(brandLabel, 128, 30);
    // warm illuminated interior
    const g = ctx.createLinearGradient(0, 48, 0, 192);
    g.addColorStop(0, "#FFE5B0");
    g.addColorStop(0.55, "#F2C478");
    g.addColorStop(1, "#7B5B38");
    ctx.fillStyle = g;
    ctx.fillRect(8, 48, 240, 138);
    // display accent panel / silhouettes
    ctx.fillStyle = accentHex || "#334756";
    ctx.fillRect(24, 92, 64, 94);
    ctx.fillStyle = "rgba(255,248,230,0.68)";
    ctx.fillRect(36, 108, 40, 42);
    ctx.fillStyle = "rgba(45,35,28,0.65)";
    ctx.fillRect(114, 120, 110, 66);
    ctx.fillStyle = "rgba(255,240,196,0.9)";
    ctx.beginPath();
    ctx.arc(150, 74, 10, 0, Math.PI * 2);
    ctx.arc(198, 74, 10, 0, Math.PI * 2);
    ctx.fill();
    // crisp window mullions
    ctx.strokeStyle = "#26282B";
    ctx.lineWidth = 6;
    ctx.strokeRect(6, 48, 244, 140);
    ctx.beginPath(); ctx.moveTo(98, 48); ctx.lineTo(98, 188); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(174, 48); ctx.lineTo(174, 188); ctx.stroke();
    // glass reflection sheen
    ctx.fillStyle = "rgba(255,255,255,0.14)";
    ctx.beginPath();
    ctx.moveTo(14, 48); ctx.lineTo(68, 48); ctx.lineTo(28, 188); ctx.lineTo(10, 188); ctx.closePath();
    ctx.fill();
    const tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  /* Soft radial monument logo sign texture */
  function createMonumentSign() {
    const c = makeCanvas(512, 256);
    const ctx = c.getContext("2d");
    ctx.fillStyle = "#22252A";
    ctx.fillRect(0, 0, 512, 256);
    ctx.strokeStyle = "#C4A462";
    ctx.lineWidth = 4;
    ctx.strokeRect(18, 18, 476, 220);
    ctx.fillStyle = "#C4A462";
    ctx.font = "600 66px Georgia, serif";
    ctx.textAlign = "center";
    ctx.fillText("ĀTHA ICON", 256, 126);
    ctx.fillStyle = "#DFD8CC";
    ctx.font = "400 20px sans-serif";
    ctx.fillText("3 & 4 BHK LUXURIOUS APARTMENTS & SHOPS", 256, 174);
    ctx.fillStyle = "#B39452";
    ctx.font = "italic 22px Georgia, serif";
    ctx.fillText("Indulge in urban serenity", 256, 208);
    const tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  /* China mosaic roof terrace texture */
  function createChinaMosaic() {
    const c = makeCanvas(256, 256);
    const ctx = c.getContext("2d");
    ctx.fillStyle = "#D8D3C9";
    ctx.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 650; i++) {
      const x = Math.random() * 256;
      const y = Math.random() * 256;
      const sz = 4 + Math.random() * 6;
      const v = 205 + Math.floor(Math.random() * 44);
      ctx.fillStyle = `rgb(${v},${v - 2},${v - 6})`;
      ctx.fillRect(x, y, sz, sz);
    }
    return configure(c, 5, 5, true);
  }

  /* Sky dome gradient texture (supports dusk / golden / day blending via tint/swap) */
  function createSkyTexture(mode) {
    const c = makeCanvas(512, 256);
    const ctx = c.getContext("2d");
    const g = ctx.createLinearGradient(0, 0, 0, 256);
    if (mode === "day") {
      g.addColorStop(0.0, "#4B7CB8");
      g.addColorStop(0.45, "#9AC0E0");
      g.addColorStop(0.75, "#E8E4DA");
      g.addColorStop(1.0, "#D8D1C2");
    } else if (mode === "golden") {
      g.addColorStop(0.0, "#243754");
      g.addColorStop(0.35, "#5E6E85");
      g.addColorStop(0.62, "#D29B6C");
      g.addColorStop(0.78, "#F2CCA0");
      g.addColorStop(1.0, "#3D3A37");
    } else {
      // dusk twilight matching ĀTHA ICON brochure cover/elevation render
      g.addColorStop(0.0, "#0D1A2B");
      g.addColorStop(0.32, "#1E3A58");
      g.addColorStop(0.56, "#4A6880");
      g.addColorStop(0.72, "#9B9890");
      g.addColorStop(0.84, "#D7C2A2");
      g.addColorStop(1.0, "#1D2228");
    }
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 512, 256);
    // wispy soft horizon clouds
    for (let i = 0; i < 36; i++) {
      const cx = Math.random() * 512;
      const cy = 96 + Math.random() * 76;
      const rx = 28 + Math.random() * 68;
      const ry = 4 + Math.random() * 11;
      ctx.fillStyle = mode === "dusk"
        ? "rgba(232,216,195,0.06)"
        : mode === "golden"
          ? "rgba(255,220,178,0.12)"
          : "rgba(255,255,255,0.18)";
      ctx.beginPath();
      ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    const tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  return {
    createPlaster,
    createTeak,
    createFloorTile,
    createRoad,
    createPavers,
    createLawn,
    createWindowPane,
    createBalustrade,
    createShopfront,
    createMonumentSign,
    createChinaMosaic,
    createSkyTexture
  };
})();
