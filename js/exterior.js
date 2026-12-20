/* =========================================================================
   ĀTHA ICON — Procedural 3D Architectural Exterior Complex
   Matches brochure elevation (14 residential floors + ground shops, Wing A/B/C,
   chamfered balcony bays, teak soffits, curved corner road, garden & hall).
   World scale: 1 unit ≈ 1 meter.
   ========================================================================= */

window.buildAthaExterior = function (TEX) {
  const group = new THREE.Group();
  group.name = "AthaComplex";

  const PODIUM_H = 4.5;
  const FLOOR_H = 3.0;
  const FLOORS = 14;
  const TOWER_TOP = PODIUM_H + FLOORS * FLOOR_H; // 46.5m

  /* Shared PBR Materials */
  const plasterTex = TEX.createPlaster();
  const teakTex = TEX.createTeak();
  const railTex = TEX.createBalustrade();
  const mosaicTex = TEX.createChinaMosaic();
  const roadTex = TEX.createRoad();
  const paverTex = TEX.createPavers();
  const lawnTex = TEX.createLawn();

  const matPlaster = new THREE.MeshStandardMaterial({
    color: 0xf4eee4,
    map: plasterTex,
    roughness: 0.82,
    metalness: 0.04
  });
  const matSlabEdge = new THREE.MeshStandardMaterial({
    color: 0xf7f2ea,
    roughness: 0.72,
    metalness: 0.05
  });
  const matDarkFrame = new THREE.MeshStandardMaterial({
    color: 0x26292e,
    roughness: 0.45,
    metalness: 0.55
  });
  const matRecessWall = new THREE.MeshStandardMaterial({
    color: 0x6f6861,
    roughness: 0.85,
    metalness: 0.08
  });
  const matTeak = new THREE.MeshStandardMaterial({
    color: 0xc29972,
    map: teakTex,
    roughness: 0.68,
    metalness: 0.06
  });
  const matRail = new THREE.MeshStandardMaterial({
    color: 0xe6dcc9,
    map: railTex,
    transparent: true,
    opacity: 0.92,
    roughness: 0.35,
    metalness: 0.25,
    side: THREE.DoubleSide
  });
  const matMosaic = new THREE.MeshStandardMaterial({
    color: 0xdfd8cd,
    map: mosaicTex,
    roughness: 0.88,
    metalness: 0.04
  });
  const matGold = new THREE.MeshStandardMaterial({
    color: 0xc8a968,
    roughness: 0.32,
    metalness: 0.78
  });
  const matPaver = new THREE.MeshStandardMaterial({
    color: 0xcbc4b8,
    map: paverTex,
    roughness: 0.92,
    metalness: 0.02
  });
  const matLawn = new THREE.MeshStandardMaterial({
    color: 0x6c8649,
    map: lawnTex,
    roughness: 0.95,
    metalness: 0.0
  });
  const matRoad = new THREE.MeshStandardMaterial({
    color: 0x454a52,
    map: roadTex,
    roughness: 0.88,
    metalness: 0.08
  });
  const matSidewalk = new THREE.MeshStandardMaterial({
    color: 0xbcb6aa,
    roughness: 0.88,
    metalness: 0.04
  });
  const matFoliageDark = new THREE.MeshStandardMaterial({
    color: 0x3b522a,
    roughness: 0.88
  });
  const matFoliageLight = new THREE.MeshStandardMaterial({
    color: 0x587237,
    roughness: 0.86
  });
  const matTrunk = new THREE.MeshStandardMaterial({
    color: 0x5b4634,
    roughness: 0.92
  });
  const matLampBulb = new THREE.MeshStandardMaterial({
    color: 0xffe4ad,
    emissive: 0xffc668,
    emissiveIntensity: 1.6,
    roughness: 0.2
  });
  const matCarGlass = new THREE.MeshStandardMaterial({
    color: 0x1e2b36,
    roughness: 0.14,
    metalness: 0.85
  });
  const matHeadlight = new THREE.MeshStandardMaterial({
    color: 0xfff5d6,
    emissive: 0xffe49e,
    emissiveIntensity: 1.4
  });
  const matTaillight = new THREE.MeshStandardMaterial({
    color: 0xd9382e,
    emissive: 0xd9382e,
    emissiveIntensity: 1.2
  });

  /* Window lighting materials (varied intensities toggled by dusk/golden/day) */
  const winMaterials = [];
  const winPalettes = [
    { c: 0x324250, e: 0xffcb78, i: 1.25 }, // warm living room lit
    { c: 0x2d3d4a, e: 0xffb95c, i: 0.95 }, // cozy amber
    { c: 0x3d4d5a, e: 0xffdca0, i: 0.55 }, // soft curtain glow
    { c: 0x233340, e: 0x1f3347, i: 0.15 }  // quiet twilight sky reflection
  ];
  winPalettes.forEach((p) => {
    const m = new THREE.MeshStandardMaterial({
      color: p.c,
      emissive: p.e,
      emissiveIntensity: p.i,
      roughness: 0.18,
      metalness: 0.65
    });
    m.userData.duskIntensity = p.i;
    m.userData.baseColor = p.c;
    winMaterials.push(m);
  });

  const shopMaterials = [];
  const floorBands = []; // floor highlight refs { floor: 1..14, meshes: [] }

  /* -----------------------------------------------------------------------
     1. GROUND SITE, DUAL ROADS (18.00m Wide Road + TP Wide Road) & CURB
     ----------------------------------------------------------------------- */
  const basePlane = new THREE.Mesh(
    new THREE.PlaneGeometry(360, 360),
    new THREE.MeshStandardMaterial({ color: 0x2d352e, roughness: 1.0 })
  );
  basePlane.rotation.x = -Math.PI / 2;
  basePlane.position.y = -0.18;
  basePlane.receiveShadow = true;
  group.add(basePlane);

  /* Plot plinth paved surface */
  const plotPad = new THREE.Mesh(new THREE.BoxGeometry(84, 0.34, 52), matPaver);
  plotPad.position.set(2, -0.02, -6);
  plotPad.receiveShadow = true;
  group.add(plotPad);

  /* 18.00 Meter Wide Road (front along +Z) */
  const mainRoad = new THREE.Mesh(new THREE.BoxGeometry(240, 0.16, 15), matRoad);
  mainRoad.position.set(18, -0.06, 25.5);
  mainRoad.receiveShadow = true;
  group.add(mainRoad);

  /* Opposite green verge matching brochure front foreground */
  const frontVerge = new THREE.Mesh(new THREE.BoxGeometry(240, 0.24, 18), matLawn);
  frontVerge.position.set(18, -0.02, 42);
  frontVerge.receiveShadow = true;
  group.add(frontVerge);

  /* TP Wide Road (left side along -X) */
  const tpRoad = new THREE.Mesh(new THREE.BoxGeometry(14, 0.16, 180), matRoad);
  tpRoad.position.set(-45, -0.06, -18);
  tpRoad.rotation.z = 0;
  tpRoad.receiveShadow = true;
  group.add(tpRoad);

  /* Smooth rounded road apron connecting TP Road -> 18m Road */
  const cornerApron = new THREE.Mesh(new THREE.CylinderGeometry(16, 16, 0.15, 24), matRoad);
  cornerApron.position.set(-36, -0.065, 19);
  cornerApron.receiveShadow = true;
  group.add(cornerApron);

  /* Median planter strip + streetlights along 18m road */
  const medianMain = new THREE.Mesh(new THREE.BoxGeometry(140, 0.28, 0.9), matFoliageLight);
  medianMain.position.set(22, 0.08, 25.5);
  group.add(medianMain);

  const medianTP = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.28, 96), matFoliageLight);
  medianTP.position.set(-45, 0.08, -26);
  group.add(medianTP);

  /* Raised front sidewalk apron beneath shop arcade */
  const frontWalk = new THREE.Mesh(new THREE.BoxGeometry(74, 0.36, 6.2), matSidewalk);
  frontWalk.position.set(0, 0.04, 15.2);
  frontWalk.receiveShadow = true;
  group.add(frontWalk);

  const tpWalk = new THREE.Mesh(new THREE.BoxGeometry(5.5, 0.36, 36), matSidewalk);
  tpWalk.position.set(-35.2, 0.04, 0);
  tpWalk.receiveShadow = true;
  group.add(tpWalk);

  /* Green perimeter lawn & manicured hedges */
  const frontHedge = new THREE.Mesh(new THREE.BoxGeometry(66, 0.72, 1.0), matFoliageDark);
  frontHedge.position.set(2, 0.42, 17.6);
  frontHedge.castShadow = true;
  group.add(frontHedge);

  /* Rear Landscape Garden & Common Plot (matching Ground Floor Plan!) */
  const gardenLawn = new THREE.Mesh(new THREE.BoxGeometry(36, 0.22, 19), matLawn);
  gardenLawn.position.set(-14, 0.16, -21.5);
  gardenLawn.receiveShadow = true;
  group.add(gardenLawn);

  /* Paved diagonal walkways inside garden */
  const walkPath = new THREE.Mesh(new THREE.BoxGeometry(28, 0.26, 2.2), matSidewalk);
  walkPath.position.set(-14, 0.16, -18.5);
  walkPath.rotation.y = 0.08;
  group.add(walkPath);

  /* Rear/side compound wall */
  const matWall = new THREE.MeshStandardMaterial({ color: 0xded7cb, roughness: 0.85 });
  const rearWall = new THREE.Mesh(new THREE.BoxGeometry(84, 1.6, 0.45), matWall);
  rearWall.position.set(2, 0.8, -32);
  rearWall.castShadow = true;
  group.add(rearWall);

  const eastWall = new THREE.Mesh(new THREE.BoxGeometry(0.45, 1.6, 48), matWall);
  eastWall.position.set(43.8, 0.8, -8);
  group.add(eastWall);

  /* Corner Monument Sign ("ĀTHA ICON") */
  const signTex = TEX.createMonumentSign();
  const signGroup = new THREE.Group();
  signGroup.position.set(-34.2, 0, 14.8);
  signGroup.rotation.y = -Math.PI / 4;
  const signBody = new THREE.Mesh(
    new THREE.BoxGeometry(5.6, 2.7, 0.55),
    new THREE.MeshStandardMaterial({ color: 0x22252a, roughness: 0.45, metalness: 0.45 })
  );
  signBody.position.y = 1.5;
  signBody.castShadow = true;
  signGroup.add(signBody);
  const signFace = new THREE.Mesh(
    new THREE.PlaneGeometry(5.2, 2.45),
    new THREE.MeshStandardMaterial({ map: signTex, emissive: 0x9e8048, emissiveMap: signTex, emissiveIntensity: 0.35, roughness: 0.35 })
  );
  signFace.position.set(0, 1.5, 0.29);
  signGroup.add(signFace);
  const signBase = new THREE.Mesh(new THREE.BoxGeometry(6.4, 0.4, 1.2), matPlaster);
  signBase.position.y = 0.2;
  signGroup.add(signBase);
  group.add(signGroup);

  /* -----------------------------------------------------------------------
     2. HELPER: SCULPTED MODERN TREES, LAMPS, CARS & BENCHES
     ----------------------------------------------------------------------- */
  function addTree(x, z, scale, style) {
    const t = new THREE.Group();
    const s = scale || 1;
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.16 * s, 0.24 * s, 2.8 * s, 7), matTrunk);
    trunk.position.y = 1.4 * s;
    trunk.castShadow = true;
    t.add(trunk);
    if (style === "layered") {
      for (let i = 0; i < 3; i++) {
        const crown = new THREE.Mesh(
          new THREE.CylinderGeometry((0.4 + i * 0.45) * s, (1.8 - i * 0.25) * s, 1.15 * s, 9),
          i === 2 ? matFoliageLight : matFoliageDark
        );
        crown.position.y = (3.1 + i * 1.05) * s;
        crown.castShadow = true;
        t.add(crown);
      }
    } else {
      const puffs = [
        [0, 3.6, 0, 1.75, matFoliageDark],
        [0.95, 3.2, 0.55, 1.18, matFoliageLight],
        [-0.85, 3.3, -0.45, 1.25, matFoliageDark],
        [0.15, 4.5, -0.25, 1.2, matFoliageLight]
      ];
      puffs.forEach(([px, py, pz, r, m]) => {
        const puff = new THREE.Mesh(new THREE.DodecahedronGeometry(r * s, 1), m);
        puff.position.set(px * s, py * s, pz * s);
        puff.castShadow = true;
        t.add(puff);
      });
    }
    t.position.set(x, 0, z);
    group.add(t);
  }

  /* Sidewalk avenue trees matching brochure front & boundary */
  [-24, -10, 4, 18, 30].forEach((x, idx) => addTree(x, 15.8, 1.0 + (idx % 2) * 0.14, "layered"));
  [-34.8, -34.8, -34.8].forEach((x, i) => addTree(x, -2 - i * 10, 0.95, "layered"));
  /* Rear garden & boundary trees */
  [
    [-30, -29, 1.3], [-22, -29, 1.15], [-14, -29, 1.4], [-6, -29, 1.1],
    [4, -29, 1.25], [14, -29, 1.1], [24, -29, 1.35], [34, -29, 1.2],
    [40, -22, 1.25], [40, -10, 1.15], [40, 2, 1.2], [40, 11, 1.1]
  ].forEach(([x, z, s], i) => addTree(x, z, s, i % 3 === 0 ? "layered" : "round"));

  /* Streetlights along roads */
  function addLamp(x, z, h, doubleArm) {
    const g = new THREE.Group();
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.12, h, 7), matDarkFrame);
    pole.position.y = h / 2;
    g.add(pole);
    const armDirs = doubleArm ? [-1, 1] : [1];
    armDirs.forEach((d) => {
      const arm = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.08, 0.08), matDarkFrame);
      arm.position.set(d * 0.65, h, 0);
      g.add(arm);
      const bulb = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.1, 0.2), matLampBulb);
      bulb.position.set(d * 1.15, h - 0.08, 0);
      g.add(bulb);
    });
    g.position.set(x, 0, z);
    group.add(g);
  }
  [-18, 2, 22, 42].forEach((x) => addLamp(x, 25.5, 6.2, true));
  [-8, -28, -48].forEach((z) => {
    const lg = new THREE.Group();
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.12, 6.2, 7), matDarkFrame);
    pole.position.y = 3.1;
    lg.add(pole);
    const bulb = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.1, 0.55), matLampBulb);
    bulb.position.set(0, 6.1, 0);
    lg.add(bulb);
    lg.position.set(-45, 0, z);
    group.add(lg);
  });

  /* Garden bollard lights + benches */
  [-24, -18, -12, -6].forEach((x) => {
    const boll = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.85, 8), matDarkFrame);
    boll.position.set(x, 0.55, -17.2);
    group.add(boll);
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.16, 8), matLampBulb);
    cap.position.set(x, 0.94, -17.2);
    group.add(cap);
  });
  [-22, -14].forEach((x) => {
    const bench = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.45, 0.62), matTeak);
    bench.position.set(x, 0.45, -19.8);
    bench.castShadow = true;
    group.add(bench);
  });

  /* Stylized modern cars (roads + allotted parking bays) */
  function addCar(x, z, rotY, colorHex, litLights) {
    const car = new THREE.Group();
    const paint = new THREE.MeshStandardMaterial({ color: colorHex, roughness: 0.25, metalness: 0.72 });
    const body = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.68, 1.82), paint);
    body.position.y = 0.62;
    body.castShadow = true;
    car.add(body);
    const cabin = new THREE.Mesh(new THREE.BoxGeometry(2.25, 0.58, 1.54), matCarGlass);
    cabin.position.set(-0.2, 1.18, 0);
    cabin.castShadow = true;
    car.add(cabin);
    const roof = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.08, 1.48), paint);
    roof.position.set(-0.2, 1.49, 0);
    car.add(roof);
    const wheelGeo = new THREE.CylinderGeometry(0.32, 0.32, 0.24, 12);
    const wheelMat = new THREE.MeshStandardMaterial({ color: 0x181a1c, roughness: 0.8 });
    [[-1.3, 0.88], [1.3, 0.88], [-1.3, -0.88], [1.3, -0.88]].forEach(([wx, wz]) => {
      const wh = new THREE.Mesh(wheelGeo, wheelMat);
      wh.rotation.x = Math.PI / 2;
      wh.position.set(wx, 0.32, wz);
      car.add(wh);
    });
    if (litLights) {
      [-0.62, 0.62].forEach((lz) => {
        const hl = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.14, 0.32), matHeadlight);
        hl.position.set(2.12, 0.68, lz);
        car.add(hl);
        const tl = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.14, 0.32), matTaillight);
        tl.position.set(-2.12, 0.68, lz);
        car.add(tl);
      });
    }
    car.position.set(x, 0.06, z);
    car.rotation.y = rotY;
    group.add(car);
  }
  /* Road cars matching brochure render */
  addCar(-14, 29.8, 0, 0x262b30, true);
  addCar(12, 21.8, Math.PI, 0xe9e6df, true);
  addCar(28, 29.8, 0, 0xc9cdd0, true);
  addCar(-48.8, -6, Math.PI / 2, 0x3f4c59, true);
  /* Front shop customer bays */
  addCar(-6, 15.6, Math.PI / 2, 0xd8d5ce, false);
  addCar(8, 15.6, Math.PI / 2, 0x323942, false);
  addCar(22, 15.6, Math.PI / 2, 0xa89f90, false);
  /* Rear allotted parking bays */
  [-18, -11, -4, 16, 22, 28].forEach((px, i) => {
    const colors = [0xe8e4dc, 0x2e353d, 0x7a8086, 0xd2cec6, 0x454e56, 0xbdb7aa];
    addCar(px, -7.2, Math.PI / 2, colors[i % colors.length], false);
  });
  addCar(18, -26.5, 0, 0xe5e2db, false);
  addCar(24, -26.5, 0, 0x2d3238, false);

  /* -----------------------------------------------------------------------
     3. GROUND FLOOR COMMERCIAL RETAIL ARCADE (28 SHOPS) + MULTIPURPOSE HALL
     ----------------------------------------------------------------------- */
  const shopLabels = [
    "CAFE", "STUDIO", "ATELIER", "OPTICS", "SALON", "CORNER MART",
    "BOUTIQUE", "BAKERY", "INTERIORS", "PHARMACY", "JEWELS", "LOUNGE",
    "FLORIST", "BOOKS", "GALLERY", "WATCHES", "WEAR", "TECH HUB",
    "DECOR", "SPICE", "TRAVEL", "STYLE"
  ];
  const shopAccents = ["#2F4356", "#6A4E3B", "#3B5240", "#5C3D4A", "#3D444D"];

  /* Main front arcade podium under Wing A & Wing B */
  const podiumCore = new THREE.Mesh(new THREE.BoxGeometry(61, PODIUM_H, 16), matPlaster);
  podiumCore.position.set(1, PODIUM_H / 2, 2.5);
  podiumCore.castShadow = true;
  podiumCore.receiveShadow = true;
  group.add(podiumCore);

  /* TP Road left L-wing (Shops 01–06 wrapping corner!) */
  const tpShopWing = new THREE.Mesh(new THREE.BoxGeometry(10.5, PODIUM_H, 24), matPlaster);
  tpShopWing.position.set(-28.5, PODIUM_H / 2, -1.5);
  tpShopWing.castShadow = true;
  tpShopWing.receiveShadow = true;
  group.add(tpShopWing);

  /* Crisp projecting ivory retail canopy wrapping both roads */
  const frontCanopy = new THREE.Mesh(new THREE.BoxGeometry(65.5, 0.72, 3.6), matSlabEdge);
  frontCanopy.position.set(-0.6, PODIUM_H - 0.15, 11.4);
  frontCanopy.castShadow = true;
  group.add(frontCanopy);

  const tpCanopy = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.72, 27), matSlabEdge);
  tpCanopy.position.set(-34.6, PODIUM_H - 0.15, -1.2);
  tpCanopy.castShadow = true;
  group.add(tpCanopy);

  /* Front shops 07–28 illuminated storefronts */
  const frontShopCount = 15;
  const shopW = 58 / frontShopCount;
  for (let i = 0; i < frontShopCount; i++) {
    const tex = TEX.createShopfront(shopLabels[i % shopLabels.length], shopAccents[i % shopAccents.length]);
    const sm = new THREE.MeshStandardMaterial({
      map: tex,
      emissiveMap: tex,
      emissive: 0xffd28c,
      emissiveIntensity: 0.72,
      roughness: 0.28,
      metalness: 0.22
    });
    sm.userData.duskIntensity = 0.72;
    shopMaterials.push(sm);
    const panel = new THREE.Mesh(new THREE.PlaneGeometry(shopW - 0.28, PODIUM_H - 0.65), sm);
    panel.position.set(-26 + (i + 0.5) * shopW, (PODIUM_H - 0.5) / 2 + 0.12, 10.58);
    group.add(panel);
  }
  /* Side TP Wide Road shops 01–05 */
  for (let i = 0; i < 5; i++) {
    const tex = TEX.createShopfront(shopLabels[(i + 5) % shopLabels.length], shopAccents[(i + 2) % shopAccents.length]);
    const sm = new THREE.MeshStandardMaterial({
      map: tex,
      emissiveMap: tex,
      emissive: 0xffd28c,
      emissiveIntensity: 0.68,
      roughness: 0.28,
      metalness: 0.22
    });
    sm.userData.duskIntensity = 0.68;
    shopMaterials.push(sm);
    const panel = new THREE.Mesh(new THREE.PlaneGeometry(4.3, PODIUM_H - 0.65), sm);
    panel.rotation.y = -Math.PI / 2;
    panel.position.set(-33.82, (PODIUM_H - 0.5) / 2 + 0.12, -10.5 + i * 4.6);
    group.add(panel);
  }

  /* Multipurpose Hall & Gym Pavilion in Rear Courtyard */
  const hallGroup = new THREE.Group();
  hallGroup.position.set(2, 0, -21);
  const hallBody = new THREE.Mesh(new THREE.BoxGeometry(11.5, 4.2, 7.6), matPlaster);
  hallBody.position.y = 2.1;
  hallBody.castShadow = true;
  hallBody.receiveShadow = true;
  hallGroup.add(hallBody);
  const hallGlass = new THREE.Mesh(
    new THREE.BoxGeometry(9.6, 2.8, 7.72),
    winMaterials[0]
  );
  hallGlass.position.y = 1.8;
  hallGroup.add(hallGlass);
  const hallRoof = new THREE.Mesh(new THREE.BoxGeometry(13, 0.55, 9), matSlabEdge);
  hallRoof.position.y = 4.4;
  hallRoof.castShadow = true;
  hallGroup.add(hallRoof);
  const hallDeck = new THREE.Mesh(new THREE.BoxGeometry(11.8, 0.12, 7.8), matMosaic);
  hallDeck.position.y = 4.72;
  hallGroup.add(hallDeck);
  /* Subtle gold pergola fins over hall terrace */
  for (let px = -4; px <= 4; px += 1.6) {
    const fin = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.26, 6.2), matGold);
    fin.position.set(px, 6.8, 0);
    hallGroup.add(fin);
  }
  [-4.2, 4.2].forEach((px) => {
    [-2.8, 2.8].forEach((pz) => {
      const col = new THREE.Mesh(new THREE.BoxGeometry(0.22, 2.2, 0.22), matDarkFrame);
      col.position.set(px, 5.75, pz);
      hallGroup.add(col);
    });
  });
  group.add(hallGroup);

  /* Children's Play Area (turf pad + modern slide & swings) */
  const playPad = new THREE.Mesh(new THREE.BoxGeometry(8.5, 0.26, 6.5), new THREE.MeshStandardMaterial({ color: 0x6f8b4e, roughness: 0.94 }));
  playPad.position.set(-10.5, 0.18, -23.5);
  group.add(playPad);
  const slideTower = new THREE.Mesh(new THREE.BoxGeometry(1.6, 2.2, 1.6), matTeak);
  slideTower.position.set(-12.2, 1.2, -23.5);
  slideTower.castShadow = true;
  group.add(slideTower);
  const slideRamp = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.16, 0.9), matGold);
  slideRamp.position.set(-10.3, 1.0, -23.5);
  slideRamp.rotation.z = -0.58;
  group.add(slideRamp);

  /* -----------------------------------------------------------------------
     4. SCULPTED 14-STOREY RESIDENTIAL TOWERS: WING A, WING B & WING C
     Exact facade language from ĀTHA ICON brochure renders!
     ----------------------------------------------------------------------- */
  function registerFloorMesh(floorNum, mesh) {
    if (!floorBands[floorNum]) floorBands[floorNum] = [];
    floorBands[floorNum].push(mesh);
  }

  function buildTower(opts) {
    const tGroup = new THREE.Group();
    tGroup.position.set(opts.x, 0, opts.z);
    tGroup.rotation.y = opts.rotY || 0;
    const w = opts.w;
    const d = opts.d;
    const numBays = opts.bays || 2;
    const shearW = 2.6;

    /* Ground lobby base if standalone (Wing C) */
    if (opts.hasLobby) {
      const lobby = new THREE.Mesh(new THREE.BoxGeometry(w - 0.8, PODIUM_H, d - 0.8), matPlaster);
      lobby.position.y = PODIUM_H / 2;
      lobby.castShadow = true;
      lobby.receiveShadow = true;
      tGroup.add(lobby);
      const foyerGlass = new THREE.Mesh(new THREE.BoxGeometry(w * 0.45, 3.2, d - 0.4), winMaterials[0]);
      foyerGlass.position.y = 1.8;
      tGroup.add(foyerGlass);
    }

    /* Core dark recessed mass (gives deep architectural window shadows!) */
    const coreH = FLOORS * FLOOR_H;
    const core = new THREE.Mesh(
      new THREE.BoxGeometry(w - 0.9, coreH, d - 1.5),
      matRecessWall
    );
    core.position.y = PODIUM_H + coreH / 2;
    core.castShadow = true;
    core.receiveShadow = true;
    tGroup.add(core);

    /* Crisp white side & outer shear wall frames */
    [-1, 1].forEach((side) => {
      const shear = new THREE.Mesh(
        new THREE.BoxGeometry(shearW, coreH + 1.5, d + 0.6),
        matPlaster
      );
      shear.position.set(side * (w / 2 - shearW / 2), PODIUM_H + (coreH + 1.5) / 2, 0);
      shear.castShadow = true;
      shear.receiveShadow = true;
      tGroup.add(shear);
    });

    /* Subtle central vertical mullion pier between balcony bays */
    if (numBays === 2) {
      const centerPier = new THREE.Mesh(
        new THREE.BoxGeometry(2.1, coreH + 1.4, d + 0.3),
        matPlaster
      );
      centerPier.position.set(0, PODIUM_H + (coreH + 1.4) / 2, 0);
      centerPier.castShadow = true;
      centerPier.receiveShadow = true;
      tGroup.add(centerPier);
    }

    /* Build each residential floor (1..14) with protruding angled balcony bands */
    const bayTotalW = w - shearW * 2 - (numBays === 2 ? 2.1 : 0);
    const bayW = bayTotalW / numBays;

    for (let f = 1; f <= FLOORS; f++) {
      const yBase = PODIUM_H + (f - 1) * FLOOR_H;
      const slabMat = matSlabEdge.clone();
      const slab = new THREE.Mesh(new THREE.BoxGeometry(w + 0.25, 0.36, d + 1.15), slabMat);
      slab.position.set(0, yBase + 0.18, 0.22);
      slab.castShadow = true;
      slab.receiveShadow = true;
      tGroup.add(slab);
      registerFloorMesh(f, slab);

      /* Balcony bays (front & rear) */
      for (let b = 0; b < numBays; b++) {
        const bx = numBays === 2
          ? (b === 0 ? -(bayW / 2 + 1.05) : (bayW / 2 + 1.05))
          : 0;

        /* Front & rear protruding balcony lip (angled chamfer feel!) */
        [1, -1].forEach((dirZ) => {
          const zEdge = dirZ * (d / 2 + 0.65);

          /* Warm teak balcony soffit ceiling */
          const soffit = new THREE.Mesh(
            new THREE.BoxGeometry(bayW + 0.15, 0.14, 1.85),
            matTeak
          );
          soffit.position.set(bx, yBase + FLOOR_H - 0.1, dirZ * (d / 2 - 0.05));
          tGroup.add(soffit);

          /* Chamfered projecting slab fascia */
          const lip = new THREE.Mesh(
            new THREE.BoxGeometry(bayW + 0.25, 0.42, 0.38),
            slabMat
          );
          lip.position.set(bx, yBase + 0.21, zEdge + dirZ * (opts.chamferOffset || 0.28) * (b === 0 ? 1 : 0.4));
          lip.rotation.y = dirZ * (b === 0 ? -0.05 : 0.05);
          lip.castShadow = true;
          tGroup.add(lip);

          /* Vertical champagne-gold balustrade railing */
          const rail = new THREE.Mesh(
            new THREE.PlaneGeometry(bayW + 0.1, 1.02),
            matRail
          );
          rail.position.set(bx, yBase + 0.88, zEdge + dirZ * (opts.chamferOffset || 0.28) * (b === 0 ? 1 : 0.4));
          rail.rotation.y = dirZ * (b === 0 ? -0.05 : 0.05);
          tGroup.add(rail);

          /* Sliding aluminum window + randomized glowing interior */
          const winPick = ((f * 7 + b * 3 + opts.seed + (dirZ > 0 ? 1 : 4)) % 11);
          const winMat = winPick < 4 ? winMaterials[0]
            : winPick < 7 ? winMaterials[1]
              : winPick < 9 ? winMaterials[2]
                : winMaterials[3];
          const winPane = new THREE.Mesh(
            new THREE.PlaneGeometry(bayW - 0.65, FLOOR_H - 0.72),
            winMat
          );
          winPane.position.set(bx, yBase + 1.48, dirZ * (d / 2 - 0.74));
          if (dirZ < 0) winPane.rotation.y = Math.PI;
          tGroup.add(winPane);

          /* Crisp window mullion bars */
          for (let m = -1; m <= 1; m++) {
            const mull = new THREE.Mesh(
              new THREE.BoxGeometry(0.11, FLOOR_H - 0.65, 0.14),
              matDarkFrame
            );
            mull.position.set(bx + m * (bayW * 0.26), yBase + 1.48, dirZ * (d / 2 - 0.7));
            tGroup.add(mull);
          }

          /* Alternating balcony planter greenery accents */
          if ((f + b + opts.seed) % 3 === 0) {
            const planter = new THREE.Mesh(
              new THREE.BoxGeometry(bayW * 0.28, 0.34, 0.42),
              matFoliageLight
            );
            planter.position.set(bx + (b === 0 ? -bayW * 0.28 : bayW * 0.28), yBase + 0.56, zEdge - dirZ * 0.1);
            tGroup.add(planter);
          }
        });
      }

      /* Side facade recessed slit windows on shear walls (matches side elevation!) */
      if (f % 1 === 0) {
        [-1, 1].forEach((side) => {
          [-d * 0.24, d * 0.22].forEach((wz, wi) => {
            const wm = ((f + wi + opts.seed) % 3 === 0) ? winMaterials[1] : winMaterials[3];
            const sw = new THREE.Mesh(new THREE.PlaneGeometry(1.15, 1.85), wm);
            sw.rotation.y = side * Math.PI / 2;
            sw.position.set(side * (w / 2 + 0.02), yBase + 1.55, wz);
            tGroup.add(sw);
          });
        });
      }
    }

    /* Rooftop parapet + china-mosaic terrace + dual elevator penthouse cores */
    const parapet = new THREE.Mesh(new THREE.BoxGeometry(w + 0.3, 1.4, d + 1.2), matPlaster);
    parapet.position.set(0, TOWER_TOP + 0.7, 0.22);
    parapet.castShadow = true;
    tGroup.add(parapet);

    const roofDeck = new THREE.Mesh(new THREE.BoxGeometry(w - 0.8, 0.22, d - 0.4), matMosaic);
    roofDeck.position.set(0, TOWER_TOP + 1.38, 0.2);
    tGroup.add(roofDeck);

    /* Dual Elevator / Stair Machine Room Headhouse */
    const headhouse = new THREE.Mesh(new THREE.BoxGeometry(6.4, 3.2, 5.2), matPlaster);
    headhouse.position.set(0, TOWER_TOP + 2.9, -0.5);
    headhouse.castShadow = true;
    tGroup.add(headhouse);
    const headTrim = new THREE.Mesh(new THREE.BoxGeometry(6.8, 0.26, 5.6), matGold);
    headTrim.position.set(0, TOWER_TOP + 4.55, -0.5);
    tGroup.add(headTrim);

    group.add(tGroup);
    return tGroup;
  }

  /* Wing A (left front tower along 18m Wide Road) */
  buildTower({ x: -13.5, z: 2.2, w: 26.8, d: 13.6, bays: 2, chamferOffset: 0.42, seed: 1, hasLobby: false });

  /* Wing B (right front tower — narrow shadow gap between A & B like brochure!) */
  buildTower({ x: 14.8, z: 2.2, w: 26.8, d: 13.6, bays: 2, chamferOffset: 0.42, seed: 5, hasLobby: false });

  /* Dark vertical expansion gap recessed strip uniting Wing A & B silhouette */
  const gapShadow = new THREE.Mesh(new THREE.BoxGeometry(1.5, FLOORS * FLOOR_H + 1, 10), matDarkFrame);
  gapShadow.position.set(0.65, PODIUM_H + (FLOORS * FLOOR_H) / 2, 1.8);
  group.add(gapShadow);

  /* Wing C (rear-right serene courtyard tower overlooking landscape garden) */
  buildTower({ x: 22.8, z: -18.5, w: 19.5, d: 12.6, bays: 2, chamferOffset: 0.32, seed: 9, hasLobby: true });

  /* Floor highlight glow ring (initially hidden; appears when user selects a floor 1–14) */
  const floorMarkerMat = new THREE.MeshBasicMaterial({
    color: 0xd8b56a,
    transparent: true,
    opacity: 0.52,
    side: THREE.DoubleSide
  });
  const markerAB = new THREE.Mesh(new THREE.BoxGeometry(57.2, 0.65, 16.4), floorMarkerMat);
  markerAB.position.set(0.65, PODIUM_H + 1.5, 2.2);
  markerAB.visible = false;
  group.add(markerAB);

  const markerC = new THREE.Mesh(new THREE.BoxGeometry(21.2, 0.65, 14.8), floorMarkerMat);
  markerC.position.set(22.8, PODIUM_H + 1.5, -18.5);
  markerC.visible = false;
  group.add(markerC);

  /* -----------------------------------------------------------------------
     PUBLIC API FOR LIGHTING & FLOOR SELECTION
     ----------------------------------------------------------------------- */
  function setTimeMode(mode) {
    winMaterials.forEach((m) => {
      if (mode === "day") {
        m.emissiveIntensity = 0.05;
        m.color.setHex(0x6d8ca6);
      } else if (mode === "golden") {
        m.emissiveIntensity = m.userData.duskIntensity * 0.52;
        m.color.setHex(0x465564);
      } else {
        m.emissiveIntensity = m.userData.duskIntensity * 1.15;
        m.color.setHex(m.userData.baseColor);
      }
    });
    shopMaterials.forEach((m) => {
      m.emissiveIntensity = mode === "day" ? 0.12 : mode === "golden" ? 0.45 : 0.85;
    });
    matLampBulb.emissiveIntensity = mode === "day" ? 0.1 : mode === "golden" ? 0.9 : 1.9;
    matHeadlight.emissiveIntensity = mode === "day" ? 0.0 : mode === "golden" ? 0.8 : 1.7;
    matTaillight.emissiveIntensity = mode === "day" ? 0.1 : mode === "golden" ? 0.8 : 1.5;
  }

  function highlightFloor(floorNum) {
    if (!floorNum || floorNum < 1 || floorNum > FLOORS) {
      markerAB.visible = false;
      markerC.visible = false;
      Object.values(floorBands).forEach((arr) => {
        arr.forEach((m) => {
          m.material.emissive.setHex(0x000000);
          m.material.emissiveIntensity = 0;
        });
      });
      return;
    }
    const y = PODIUM_H + (floorNum - 1) * FLOOR_H + 1.5;
    markerAB.position.y = y;
    markerC.position.y = y;
    markerAB.visible = true;
    markerC.visible = true;
    Object.keys(floorBands).forEach((k) => {
      const n = Number(k);
      floorBands[k].forEach((m) => {
        if (n === floorNum) {
          m.material.emissive.setHex(0xc8a45c);
          m.material.emissiveIntensity = 0.6;
        } else {
          m.material.emissive.setHex(0x000000);
          m.material.emissiveIntensity = 0;
        }
      });
    });
  }

  return { group, setTimeMode, highlightFloor, totalFloors: FLOORS };
};
