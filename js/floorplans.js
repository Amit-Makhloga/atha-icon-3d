/* =========================================================================
   ĀTHA ICON — CAD-Grade 3D Cutaway Dollhouse Floor Plan Engine
   - Slices real openings for hinged doors, sliding glass doors & windows
   - Deduplicates shared interior walls (no double-walls or z-fighting)
   - Places hinged doors + subtle CAD swing arcs on floors
   - Reads exact bedWall / wardWall / sofaWall / kitchenWall / wcWall
   - Renders toggleable crisp floating architectural room dimension labels
   Scale: 1 foot = 0.34 scene units.
   ========================================================================= */

window.buildUnitDollhouse = function (unit, TEX) {
  const FT = 0.34;
  const WALL_H = 1.25;
  const WALL_T = 0.14;
  const FLOOR_Y = 0.12;

  const root = new THREE.Group();
  root.name = "Unit_" + unit.id;

  const W = unit.sizeFt.w * FT;
  const D = unit.sizeFt.d * FT;
  const ox = -W / 2;
  const oz = -D / 2;

  /* Cache shared PBR materials & CanvasTextures across all 5 units (built once!) */
  const cache = window._ATHA_FP_CACHE || (window._ATHA_FP_CACHE = {
    matPlinth: new THREE.MeshStandardMaterial({ color: 0x181d23, roughness: 0.58, metalness: 0.3 }),
    matPlinthTrim: new THREE.MeshStandardMaterial({ color: 0xc9a864, roughness: 0.28, metalness: 0.82 }),
    matWall: new THREE.MeshStandardMaterial({ color: 0xf4efe7, roughness: 0.78, metalness: 0.02 }),
    matWallCap: new THREE.MeshStandardMaterial({ color: 0x2a3037, roughness: 0.52, metalness: 0.18 }),
    matFrame: new THREE.MeshStandardMaterial({ color: 0x262b31, roughness: 0.38, metalness: 0.6 }),
    matDoorWood: new THREE.MeshStandardMaterial({ color: 0x8f6741, roughness: 0.58, metalness: 0.06 }),
    matWood: new THREE.MeshStandardMaterial({ color: 0x9c744c, roughness: 0.64, metalness: 0.05 }),
    matWoodDark: new THREE.MeshStandardMaterial({ color: 0x61472f, roughness: 0.62 }),
    matFabricLight: new THREE.MeshStandardMaterial({ color: 0xebe5d9, roughness: 0.9 }),
    matFabricTaupe: new THREE.MeshStandardMaterial({ color: 0x8c8274, roughness: 0.88 }),
    matFabricSage: new THREE.MeshStandardMaterial({ color: 0x6d7d57, roughness: 0.86 }),
    matRug: new THREE.MeshStandardMaterial({ color: 0xcdc4b4, roughness: 0.96 }),
    matMarble: new THREE.MeshStandardMaterial({ color: 0xf0ede6, roughness: 0.24, metalness: 0.08 }),
    matGranite: new THREE.MeshStandardMaterial({ color: 0x383b3f, roughness: 0.32, metalness: 0.25 }),
    matCeramic: new THREE.MeshStandardMaterial({ color: 0xf8f9f9, roughness: 0.22, metalness: 0.08 }),
    matSteel: new THREE.MeshStandardMaterial({ color: 0xbac0c6, roughness: 0.28, metalness: 0.84 }),
    matShaft: new THREE.MeshStandardMaterial({ color: 0x23272d, roughness: 0.78 }),
    matGlass: new THREE.MeshStandardMaterial({
      color: 0xaed0e4, transparent: true, opacity: 0.36,
      roughness: 0.1, metalness: 0.45, side: THREE.DoubleSide
    }),
    matRailGlass: new THREE.MeshStandardMaterial({
      color: 0xbcd6e6, transparent: true, opacity: 0.28,
      roughness: 0.12, metalness: 0.4, side: THREE.DoubleSide
    }),
    matGreen: new THREE.MeshStandardMaterial({ color: 0x527236, roughness: 0.92 }),
    matGreenLight: new THREE.MeshStandardMaterial({ color: 0x72964c, roughness: 0.88 }),
    matPuja: new THREE.MeshStandardMaterial({
      color: 0xdab872, emissive: 0xc99c42, emissiveIntensity: 0.42, roughness: 0.34, metalness: 0.48
    }),
    matArcLine: new THREE.LineBasicMaterial({ color: 0x9c8248, transparent: true, opacity: 0.58 }),
    texLiving: TEX.createFloorTile("#ECE4D6", "rgba(135,123,106,0.28)", 3, 3),
    texBed: TEX.createFloorTile("#E3D9C8", "rgba(126,114,96,0.26)", 2, 2),
    texKitchen: TEX.createFloorTile("#DBD6CD", "rgba(108,105,100,0.32)", 2, 2),
    texBath: TEX.createFloorTile("#C8CED2", "rgba(92,102,108,0.38)", 2, 2),
    texDeck: TEX.createTeak()
  });

  const {
    matPlinth, matPlinthTrim, matWall, matWallCap, matFrame, matDoorWood,
    matWood, matWoodDark, matFabricLight, matFabricTaupe, matFabricSage,
    matRug, matMarble, matGranite, matCeramic, matSteel, matShaft,
    matGlass, matRailGlass, matGreen, matGreenLight, matPuja, matArcLine,
    texLiving, texBed, texKitchen, texBath, texDeck
  } = cache;

  const floorKindMat = {
    living: () => new THREE.MeshStandardMaterial({ map: texLiving, roughness: 0.36, metalness: 0.05 }),
    bedroom: () => new THREE.MeshStandardMaterial({ map: texBed, roughness: 0.46, metalness: 0.04 }),
    kitchen: () => new THREE.MeshStandardMaterial({ map: texKitchen, roughness: 0.42, metalness: 0.06 }),
    wash: () => new THREE.MeshStandardMaterial({ map: texBath, roughness: 0.58 }),
    store: () => new THREE.MeshStandardMaterial({ map: texKitchen, color: 0xcfc9bf, roughness: 0.62 }),
    foyer: () => new THREE.MeshStandardMaterial({ map: texLiving, roughness: 0.38 }),
    passage: () => new THREE.MeshStandardMaterial({ map: texLiving, roughness: 0.42 }),
    vanity: () => new THREE.MeshStandardMaterial({ map: texBath, roughness: 0.48 }),
    toilet: () => new THREE.MeshStandardMaterial({ map: texBath, roughness: 0.56 }),
    balcony: () => new THREE.MeshStandardMaterial({ map: texDeck, roughness: 0.66 }),
    "planter-balcony": () => new THREE.MeshStandardMaterial({ map: texDeck, color: 0xb79670, roughness: 0.72 }),
    planter: () => new THREE.MeshStandardMaterial({ color: 0x455c2e, roughness: 0.96 }),
    lift: () => new THREE.MeshStandardMaterial({ color: 0x2a2f35, roughness: 0.42, metalness: 0.5 }),
    shaft: () => new THREE.MeshStandardMaterial({ color: 0x2a2e34, roughness: 0.8 }),
    puja: () => new THREE.MeshStandardMaterial({ color: 0xf1e5cb, emissive: 0xc29840, emissiveIntensity: 0.16, roughness: 0.35 })
  };

  /* Luxury presentation pedestal base with hairline gold bezel */
  const plinth = new THREE.Mesh(new THREE.BoxGeometry(W + 3.0, 0.74, D + 3.0), matPlinth);
  plinth.position.y = -0.37;
  plinth.receiveShadow = true;
  root.add(plinth);

  const trim = new THREE.Mesh(new THREE.BoxGeometry(W + 3.12, 0.07, D + 3.12), matPlinthTrim);
  trim.position.y = -0.02;
  root.add(trim);

  /* Etched 10-foot scale bar on south edge of plinth */
  const scaleLen = 10 * FT;
  const scaleBar = new THREE.Mesh(new THREE.BoxGeometry(scaleLen, 0.04, 0.1), matPlinthTrim);
  scaleBar.position.set(ox + scaleLen / 2 + 0.4, 0.03, oz + D + 0.95);
  root.add(scaleBar);
  [-scaleLen / 2, 0, scaleLen / 2].forEach((tx) => {
    const tick = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.05, 0.24), matPlinthTrim);
    tick.position.set(ox + scaleLen / 2 + 0.4 + tx, 0.03, oz + D + 0.95);
    root.add(tick);
  });

  const pickables = [];
  const labelGroup = new THREE.Group();
  labelGroup.name = "RoomLabels";
  root.add(labelGroup);

  /* Shared Wall Deduplication Set */
  const drawnWalls = new Set();
  function wallKey(x1, z1, x2, z2) {
    const q = (v) => Math.round(v * 20) / 20;
    const a = `${q(x1)},${q(z1)}`;
    const b = `${q(x2)},${q(z2)}`;
    return a < b ? `${a}|${b}` : `${b}|${a}`;
  }

  /* Helper: Box placement */
  function addBox(cx, y, cz, bw, bh, bd, mat, ry) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(bw, bh, bd), mat);
    m.position.set(cx, y, cz);
    if (ry) m.rotation.y = ry;
    m.castShadow = true;
    m.receiveShadow = true;
    root.add(m);
    return m;
  }

  /* Global collinear opening registry — guarantees NO neighbor's solid wall
     can ever seal another room's door, sliding glass door, or window! */
  const globalHOpenings = []; // { z, x0, x1, kind }
  const globalVOpenings = []; // { x, z0, z1, kind }

  function registerOpening(side, x0, z0, x1, z1, atFt, wFt, roomLenFt, kind) {
    const f0 = Math.max(0, Math.min(1, atFt / roomLenFt));
    const f1 = Math.max(0, Math.min(1, (atFt + wFt) / roomLenFt));
    const ax = x0 + (x1 - x0) * f0;
    const az = z0 + (z1 - z0) * f0;
    const bx = x0 + (x1 - x0) * f1;
    const bz = z0 + (z1 - z0) * f1;
    if (side === "N" || side === "S") {
      globalHOpenings.push({ z: az, x0: Math.min(ax, bx), x1: Math.max(ax, bx), kind });
    } else {
      globalVOpenings.push({ x: ax, z0: Math.min(az, bz), z1: Math.max(az, bz), kind });
    }
  }

  unit.rooms.forEach((r) => {
    const x0 = ox + r.x * FT, x1 = x0 + r.w * FT;
    const z0 = oz + r.z * FT, z1 = z0 + r.d * FT;
    const edges = { N: [x0, z0, x1, z0, r.w], S: [x0, z1, x1, z1, r.w], W: [x0, z0, x0, z1, r.d], E: [x1, z0, x1, z1, r.d] };
    (r.doors || []).forEach((d) => { if (d.w > 0.1) { const e = edges[d.side]; registerOpening(d.side, e[0], e[1], e[2], e[3], Math.max(0, d.at), d.w || 2.6, e[4], "door"); } });
    (r.slides || []).forEach((s) => { const e = edges[s.side]; registerOpening(s.side, e[0], e[1], e[2], e[3], s.at, s.w || 6, e[4], "slide"); });
    (r.wins || []).forEach((w) => { const e = edges[w.side]; registerOpening(w.side, e[0], e[1], e[2], e[3], w.at, w.w || 4, e[4], "win"); });
  });

  function subtractIntervals(a, b, blockers) {
    let segs = [[a, b]];
    blockers.forEach(([ba, bb]) => {
      const next = [];
      segs.forEach(([sa, sb]) => {
        if (bb <= sa + 0.02 || ba >= sb - 0.02) { next.push([sa, sb]); return; }
        if (sa < ba - 0.02) next.push([sa, ba]);
        if (sb > bb + 0.02) next.push([bb, sb]);
      });
      segs = next;
    });
    return segs;
  }

  /* Helper: Solid Wall Segment (subtracts any global collinear opening first!) */
  function addSolidWall(x1, z1, x2, z2, yBot, h, t) {
    const dx = x2 - x1;
    const dz = z2 - z1;
    const len = Math.sqrt(dx * dx + dz * dz);
    if (len < 0.05) return;
    const wh = h || WALL_H;
    const wt = t || WALL_T;
    const yb = yBot !== undefined ? yBot : FLOOR_Y;

    // Only subtract openings for full-height walls (not low window sills!)
    if (wh >= WALL_H * 0.9) {
      if (Math.abs(dz) < 0.02) {
        const z = z1;
        const a = Math.min(x1, x2), b = Math.max(x1, x2);
        const hits = globalHOpenings.filter((o) => Math.abs(o.z - z) < 0.22).map((o) => [o.x0, o.x1]);
        const pieces = subtractIntervals(a, b, hits);
        if (pieces.length === 1 && pieces[0][0] === a && pieces[0][1] === b) {
          emitWallMesh(x1, z1, x2, z2, yb, wh, wt);
        } else {
          pieces.forEach(([pa, pb]) => emitWallMesh(pa, z, pb, z, yb, wh, wt));
        }
        return;
      } else if (Math.abs(dx) < 0.02) {
        const x = x1;
        const a = Math.min(z1, z2), b = Math.max(z1, z2);
        const hits = globalVOpenings.filter((o) => Math.abs(o.x - x) < 0.22).map((o) => [o.z0, o.z1]);
        const pieces = subtractIntervals(a, b, hits);
        if (pieces.length === 1 && pieces[0][0] === a && pieces[0][1] === b) {
          emitWallMesh(x1, z1, x2, z2, yb, wh, wt);
        } else {
          pieces.forEach(([pa, pb]) => emitWallMesh(x, pa, x, pb, yb, wh, wt));
        }
        return;
      }
    }
    emitWallMesh(x1, z1, x2, z2, yb, wh, wt);
  }

  function emitWallMesh(x1, z1, x2, z2, yb, wh, wt) {
    const dx = x2 - x1;
    const dz = z2 - z1;
    const len = Math.sqrt(dx * dx + dz * dz);
    if (len < 0.05) return;
    const rotY = -Math.atan2(dz, dx);
    const key = wallKey(x1, z1, x2, z2) + `|${Math.round(yb * 10)}|${Math.round(wh * 10)}`;
    if (drawnWalls.has(key)) return;
    drawnWalls.add(key);

    const mesh = new THREE.Mesh(new THREE.BoxGeometry(len, wh, wt), matWall);
    mesh.position.set((x1 + x2) / 2, yb + wh / 2, (z1 + z2) / 2);
    mesh.rotation.y = rotY;
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    root.add(mesh);

    const cap = new THREE.Mesh(new THREE.BoxGeometry(len + 0.015, 0.048, wt + 0.018), matWallCap);
    cap.position.set((x1 + x2) / 2, yb + wh + 0.015, (z1 + z2) / 2);
    cap.rotation.y = rotY;
    root.add(cap);
  }

  /* Helper: Hinged Wood Door Leaf + CAD Quarter-Circle Swing Arc */
  function addDoor(hx, hz, dirAngle, widthUnits, inwardSign) {
    const dKey = `door|${Math.round(hx * 10)},${Math.round(hz * 10)}|${Math.round(widthUnits * 10)}`;
    if (drawnWalls.has(dKey)) return;
    drawnWalls.add(dKey);

    const leafPivot = new THREE.Group();
    leafPivot.position.set(hx, FLOOR_Y, hz);
    leafPivot.rotation.y = dirAngle + inwardSign * 0.68;

    const leaf = new THREE.Mesh(new THREE.BoxGeometry(widthUnits * 0.94, WALL_H * 0.88, 0.065), matDoorWood);
    leaf.position.set(widthUnits * 0.47, (WALL_H * 0.88) / 2, 0);
    leaf.castShadow = true;
    leafPivot.add(leaf);
    root.add(leafPivot);

    /* Subtle floor swing arc */
    const pts = [];
    for (let i = 0; i <= 14; i++) {
      const a = dirAngle + inwardSign * (i / 14) * (Math.PI / 2);
      pts.push(new THREE.Vector3(hx + Math.cos(a) * widthUnits * 0.92, FLOOR_Y + 0.025, hz - Math.sin(a) * widthUnits * 0.92));
    }
    root.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), matArcLine));
  }

  /* Helper: Sliding Glass Balcony Door OR Exterior Aluminum Window */
  function addGlazing(x1, z1, x2, z2, isSlide) {
    const dx = x2 - x1;
    const dz = z2 - z1;
    const len = Math.sqrt(dx * dx + dz * dz);
    if (len < 0.08) return;
    const rotY = -Math.atan2(dz, dx);
    const cx = (x1 + x2) / 2;
    const cz = (z1 + z2) / 2;

    if (!isSlide) {
      // Low window sill wall
      addSolidWall(x1, z1, x2, z2, FLOOR_Y, 0.38, WALL_T);
    }
    const gH = isSlide ? WALL_H * 0.94 : WALL_H - 0.44;
    const gY = isSlide ? FLOOR_Y + gH / 2 : FLOOR_Y + 0.38 + gH / 2;
    const pane = new THREE.Mesh(new THREE.BoxGeometry(len, gH, 0.045), matGlass);
    pane.position.set(cx, gY, cz);
    pane.rotation.y = rotY;
    root.add(pane);

    /* Dark aluminum center mullion + bottom track */
    const track = new THREE.Mesh(new THREE.BoxGeometry(len, 0.05, 0.13), matFrame);
    track.position.set(cx, isSlide ? FLOOR_Y + 0.025 : FLOOR_Y + 0.39, cz);
    track.rotation.y = rotY;
    root.add(track);
    const mid = new THREE.Mesh(new THREE.BoxGeometry(0.055, gH, 0.09), matFrame);
    mid.position.set(cx, gY, cz);
    mid.rotation.y = rotY;
    root.add(mid);
  }

  /* Slices a single room edge (N/S/E/W) around open/doors/slides/wins */
  function buildEdge(room, side, x0, z0, x1, z1) {
    if (room.open && room.open.includes(side)) return;
    if (room.hide && room.hide.includes(side)) return;

    const isHoriz = side === "N" || side === "S";
    const edgeLenFt = isHoriz ? room.w : room.d;
    const openings = [];

    (room.doors || []).filter((d) => d.side === side && d.w > 0.1 && d.at >= 0).forEach((d) => {
      openings.push({ type: "door", start: d.at, end: Math.min(edgeLenFt, d.at + (d.w || 2.8)) });
    });
    (room.slides || []).filter((s) => s.side === side).forEach((s) => {
      openings.push({ type: "slide", start: s.at, end: Math.min(edgeLenFt, s.at + (s.w || 6)) });
    });
    (room.wins || []).filter((w) => w.side === side).forEach((w) => {
      openings.push({ type: "win", start: w.at, end: Math.min(edgeLenFt, w.at + (w.w || 4)) });
    });
    openings.sort((a, b) => a.start - b.start);

    const pt = (offsetFt) => {
      const f = Math.max(0, Math.min(1, offsetFt / edgeLenFt));
      return [x0 + (x1 - x0) * f, z0 + (z1 - z0) * f];
    };

    let cursor = 0;
    openings.forEach((op) => {
      if (op.start > cursor + 0.08) {
        const [ax, az] = pt(cursor);
        const [bx, bz] = pt(op.start);
        addSolidWall(ax, az, bx, bz);
      }
      const [ox1, oz1] = pt(op.start);
      const [ox2, oz2] = pt(op.end);
      if (op.type === "door") {
        const dirA = -Math.atan2(oz2 - oz1, ox2 - ox1);
        const sign = (side === "N" || side === "E") ? -1 : 1;
        addDoor(ox1, oz1, dirA, (op.end - op.start) * FT, sign);
      } else if (op.type === "slide") {
        addGlazing(ox1, oz1, ox2, oz2, true);
      } else if (op.type === "win") {
        addGlazing(ox1, oz1, ox2, oz2, false);
      }
      cursor = Math.max(cursor, op.end);
    });
    if (cursor < edgeLenFt - 0.08) {
      const [ax, az] = pt(cursor);
      addSolidWall(ax, az, x1, z1);
    }
  }

  /* Helper: Floating Crisp Architectural Label Sprite (scaled proportionally to room!) */
  function createRoomLabel(name, dim, x, z, y, roomW) {
    const c = document.createElement("canvas");
    c.width = 256;
    c.height = 84;
    const ctx = c.getContext("2d");
    ctx.fillStyle = "rgba(13, 18, 24, 0.88)";
    roundRect(ctx, 4, 8, 248, 68, 14);
    ctx.fill();
    ctx.strokeStyle = "rgba(201, 168, 100, 0.78)";
    ctx.lineWidth = 2.5;
    ctx.stroke();

    ctx.textAlign = "center";
    ctx.fillStyle = "#E8CA82";
    ctx.font = name.length > 13 ? "bold 17px sans-serif" : "bold 20px sans-serif";
    ctx.fillText(name.toUpperCase(), 128, 38);
    ctx.fillStyle = "#F5F1E9";
    ctx.font = "500 17px sans-serif";
    ctx.fillText(dim, 128, 62);

    const tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false }));
    sp.position.set(x, y || 1.72, z);
    const sw = Math.min(2.2, Math.max(1.08, (roomW || 2.5) * 0.84));
    sp.scale.set(sw, sw * 0.33, 1);
    sp.renderOrder = 10;
    labelGroup.add(sp);
  }
  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  /* -----------------------------------------------------------------------
     BUILD EVERY ROOM: FLOOR SLAB, SLICED WALLS, FURNITURE & LABELS
     ----------------------------------------------------------------------- */
  unit.rooms.forEach((r) => {
    const rw = r.w * FT;
    const rd = r.d * FT;
    const rx = ox + (r.x + r.w / 2) * FT;
    const rz = oz + (r.z + r.d / 2) * FT;
    const x0 = ox + r.x * FT;
    const x1 = x0 + rw;
    const z0 = oz + r.z * FT;
    const z1 = z0 + rd;

    const fMat = (floorKindMat[r.kind] || floorKindMat.living)();
    const slab = new THREE.Mesh(new THREE.BoxGeometry(rw - 0.02, 0.12, rd - 0.02), fMat);
    slab.position.set(rx, 0.06, rz);
    slab.receiveShadow = true;
    slab.userData = { room: r, isRoomFloor: true };
    root.add(slab);
    pickables.push(slab);

    /* Lush green facade planter strips */
    if (r.kind === "planter") {
      const horiz = rw >= rd;
      const count = Math.max(2, Math.floor((horiz ? rw : rd) / 0.65));
      for (let i = 0; i < count; i++) {
        const px = horiz ? x0 + 0.34 + (i / count) * (rw - 0.48) : rx + ((i % 2) - 0.5) * 0.1;
        const pz = !horiz ? z0 + 0.34 + (i / count) * (rd - 0.48) : rz + ((i % 2) - 0.5) * 0.1;
        const bush = new THREE.Mesh(
          new THREE.DodecahedronGeometry(0.24 + (i % 3) * 0.04, 0),
          i % 2 === 0 ? matGreen : matGreenLight
        );
        bush.position.set(px, 0.28, pz);
        bush.castShadow = true;
        root.add(bush);
      }
      return;
    }

    /* Plumbing shafts with subtle cross brace */
    if (r.kind === "shaft") {
      buildEdge(r, "N", x0, z0, x1, z0);
      buildEdge(r, "S", x0, z1, x1, z1);
      buildEdge(r, "W", x0, z0, x0, z1);
      buildEdge(r, "E", x1, z0, x1, z1);
      const pts = [new THREE.Vector3(x0 + 0.1, 0.16, z0 + 0.1), new THREE.Vector3(x1 - 0.1, 0.16, z1 - 0.1)];
      root.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), matArcLine));
      return;
    }

    /* Balconies with glass railings ONLY on open exterior sides */
    if (r.kind === "balcony" || r.kind === "planter-balcony") {
      const rails = r.railSides || ["N", "S", "E", "W"];
      rails.forEach((s) => {
        const railH = 0.56;
        if (s === "N") {
          const g = new THREE.Mesh(new THREE.BoxGeometry(rw, railH, 0.055), matRailGlass);
          g.position.set(rx, FLOOR_Y + railH / 2, z0 + 0.03); root.add(g);
          addBox(rx, FLOOR_Y + railH, z0 + 0.03, rw, 0.045, 0.08, matPlinthTrim);
        } else if (s === "S") {
          const g = new THREE.Mesh(new THREE.BoxGeometry(rw, railH, 0.055), matRailGlass);
          g.position.set(rx, FLOOR_Y + railH / 2, z1 - 0.03); root.add(g);
          addBox(rx, FLOOR_Y + railH, z1 - 0.03, rw, 0.045, 0.08, matPlinthTrim);
        } else if (s === "W") {
          const g = new THREE.Mesh(new THREE.BoxGeometry(0.055, railH, rd), matRailGlass);
          g.position.set(x0 + 0.03, FLOOR_Y + railH / 2, rz); root.add(g);
          addBox(x0 + 0.03, FLOOR_Y + railH, rz, 0.08, 0.045, rd, matPlinthTrim);
        } else if (s === "E") {
          const g = new THREE.Mesh(new THREE.BoxGeometry(0.055, railH, rd), matRailGlass);
          g.position.set(x1 - 0.03, FLOOR_Y + railH / 2, rz); root.add(g);
          addBox(x1 - 0.03, FLOOR_Y + railH, rz, 0.08, 0.045, rd, matPlinthTrim);
        }
      });
      /* Corner potted plant */
      const px = rw > rd ? x1 - 0.42 : rx;
      const pz = rd >= rw ? z1 - 0.42 : rz;
      const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.12, 0.28, 8), matWood);
      pot.position.set(px, FLOOR_Y + 0.14, pz); root.add(pot);
      const leaf = new THREE.Mesh(new THREE.DodecahedronGeometry(0.24, 0), matGreenLight);
      leaf.position.set(px, FLOOR_Y + 0.42, pz); root.add(leaf);
      if (!r.hideLabel && rw > 1.3) createRoomLabel(r.name, r.dim, rx, rz, 1.1, rw);
      return;
    }

    /* Slice all 4 walls with real openings */
    buildEdge(r, "N", x0, z0, x1, z0);
    buildEdge(r, "S", x0, z1, x1, z1);
    buildEdge(r, "W", x0, z0, x0, z1);
    buildEdge(r, "E", x1, z0, x1, z1);

    /* ---------- BESPOKE CAD-ORIENTED 3D FURNITURE ---------- */
    if (r.kind === "bedroom") {
      const bw = r.bedWall || "N";
      let bedAngle = 0;
      let bx = rx, bz = rz;
      const mW = 1.65; // bed width ~4.8ft
      const mL = 1.95; // bed length ~5.7ft

      if (bw === "N") { bedAngle = 0; bz = z0 + mL / 2 + 0.2; }
      else if (bw === "S") { bedAngle = Math.PI; bz = z1 - mL / 2 - 0.2; }
      else if (bw === "W") { bedAngle = Math.PI / 2; bx = x0 + mL / 2 + 0.2; }
      else if (bw === "E") { bedAngle = -Math.PI / 2; bx = x1 - mL / 2 - 0.2; }

      const bedGroup = new THREE.Group();
      bedGroup.position.set(bx, FLOOR_Y, bz);
      bedGroup.rotation.y = bedAngle;
      const base = new THREE.Mesh(new THREE.BoxGeometry(mW, 0.26, mL), matWoodDark);
      base.position.y = 0.13; base.castShadow = true; bedGroup.add(base);
      const matt = new THREE.Mesh(new THREE.BoxGeometry(mW - 0.08, 0.16, mL - 0.08), matFabricLight);
      matt.position.y = 0.3; matt.castShadow = true; bedGroup.add(matt);
      const duvet = new THREE.Mesh(new THREE.BoxGeometry(mW - 0.04, 0.1, mL * 0.56), matFabricTaupe);
      duvet.position.set(0, 0.36, mL * 0.18); duvet.castShadow = true; bedGroup.add(duvet);
      [-0.4, 0.4].forEach((px) => {
        const pil = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.1, 0.34), matFabricLight);
        pil.position.set(px, 0.42, -mL * 0.34); bedGroup.add(pil);
      });
      const hb = new THREE.Mesh(new THREE.BoxGeometry(mW + 0.08, 0.68, 0.1), matWood);
      hb.position.set(0, 0.38, -mL / 2); hb.castShadow = true; bedGroup.add(hb);
      /* Twin nightstands + warm bedside lamps */
      [-1, 1].forEach((side) => {
        const ns = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.32, 0.34), matWood);
        ns.position.set(side * (mW / 2 + 0.26), 0.16, -mL / 2 + 0.22);
        bedGroup.add(ns);
        const lamp = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 0.18, 10), matPuja);
        lamp.position.set(side * (mW / 2 + 0.26), 0.4, -mL / 2 + 0.22);
        bedGroup.add(lamp);
      });
      root.add(bedGroup);

      /* Wardrobe placed on exact brochure wardWall — trimmed clear of doors! */
      const ww = r.wardWall || "E";
      const wdThick = 0.36;
      if (ww === "E") addBox(x1 - wdThick / 2 - 0.08, FLOOR_Y + 0.52, rz, wdThick, 1.04, Math.min(rd * 0.44, 1.55), matWood);
      else if (ww === "W") addBox(x0 + wdThick / 2 + 0.08, FLOOR_Y + 0.52, rz - 0.28, wdThick, 1.04, Math.min(rd * 0.42, 1.48), matWood);
      else if (ww === "N") addBox(rx, FLOOR_Y + 0.52, z0 + wdThick / 2 + 0.08, Math.min(rw * 0.48, 1.65), 1.04, wdThick, matWood);
      else if (ww === "S") addBox(rx + (r.chairCorner ? 0.55 : 0.25), FLOOR_Y + 0.52, z1 - wdThick / 2 - 0.08, Math.min(rw * 0.44, 1.5), 1.04, wdThick, matWood);

      if (r.hasChair) {
        const cx = r.chairCorner === "NW" ? x0 + 0.62 : x0 + 0.65;
        const cz = r.chairCorner === "NW" ? z0 + 0.68 : z1 - 0.68;
        addBox(cx, FLOOR_Y + 0.24, cz, 0.5, 0.36, 0.5, matFabricSage, 0.45);
      }
    } else if (r.kind === "living") {
      const horiz = rw >= rd;
      const sw = r.sofaWall || "E";
      /* Sofa lounge zone */
      const sCx = sw === "E" ? rx + rw * 0.2 : sw === "W" ? rx - rw * 0.2 : rx;
      const sCz = sw === "N" ? rz - rd * 0.2 : rz;
      const dCx = sw === "E" ? rx - rw * 0.26 : sw === "W" ? rx + rw * 0.26 : rx;
      const dCz = sw === "N" ? rz + rd * 0.26 : rz;

      /* Area rug */
      addBox(sCx, FLOOR_Y + 0.015, sCz, horiz ? rw * 0.44 : rw * 0.72, 0.025, horiz ? rd * 0.62 : rd * 0.44, matRug);
      /* L-Sectional Sofa */
      if (sw === "E") {
        addBox(x1 - 0.56, FLOOR_Y + 0.22, sCz, 0.72, 0.28, Math.min(rd * 0.58, 2.3), matFabricLight);
        addBox(x1 - 0.25, FLOOR_Y + 0.4, sCz, 0.16, 0.32, Math.min(rd * 0.58, 2.3), matFabricLight);
        addBox(sCx + 0.1, FLOOR_Y + 0.22, sCz + 0.88, 1.35, 0.28, 0.7, matFabricLight);
        addBox(sCx - 0.12, FLOOR_Y + 0.18, sCz - 0.08, 0.52, 0.16, 0.82, matMarble);
        addBox(sCx - 0.72, FLOOR_Y + 0.24, sCz - 0.45, 0.54, 0.3, 0.54, matFabricSage, 0.45);
        addBox(sCx - 0.72, FLOOR_Y + 0.24, sCz + 0.38, 0.54, 0.3, 0.54, matFabricSage, -0.45);
      } else if (sw === "W") {
        addBox(x0 + 0.56, FLOOR_Y + 0.22, sCz, 0.72, 0.28, Math.min(rd * 0.58, 2.3), matFabricLight);
        addBox(x0 + 0.25, FLOOR_Y + 0.4, sCz, 0.16, 0.32, Math.min(rd * 0.58, 2.3), matFabricLight);
        addBox(sCx - 0.1, FLOOR_Y + 0.22, sCz - 0.88, 1.35, 0.28, 0.7, matFabricLight);
        addBox(sCx + 0.12, FLOOR_Y + 0.18, sCz + 0.05, 0.52, 0.16, 0.82, matMarble);
        addBox(sCx + 0.72, FLOOR_Y + 0.24, sCz - 0.4, 0.54, 0.3, 0.54, matFabricSage, -0.4);
        addBox(sCx + 0.72, FLOOR_Y + 0.24, sCz + 0.42, 0.54, 0.3, 0.54, matFabricSage, 0.4);
      } else {
        addBox(sCx, FLOOR_Y + 0.22, z0 + 0.56, Math.min(rw * 0.62, 2.2), 0.28, 0.72, matFabricLight);
        addBox(sCx, FLOOR_Y + 0.4, z0 + 0.25, Math.min(rw * 0.62, 2.2), 0.32, 0.16, matFabricLight);
        addBox(sCx + 0.82, FLOOR_Y + 0.22, sCz + 0.12, 0.7, 0.28, 1.3, matFabricLight);
        addBox(sCx - 0.1, FLOOR_Y + 0.18, sCz + 0.1, 0.78, 0.16, 0.5, matMarble);
        addBox(sCx - 0.45, FLOOR_Y + 0.24, sCz + 0.72, 0.52, 0.3, 0.52, matFabricSage, 0.35);
        addBox(sCx + 0.38, FLOOR_Y + 0.24, sCz + 0.72, 0.52, 0.3, 0.52, matFabricSage, -0.35);
      }
      /* 6-Seater Marble Dining Table + Chairs */
      const dtW = horiz ? 1.05 : 1.55;
      const dtD = horiz ? 1.65 : 1.0;
      addBox(dCx, FLOOR_Y + 0.38, dCz, dtW, 0.07, dtD, matMarble);
      addBox(dCx, FLOOR_Y + 0.19, dCz, dtW * 0.22, 0.36, dtD * 0.55, matWoodDark);
      [-0.52, 0, 0.52].forEach((off) => {
        if (horiz) {
          addBox(dCx - dtW / 2 - 0.2, FLOOR_Y + 0.22, dCz + off, 0.28, 0.34, 0.3, matWood);
          addBox(dCx + dtW / 2 + 0.2, FLOOR_Y + 0.22, dCz + off, 0.28, 0.34, 0.3, matWood);
        } else {
          addBox(dCx + off, FLOOR_Y + 0.22, dCz - dtD / 2 - 0.2, 0.3, 0.34, 0.28, matWood);
          addBox(dCx + off, FLOOR_Y + 0.22, dCz + dtD / 2 + 0.2, 0.3, 0.34, 0.28, matWood);
        }
      });
    } else if (r.kind === "kitchen") {
      const kw = r.kitchenWall || "N";
      const sw = r.sideWall || "W";
      /* Main granite platform wall */
      if (kw === "N") {
        addBox(rx, FLOOR_Y + 0.28, z0 + 0.38, rw - 0.32, 0.54, 0.58, matWood);
        addBox(rx, FLOOR_Y + 0.57, z0 + 0.38, rw - 0.28, 0.06, 0.62, matGranite);
        addBox(rx, FLOOR_Y + 0.61, z0 + 0.38, 0.62, 0.04, 0.4, matPlinth); // 4-burner hob
      } else if (kw === "S") {
        addBox(rx, FLOOR_Y + 0.28, z1 - 0.38, rw - 0.32, 0.54, 0.58, matWood);
        addBox(rx, FLOOR_Y + 0.57, z1 - 0.38, rw - 0.28, 0.06, 0.62, matGranite);
        addBox(rx, FLOOR_Y + 0.61, z1 - 0.38, 0.62, 0.04, 0.4, matPlinth);
      } else if (kw === "W") {
        addBox(x0 + 0.38, FLOOR_Y + 0.28, rz, 0.58, 0.54, rd - 0.32, matWood);
        addBox(x0 + 0.38, FLOOR_Y + 0.57, rz, 0.62, 0.06, rd - 0.28, matGranite);
        addBox(x0 + 0.38, FLOOR_Y + 0.61, rz, 0.4, 0.04, 0.62, matPlinth);
      }
      /* L-return platform + SS sink */
      if (sw === "W") {
        addBox(x0 + 0.38, FLOOR_Y + 0.28, rz, 0.58, 0.54, rd * 0.68, matWood);
        addBox(x0 + 0.38, FLOOR_Y + 0.57, rz, 0.62, 0.06, rd * 0.7, matGranite);
        addBox(x0 + 0.38, FLOOR_Y + 0.61, rz, 0.38, 0.04, 0.52, matSteel);
      } else if (sw === "E") {
        addBox(x1 - 0.38, FLOOR_Y + 0.28, rz, 0.58, 0.54, rd * 0.68, matWood);
        addBox(x1 - 0.38, FLOOR_Y + 0.57, rz, 0.62, 0.06, rd * 0.7, matGranite);
        addBox(x1 - 0.38, FLOOR_Y + 0.61, rz, 0.38, 0.04, 0.52, matSteel);
      } else if (sw === "S") {
        addBox(rx, FLOOR_Y + 0.28, z1 - 0.38, rw * 0.68, 0.54, 0.58, matWood);
        addBox(rx, FLOOR_Y + 0.57, z1 - 0.38, rw * 0.7, 0.06, 0.62, matGranite);
        addBox(rx, FLOOR_Y + 0.61, z1 - 0.38, 0.52, 0.04, 0.38, matSteel);
      }
      /* Refrigerator placed clear of Wash Area door */
      addBox(x1 - 0.42, FLOOR_Y + 0.54, kw === "W" ? z0 + 0.46 : (kw === "S" ? z0 + 0.44 : z1 - 0.44), 0.5, 1.08, 0.5, matSteel);
    } else if (r.kind === "toilet") {
      const wcw = r.wcWall || "N";
      const wx = wcw === "W" ? x0 + 0.38 : wcw === "E" ? x1 - 0.38 : rx - rw * 0.2;
      const wz = wcw === "N" ? z0 + 0.38 : wcw === "S" ? z1 - 0.38 : rz - rd * 0.16;
      addBox(wx, FLOOR_Y + 0.2, wz, 0.36, 0.34, 0.46, matCeramic);
      addBox(rx + rw * 0.18, FLOOR_Y + 0.34, wz, 0.46, 0.4, 0.38, matWood);
      addBox(rx + rw * 0.18, FLOOR_Y + 0.56, wz, 0.5, 0.05, 0.4, matMarble);
      addBox(rx, FLOOR_Y + 0.48, wcw === "N" ? z1 - 0.55 : z0 + 0.55, rw - 0.22, 0.86, 0.045, matRailGlass);
    } else if (r.kind === "wash") {
      addBox(x0 + 0.44, FLOOR_Y + 0.36, z0 + 0.46, 0.54, 0.66, 0.52, matSteel);
      addBox(x1 - 0.42, FLOOR_Y + 0.32, z1 - 0.42, 0.5, 0.46, 0.42, matCeramic);
    } else if (r.kind === "vanity") {
      /* Handwash basin counter recessed off passage */
      addBox(rx, FLOOR_Y + 0.32, rz, Math.min(rw * 0.66, 1.05), 0.44, Math.min(rd * 0.55, 0.46), matWood);
      addBox(rx, FLOOR_Y + 0.55, rz, Math.min(rw * 0.7, 1.1), 0.05, Math.min(rd * 0.6, 0.5), matMarble);
      addBox(rx, FLOOR_Y + 0.6, rz, 0.34, 0.08, 0.28, matCeramic);
    } else if (r.kind === "store") {
      addBox(rx, FLOOR_Y + 0.52, z0 + 0.28, rw - 0.26, 0.98, 0.32, matWood);
    } else if (r.kind === "puja") {
      addBox(rx, FLOOR_Y + 0.42, z0 + 0.32, Math.min(rw * 0.72, 0.9), 0.76, 0.36, matPuja);
    } else if (r.kind === "lift") {
      addBox(rx, FLOOR_Y + 0.56, rz, rw - 0.32, 1.06, rd - 0.32, matShaft);
      addBox(rx, FLOOR_Y + 0.52, z0 + 0.14, rw * 0.52, 0.96, 0.08, matSteel);
      addBox(rx, FLOOR_Y + 1.08, rz, rw - 0.26, 0.05, rd - 0.26, matPlinthTrim);
    }

    /* Crisp floating room dimension label — scaled to room width so neighbors never touch */
    if (!r.hideLabel && rw >= 1.1 && rd >= 0.85) {
      createRoomLabel(r.name, r.dim, rx, rz, r.kind === "toilet" || r.kind === "store" ? 1.5 : 1.72, rw);
    }
  });

  /* Subtle glowing champagne-gold Main Entry chevron cone (no duplicate overlapping text!) */
  if (unit.entry) {
    const ex = ox + unit.entry.x * FT;
    const ez = oz + unit.entry.z * FT;
    const cone = new THREE.Mesh(
      new THREE.ConeGeometry(0.32, 0.62, 4),
      new THREE.MeshStandardMaterial({ color: 0xc9a864, emissive: 0xc9a864, emissiveIntensity: 0.72, roughness: 0.28 })
    );
    cone.rotation.x = unit.entry.dir === "S" ? Math.PI / 2 : unit.entry.dir === "N" ? -Math.PI / 2 : 0;
    cone.rotation.z = unit.entry.dir === "W" ? Math.PI / 2 : unit.entry.dir === "E" ? -Math.PI / 2 : 0;
    cone.position.set(ex, 0.55, ez);
    root.add(cone);
  }

  function setLabelsVisible(v) {
    labelGroup.visible = Boolean(v);
  }

  return { group: root, pickables, setLabelsVisible, width: W, depth: D };
};
