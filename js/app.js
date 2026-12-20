/* =========================================================================
   ĀTHA ICON — Main 3D Scroll-Driven Real Estate Engine & UI Controller
   ========================================================================= */

(function () {
  "use strict";

  const DATA = window.ATHA_DATA;
  const TEX = window.ATHA_TEXTURES;

  /* ---------------- 1. DOM REFERENCES ---------------- */
  const canvas = document.getElementById("scene-canvas");
  const scrollyTrack = document.getElementById("scrolly-track");
  const chapterDotsWrap = document.getElementById("chapter-dots");
  const hudChapterLabel = document.getElementById("hud-chapter-label");
  const hudModeBadge = document.getElementById("hud-mode-badge");
  const progressFill = document.getElementById("scroll-progress-fill");

  const btnOrbitToggle = document.getElementById("btn-orbit-toggle");
  const btnResetView = document.getElementById("btn-reset-view");
  const btnFloorStudio = document.getElementById("btn-floor-studio");
  const btnGallery = document.getElementById("btn-gallery");
  const btnEnquire = document.getElementById("btn-enquire");
  const btnHeroExplore = document.getElementById("btn-hero-explore");
  const btnHeroPlans = document.getElementById("btn-hero-plans");

  const floorSlider = document.getElementById("floor-slider");
  const floorReadout = document.getElementById("floor-readout");
  const floorDock = document.getElementById("floor-dock");
  const unitBar = document.getElementById("unit-bar");
  const unitTabsWrap = document.getElementById("unit-tabs");
  const unitInfoCard = document.getElementById("unit-info-card");
  const roomTooltip = document.getElementById("room-tooltip");
  const btnToggle2D = document.getElementById("btn-toggle-2d");
  const btnTopPlan = document.getElementById("btn-top-plan");
  const btnToggleLabels = document.getElementById("btn-toggle-labels");
  const plateOverlay2D = document.getElementById("plate-2d-overlay");
  const plateOverlayImg = document.getElementById("plate-2d-img");
  const btnClose2D = document.getElementById("btn-close-2d");
  const btnExitStudio = document.getElementById("btn-exit-studio");

  const galleryModal = document.getElementById("gallery-modal");
  const galleryImg = document.getElementById("gallery-img");
  const galleryCaption = document.getElementById("gallery-caption");
  const galleryCounter = document.getElementById("gallery-counter");
  const galleryThumbs = document.getElementById("gallery-thumbs");

  const enquiryModal = document.getElementById("enquiry-modal");
  const enquiryForm = document.getElementById("enquiry-form");
  const enquirySuccess = document.getElementById("enquiry-success");

  /* ---------------- 2. THREE.JS RENDERER & SCENE SETUP ---------------- */
  let renderer, scene, camera, controls;
  let skyMesh, skyTextures = {};
  let hemiLight, sunLight, fillLight, warmBounce;
  let complexApi;
  let unitStageGroup;
  let builtUnits = {};
  let activeUnitId = null;
  let activeUnitPickables = [];
  let hoveredRoom = null;

  /* App Interaction State */
  let isStudioMode = false; // dedicated interactive 3D Floor Plan Explorer
  let isFreeOrbit = false;  // unlocked OrbitControls on exterior complex
  let isTopPlanView = false;
  let labelsVisible = true;
  let currentTimeMode = "dusk";
  let currentScrollProgress = 0;
  let targetCamPos = new THREE.Vector3(-56, 26, 86);
  let targetLookAt = new THREE.Vector3(-6, 18, -2);
  let activeChapterIdx = 0;
  let activeViewKind = "complex"; // "complex" | "unit"
  let raycaster = new THREE.Raycaster();
  let pointerNDC = new THREE.Vector2(-10, -10);
  let galleryIdx = 0;
  let webglReady = false;
  let lastFrameTime = performance.now();
  let scrollTicking = false;
  let needsRender = true;
  let scrollTarget = 0;
  let scrollCurrent = 0;
  let trackTop = 0;
  let trackScrollable = 1;
  let inEditorialCached = false;
  let storyStepEls = [];
  let chapterDotEls = [];
  const editorialEl = document.querySelector(".editorial-content");
  const isCoarseMobile =
    window.innerWidth <= 768 ||
    (window.matchMedia && window.matchMedia("(pointer: coarse)").matches);

  function initThree() {
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: !isCoarseMobile || window.devicePixelRatio < 2.5,
        powerPreference: "high-performance"
      });
    } catch (e) {
      document.body.classList.add("no-webgl");
      return;
    }

    webglReady = true;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isCoarseMobile ? 1.5 : 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.autoUpdate = false;
    renderer.shadowMap.type = isCoarseMobile ? THREE.PCFShadowMap : THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.06;
    renderer.outputEncoding = THREE.sRGBEncoding;

    scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x1f2d3a, 0.0042);

    camera = new THREE.PerspectiveCamera(42, window.innerWidth / window.innerHeight, 0.2, 420);
    camera.position.copy(targetCamPos);

    controls = new THREE.OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.07;
    controls.maxPolarAngle = Math.PI / 2 - 0.03;
    controls.minDistance = 8;
    controls.maxDistance = 125;
    controls.enabled = false;
    controls.target.copy(targetLookAt);

    /* Sky Dome */
    skyTextures.dusk = TEX.createSkyTexture("dusk");
    skyTextures.golden = TEX.createSkyTexture("golden");
    skyTextures.day = TEX.createSkyTexture("day");
    skyMesh = new THREE.Mesh(
      new THREE.SphereGeometry(240, 32, 20),
      new THREE.MeshBasicMaterial({ map: skyTextures.dusk, side: THREE.BackSide, fog: false })
    );
    scene.add(skyMesh);

    /* Cinematic Three-Point Architectural Lighting */
    hemiLight = new THREE.HemisphereLight(0x8bb4d8, 0x3b352e, 0.72);
    scene.add(hemiLight);

    sunLight = new THREE.DirectionalLight(0xffdfb0, 1.35);
    sunLight.position.set(-48, 62, 54);
    sunLight.castShadow = true;
    const shadowSize = isCoarseMobile ? 1024 : 2048;
    sunLight.shadow.mapSize.set(shadowSize, shadowSize);
    sunLight.shadow.camera.left = -64;
    sunLight.shadow.camera.right = 64;
    sunLight.shadow.camera.top = 64;
    sunLight.shadow.camera.bottom = -64;
    sunLight.shadow.camera.near = 10;
    sunLight.shadow.camera.far = 200;
    sunLight.shadow.bias = -0.0005;
    scene.add(sunLight);

    fillLight = new THREE.DirectionalLight(0x7ca2c8, 0.55);
    fillLight.position.set(50, 32, -40);
    scene.add(fillLight);

    warmBounce = new THREE.PointLight(0xffc978, 1.1, 80);
    warmBounce.position.set(0, 10, 22);
    scene.add(warmBounce);

    /* Build Full Exterior Complex */
    complexApi = window.buildAthaExterior(TEX);
    scene.add(complexApi.group);

    /* Build Unit Dollhouse Stage Group (LAZY-BUILT on first open for instant startup!) */
    unitStageGroup = new THREE.Group();
    unitStageGroup.visible = false;
    scene.add(unitStageGroup);

    setTimeMode("dusk");
    renderer.shadowMap.needsUpdate = true;
    window.addEventListener("resize", onResize);
    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("click", onCanvasClick);
    animate();
  }

  function ensureUnitBuilt(unitId) {
    if (builtUnits[unitId]) return builtUnits[unitId];
    const u = DATA.units.find((x) => x.id === unitId);
    if (!u) return null;
    const built = window.buildUnitDollhouse(u, TEX);
    built.group.visible = false;
    if (built.setLabelsVisible) built.setLabelsVisible(labelsVisible);
    unitStageGroup.add(built.group);
    builtUnits[unitId] = built;
    return built;
  }

  /* ---------------- 3. LIGHTING / TIME-OF-DAY PRESETS ---------------- */
  function setTimeMode(mode) {
    currentTimeMode = mode;
    if (!webglReady) return;
    skyMesh.material.map = skyTextures[mode] || skyTextures.dusk;
    skyMesh.material.needsUpdate = true;

    if (mode === "day") {
      hemiLight.color.setHex(0xcbe2f8);
      hemiLight.groundColor.setHex(0x888173);
      hemiLight.intensity = 1.05;
      sunLight.color.setHex(0xfff6e5);
      sunLight.intensity = 1.85;
      sunLight.position.set(-40, 82, 48);
      fillLight.intensity = 0.65;
      warmBounce.intensity = 0.1;
      scene.fog.color.setHex(0xd8e0e6);
      scene.fog.density = 0.0022;
      renderer.toneMappingExposure = 1.02;
      document.body.dataset.theme = "day";
    } else if (mode === "golden") {
      hemiLight.color.setHex(0xffc99e);
      hemiLight.groundColor.setHex(0x4b3c32);
      hemiLight.intensity = 0.85;
      sunLight.color.setHex(0xffb46e);
      sunLight.intensity = 1.65;
      sunLight.position.set(-68, 28, 38);
      fillLight.color.setHex(0x889ec4);
      fillLight.intensity = 0.52;
      warmBounce.intensity = 0.65;
      scene.fog.color.setHex(0x463d42);
      scene.fog.density = 0.0036;
      renderer.toneMappingExposure = 1.08;
      document.body.dataset.theme = "golden";
    } else {
      hemiLight.color.setHex(0x86b0d6);
      hemiLight.groundColor.setHex(0x3a322a);
      hemiLight.intensity = 0.72;
      sunLight.color.setHex(0xffdab0);
      sunLight.intensity = 1.25;
      sunLight.position.set(-48, 60, 52);
      fillLight.color.setHex(0x7ca2c8);
      fillLight.intensity = 0.58;
      warmBounce.intensity = 1.15;
      scene.fog.color.setHex(0x1f2d3a);
      scene.fog.density = 0.004;
      renderer.toneMappingExposure = 1.08;
      document.body.dataset.theme = "dusk";
    }

    complexApi.setTimeMode(mode);
    renderer.shadowMap.needsUpdate = true;
    needsRender = true;
    document.querySelectorAll("[data-time-btn]").forEach((b) => {
      b.classList.toggle("active", b.dataset.timeBtn === mode);
    });
  }

  /* ---------------- 4. SWITCH BETWEEN COMPLEX & UNIT DOLLHOUSE ---------------- */
  function showUnitInScene(unitId) {
    if (!webglReady) return;
    if (activeUnitId === unitId && activeViewKind === "unit") return;
    ensureUnitBuilt(unitId);
    activeUnitId = unitId;
    activeViewKind = "unit";
    complexApi.group.visible = false;
    unitStageGroup.visible = true;
    skyMesh.visible = false;
    scene.background = new THREE.Color(0x141a21);
    Object.keys(builtUnits).forEach((k) => {
      builtUnits[k].group.visible = k === unitId;
      if (builtUnits[k].setLabelsVisible) builtUnits[k].setLabelsVisible(labelsVisible);
    });
    activeUnitPickables = builtUnits[unitId] ? builtUnits[unitId].pickables : [];
    hoveredRoom = null;
    roomTooltip.classList.add("hidden");
    renderer.shadowMap.needsUpdate = true;
    needsRender = true;

    const unit = DATA.units.find((u) => u.id === unitId);
    if (unit) {
      renderUnitInfo(unit);
      if (hudChapterLabel && (isStudioMode || activeViewKind === "unit")) {
        hudChapterLabel.textContent = `${unit.wing} · ${unit.type} · ${unit.bupArea}`;
      }
    }
    document.querySelectorAll("[data-unit-tab]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.unitTab === unitId);
    });
    if (unit && plateOverlayImg) {
      plateOverlayImg.src = unit.brochureImage;
    }
    /* Crisp light balance for dollhouse visibility */
    scene.fog.density = 0.0014;
    warmBounce.position.set(0, 14, 12);
    warmBounce.intensity = 0.85;
  }

  function showComplexInScene() {
    if (!webglReady) return;
    if (activeViewKind === "complex") return;
    activeViewKind = "complex";
    complexApi.group.visible = true;
    unitStageGroup.visible = false;
    skyMesh.visible = true;
    scene.background = null;
    roomTooltip.classList.add("hidden");
    warmBounce.position.set(0, 10, 22);
    renderer.shadowMap.needsUpdate = true;
    needsRender = true;
    setTimeMode(currentTimeMode);
  }

  function renderUnitInfo(unit) {
    if (!unitInfoCard) return;
    unitInfoCard.innerHTML = `
      <div class="uic-title"><strong>${unit.type}</strong> · <span>${unit.wing} (${unit.floors})</span></div>
      <div class="uic-metrics">
        <span><b>B.UP</b> ${unit.bupArea}</span>
        <span><b>RERA</b> ${unit.reraArea}</span>
        <span><b>Bal/Wash</b> ${unit.washBalcony}</span>
      </div>
    `;
  }

  /* ---------------- 5. SCROLL-DRIVEN CAMERA CHOREOGRAPHY ---------------- */
  function lerp(a, b, t) { return a + (b - a) * t; }
  function smoothstep(t) { return t * t * (3 - 2 * t); }

  function measureTrack() {
    if (!scrollyTrack) return;
    trackTop = scrollyTrack.offsetTop;
    trackScrollable = Math.max(1, scrollyTrack.offsetHeight - window.innerHeight);
  }

  function updateFromScroll() {
    if (isStudioMode) return;
    const scrolled = Math.min(Math.max(0, window.scrollY - trackTop), trackScrollable);
    scrollTarget = scrolled / trackScrollable;
    needsRender = true;
  }

  function applyScrollProgress(p) {
    currentScrollProgress = p;
    if (progressFill) {
      progressFill.style.transform = `scaleX(${p.toFixed(4)})`;
    }

    const chapters = DATA.chapters;
    let i0 = 0;
    for (let i = 0; i < chapters.length - 1; i++) {
      if (p >= chapters[i].scrollAt) i0 = i;
    }
    const i1 = Math.min(i0 + 1, chapters.length - 1);
    const c0 = chapters[i0];
    const c1 = chapters[i1];
    const span = Math.max(0.001, c1.scrollAt - c0.scrollAt);
    const localT = smoothstep(Math.min(1, Math.max(0, (p - c0.scrollAt) / span)));

    /* Nearest active chapter for UI badge & dots */
    let nearest = i0;
    if (Math.abs(p - c1.scrollAt) < Math.abs(p - c0.scrollAt)) {
      nearest = i1;
    }
    if (nearest !== activeChapterIdx) {
      activeChapterIdx = nearest;
      const ch = chapters[nearest];
      hudChapterLabel.textContent = ch.eyebrow;
      for (let idx = 0; idx < chapterDotEls.length; idx++) {
        chapterDotEls[idx].classList.toggle("active", idx === nearest);
      }
    }

    /* Update visible overlay card opacity using cached NodeList (zero DOM queries!) */
    for (let idx = 0; idx < storyStepEls.length; idx++) {
      const dist = Math.abs(p - chapters[idx].scrollAt);
      const vis = dist < 0.11;
      const el = storyStepEls[idx];
      if (vis !== el.classList.contains("in-view")) {
        el.classList.toggle("in-view", vis);
      }
    }

    /* Switch complex <-> dollhouse smoothly based on nearest active chapter */
    const activeCh = chapters[nearest];
    if (!isFreeOrbit) {
      if (activeCh.mode === "unit" && activeCh.unitId) {
        showUnitInScene(activeCh.unitId);
        targetCamPos.set(activeCh.camPos[0], activeCh.camPos[1], activeCh.camPos[2]);
        targetLookAt.set(activeCh.target[0], activeCh.target[1], activeCh.target[2]);
      } else {
        showComplexInScene();
        if (c0.mode === "complex" && c1.mode === "complex") {
          targetCamPos.set(
            lerp(c0.camPos[0], c1.camPos[0], localT),
            lerp(c0.camPos[1], c1.camPos[1], localT),
            lerp(c0.camPos[2], c1.camPos[2], localT)
          );
          targetLookAt.set(
            lerp(c0.target[0], c1.target[0], localT),
            lerp(c0.target[1], c1.target[1], localT),
            lerp(c0.target[2], c1.target[2], localT)
          );
        } else {
          targetCamPos.set(activeCh.camPos[0], activeCh.camPos[1], activeCh.camPos[2]);
          targetLookAt.set(activeCh.target[0], activeCh.target[1], activeCh.target[2]);
        }
      }
    }

    /* Detect when user scrolls past the 3D walkthrough into editorial sections (no reflow!) */
    const scrollBottomPast = window.scrollY - (trackTop + trackScrollable);
    const inEditorial = scrollBottomPast >= window.innerHeight * 0.35;
    if (inEditorial !== inEditorialCached) {
      inEditorialCached = inEditorial;
      document.body.classList.toggle("in-editorial", inEditorial && !isStudioMode && !isFreeOrbit);
    }

    /* Show subtle floor dock only when complex is visible inside walkthrough */
    const inComplexRange = !inEditorial && activeCh.mode === "complex";
    floorDock.classList.toggle("show", inComplexRange || isFreeOrbit);
    unitBar.classList.toggle("show", isStudioMode || (!inEditorial && activeCh.mode === "unit" && !isFreeOrbit));
  }

  /* ---------------- 6. INTERACTIVE MODES: ORBIT & FLOOR PLAN STUDIO ---------------- */
  function setFreeOrbit(enable) {
    isFreeOrbit = enable;
    if (enable) {
      isStudioMode = false;
      document.body.classList.remove("studio-active", "in-editorial");
      document.body.classList.add("orbit-active");
      showComplexInScene();
      controls.enabled = true;
      controls.minDistance = 12;
      controls.maxDistance = 135;
      controls.target.set(0, 16, -2);
      hudModeBadge.textContent = "FREE 3D ORBIT · DRAG & ZOOM";
      hudChapterLabel.textContent = "Wings A, B & C · Full Complex";
      btnOrbitToggle.classList.add("active");
      btnOrbitToggle.textContent = "Resume Scroll Tour";
      floorDock.classList.add("show");
      unitBar.classList.remove("show");
    } else {
      document.body.classList.remove("orbit-active");
      controls.enabled = false;
      btnOrbitToggle.classList.remove("active");
      btnOrbitToggle.textContent = "Free Orbit 3D";
      hudModeBadge.textContent = "SCROLL-DRIVEN WALKTHROUGH";
      updateFromScroll();
    }
  }

  function frameActiveUnit(topDown) {
    const built = ensureUnitBuilt(activeUnitId);
    if (!built || !camera || !controls) return;
    needsRender = true;
    const bw = built.width || 16;
    const bd = built.depth || 12;
    isTopPlanView = Boolean(topDown);
    if (btnTopPlan) {
      btnTopPlan.classList.toggle("active", isTopPlanView);
      btnTopPlan.textContent = isTopPlanView ? "3D View" : "Top Plan";
    }
    const vFov = (camera.fov * Math.PI) / 180;
    const tanHalf = Math.tan(vFov / 2);
    const aspect = camera.aspect || 1.2;
    if (isTopPlanView) {
      // Exact frustum fit leaving generous header + bottom-dock margins (portrait & landscape safe!)
      const isPortrait = aspect < 0.85;
      const needH = bd * (isPortrait ? 1.56 : 1.54);
      const needW = bw * (isPortrait ? 1.18 : 1.32);
      const distV = (needH / 2) / tanHalf;
      const distH = (needW / 2) / (tanHalf * aspect);
      const y = Math.max(distV, distH);
      controls.maxDistance = Math.max(95, y * 1.6);
      controls.target.set(0, 0, isPortrait ? 0.1 : -0.3);
      camera.position.set(0, y, isPortrait ? 0.15 : -0.25);
    } else {
      const maxDim = Math.max(bw, bd * 1.15);
      const distFactor = aspect < 0.85 ? 0.92 : 0.65;
      const dist = Math.max((maxDim * distFactor) / tanHalf, 24);
      controls.maxDistance = Math.max(95, dist * 2.0);
      controls.target.set(0, 0, 0);
      camera.position.set(dist * 0.34, dist * 0.72, dist * 0.66);
    }
    controls.update();
  }

  function enterFloorStudio(unitId) {
    isStudioMode = true;
    isFreeOrbit = false;
    document.body.classList.add("studio-active");
    document.body.classList.remove("orbit-active", "in-editorial");
    plateOverlay2D.classList.add("hidden");
    btnOrbitToggle.classList.remove("active");
    btnOrbitToggle.textContent = "Free Orbit 3D";

    const id = unitId || activeUnitId || DATA.units[0].id;
    showUnitInScene(id);
    const unit = DATA.units.find((u) => u.id === id);
    if (unit && hudChapterLabel) {
      hudChapterLabel.textContent = `${unit.wing} · ${unit.type} · ${unit.bupArea}`;
    }
    document.querySelectorAll("[data-unit-tab]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.unitTab === id);
    });
    controls.enabled = true;
    controls.minDistance = 6;
    controls.maxDistance = 52;
    frameActiveUnit(false);

    hudModeBadge.textContent = "3D FLOOR PLAN STUDIO · DRAG TO ROTATE";
    unitBar.classList.add("show");
    floorDock.classList.remove("show");
  }

  function exitFloorStudio() {
    isStudioMode = false;
    document.body.classList.remove("studio-active", "plate-open");
    plateOverlay2D.classList.add("hidden");
    controls.enabled = false;
    btnOrbitToggle.classList.remove("active");
    btnOrbitToggle.textContent = "Free Orbit 3D";
    hudModeBadge.textContent = "SCROLL-DRIVEN WALKTHROUGH";
    if (DATA.chapters[activeChapterIdx]) {
      hudChapterLabel.textContent = DATA.chapters[activeChapterIdx].eyebrow;
    }
    updateFromScroll();
  }

  /* ---------------- 7. RAYCAST ROOM PICKING IN 3D DOLLHOUSE ---------------- */
  function pickRoomAtClient(clientX, clientY) {
    if (!webglReady || activeViewKind !== "unit") return null;
    const rect = canvas.getBoundingClientRect();
    pointerNDC.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    pointerNDC.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointerNDC, camera);
    const hits = raycaster.intersectObjects(activeUnitPickables, false);
    if (hoveredRoom && hoveredRoom.material) {
      hoveredRoom.material.emissive.setHex(hoveredRoom.userData.room.kind === "puja" ? 0xc29840 : 0x000000);
      hoveredRoom.material.emissiveIntensity = hoveredRoom.userData.room.kind === "puja" ? 0.14 : 0;
    }
    if (hits.length > 0) {
      hoveredRoom = hits[0].object;
      const room = hoveredRoom.userData.room;
      hoveredRoom.material.emissive.setHex(0xc8a45c);
      hoveredRoom.material.emissiveIntensity = 0.28;
      roomTooltip.innerHTML = `<strong>${room.name}</strong><span>${room.dim}</span>`;
      const tx = Math.min(window.innerWidth - 190, Math.max(12, clientX + 12));
      const ty = Math.min(window.innerHeight - 130, Math.max(96, clientY - 12));
      roomTooltip.style.left = tx + "px";
      roomTooltip.style.top = ty + "px";
      roomTooltip.classList.remove("hidden");
      needsRender = true;
      return room;
    }
    hoveredRoom = null;
    roomTooltip.classList.add("hidden");
    needsRender = true;
    return null;
  }

  function onPointerMove(e) {
    if (e.pointerType === "touch") return; // keep touch orbit 60fps; tap selects room
    if (!webglReady || activeViewKind !== "unit") return;
    const hit = pickRoomAtClient(e.clientX, e.clientY);
    canvas.style.cursor = hit ? "pointer" : (isFreeOrbit || isStudioMode ? "grab" : "default");
  }

  function onCanvasClick(e) {
    if (!webglReady || activeViewKind !== "unit") return;
    pickRoomAtClient(e.clientX, e.clientY);
  }

  /* ---------------- 8. RENDER LOOP & RESIZE ---------------- */
  function animate(now) {
    requestAnimationFrame(animate);
    if (!webglReady || document.hidden) return;
    const tNow = now || performance.now();
    const dt = Math.min(0.05, Math.max(0.001, (tNow - lastFrameTime) / 1000));
    lastFrameTime = tNow;

    /* Silky exponential inertia on scroll progress (0 layout thrash, GPU-only scaleX!) */
    if (!isStudioMode) {
      const sDiff = scrollTarget - scrollCurrent;
      if (Math.abs(sDiff) > 0.00025) {
        scrollCurrent += sDiff * (1 - Math.exp(-11 * dt));
        applyScrollProgress(scrollCurrent);
        needsRender = true;
      } else if (scrollCurrent !== scrollTarget) {
        scrollCurrent = scrollTarget;
        applyScrollProgress(scrollCurrent);
      }
    }

    /* Skip GPU rendering completely when opaque editorial section covers the canvas */
    if (!isStudioMode && !isFreeOrbit && (window.scrollY > trackTop + trackScrollable + window.innerHeight * 0.95)) {
      return;
    }

    if (controls.enabled) {
      controls.update();
      renderer.render(scene, camera);
      return;
    }

    const pDist = camera.position.distanceToSquared(targetCamPos);
    const tDist = controls.target.distanceToSquared(targetLookAt);
    if (pDist > 0.0004 || tDist > 0.0004) {
      const kPos = 1 - Math.exp(-9.0 * dt);
      const kLook = 1 - Math.exp(-9.5 * dt);
      camera.position.lerp(targetCamPos, kPos);
      controls.target.lerp(targetLookAt, kLook);
      camera.lookAt(controls.target);
      needsRender = true;
    }

    if (needsRender) {
      renderer.render(scene, camera);
      needsRender = false;
    }
  }

  function onResize() {
    if (!webglReady) return;
    measureTrack();
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    const mobileNow = window.innerWidth <= 768;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, mobileNow ? 1.5 : 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    needsRender = true;
    if (isStudioMode && isTopPlanView) frameActiveUnit(true);
  }

  /* ---------------- 9. POPULATE DYNAMIC HTML SECTIONS ---------------- */
  function populateUI() {
    /* Hero Stats */
    const statsWrap = document.getElementById("hero-stats");
    if (statsWrap) {
      statsWrap.innerHTML = DATA.project.stats.map((s) => `
        <div class="stat-item">
          <div class="stat-value">${s.value}</div>
          <div class="stat-label">${s.label}</div>
        </div>
      `).join("");
    }

    /* Chapter Dots */
    chapterDotsWrap.innerHTML = DATA.chapters.map((ch, idx) => `
      <button class="chapter-dot ${idx === 0 ? "active" : ""}" data-ch-idx="${idx}" title="${ch.title}">
        <span></span>
      </button>
    `).join("");
    chapterDotsWrap.querySelectorAll(".chapter-dot").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.chIdx);
        const scrollable = Math.max(1, scrollyTrack.offsetHeight - window.innerHeight);
        const targetY = scrollyTrack.offsetTop + scrollable * DATA.chapters[idx].scrollAt;
        if (isStudioMode) exitFloorStudio();
        if (isFreeOrbit) setFreeOrbit(false);
        window.scrollTo({ top: targetY, behavior: "smooth" });
      });
    });

    /* Scroll Story Cards */
    const overlayWrap = document.getElementById("story-steps");
    overlayWrap.innerHTML = DATA.chapters.map((ch, idx) => {
      const topPct = Math.round(ch.scrollAt * 88) + 2;
      const isHero = idx === 0;
      const extraBtn = ch.mode === "unit"
        ? `<button class="btn-gold-sm" data-open-studio="${ch.unitId}">Inspect 3D Floor Plan</button>`
        : idx === DATA.chapters.length - 1
          ? `<div class="story-actions">
               <button class="btn-gold-sm" id="btn-closing-plans">Open 3D Floor Plans</button>
               <button class="btn-ghost-sm" id="btn-closing-enquire">Arrange Private Viewing</button>
             </div>`
          : "";
      return `
        <article class="story-step align-${ch.align} ${isHero ? "hero-step in-view" : ""}" style="top:${topPct}%;">
          <div class="story-card">
            <div class="story-eyebrow">${ch.eyebrow}</div>
            ${isHero ? `<h1 class="story-hero-title">${ch.title}</h1>` : `<h2 class="story-title">${ch.title}</h2>`}
            <div class="story-subtitle">${ch.subtitle}</div>
            <p class="story-body">${ch.body}</p>
            ${isHero ? `
              <div class="story-actions">
                <button class="btn-gold" data-jump-plans="1">Explore 3D Floor Plans</button>
                <button class="btn-ghost" data-jump-orbit="1">Free Orbit 3D</button>
              </div>` : extraBtn}
          </div>
        </article>
      `;
    }).join("");

    /* Cache NodeLists after populating UI (zero querySelectorAll on scroll!) */
    chapterDotEls = Array.from(chapterDotsWrap.querySelectorAll(".chapter-dot"));
    storyStepEls = Array.from(overlayWrap.querySelectorAll(".story-step"));
    measureTrack();
    overlayWrap.querySelectorAll("[data-open-studio]").forEach((b) => {
      b.addEventListener("click", () => enterFloorStudio(b.dataset.openStudio));
    });
    overlayWrap.querySelectorAll("[data-jump-plans]").forEach((b) => {
      b.addEventListener("click", () => enterFloorStudio("ab-4bhk-1455"));
    });
    overlayWrap.querySelectorAll("[data-jump-orbit]").forEach((b) => {
      b.addEventListener("click", () => setFreeOrbit(true));
    });
    const bcp = document.getElementById("btn-closing-plans");
    if (bcp) bcp.addEventListener("click", () => enterFloorStudio("ab-4bhk-1455"));
    const bce = document.getElementById("btn-closing-enquire");
    if (bce) bce.addEventListener("click", openEnquiry);

    /* Unit Tabs inside Floor Plan Studio / Unit Bar */
    unitTabsWrap.innerHTML = DATA.units.map((u) => `
      <button class="unit-tab" data-unit-tab="${u.id}">${u.shortLabel}</button>
    `).join("");
    unitTabsWrap.querySelectorAll("[data-unit-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.unitTab;
        if (isStudioMode) {
          showUnitInScene(id);
          frameActiveUnit(isTopPlanView);
        } else {
          enterFloorStudio(id);
        }
      });
    });

    /* Residence Catalog Grid */
    const unitsGrid = document.getElementById("units-grid");
    if (unitsGrid) {
      unitsGrid.innerHTML = DATA.units.map((u) => `
        <div class="unit-card">
          <div class="unit-card-img-wrap">
            <img src="${u.brochureImage}" alt="${u.wing} ${u.type}" loading="lazy" decoding="async" />
            <span class="unit-badge">${u.wing}</span>
          </div>
          <div class="unit-card-body">
            <div class="unit-card-meta">${u.floors}</div>
            <h3>${u.type}</h3>
            <div class="unit-card-metrics">
              <div><span>Built-Up</span><strong>${u.bupArea}</strong></div>
              <div><span>RERA C.A.</span><strong>${u.reraArea}</strong></div>
              <div><span>Wash / Bal.</span><strong>${u.washBalcony}</strong></div>
            </div>
            <div class="unit-card-actions">
              <button class="btn-gold-sm" data-launch-unit="${u.id}">Open 3D Dollhouse</button>
              <button class="btn-ghost-sm" data-view-plate="${u.brochureImage}">View 2D Plate</button>
            </div>
          </div>
        </div>
      `).join("");
      unitsGrid.querySelectorAll("[data-launch-unit]").forEach((b) => {
        b.addEventListener("click", () => enterFloorStudio(b.dataset.launchUnit));
      });
      unitsGrid.querySelectorAll("[data-view-plate]").forEach((b) => {
        b.addEventListener("click", () => {
          const idx = DATA.gallery.findIndex((g) => g.src === b.dataset.viewPlate);
          openGallery(idx >= 0 ? idx : 0);
        });
      });
    }

    /* Amenities Grid */
    const amenGrid = document.getElementById("amenities-grid");
    const icons = {
      hall: "◈", parking: "▣", cctv: "◎", seating: "▤", play: "△",
      open: "⬡", lift: "⇅", garden: "♣", gym: "▬", games: "◉", power: "⚡"
    };
    if (amenGrid) {
      amenGrid.innerHTML = DATA.amenities.map((a) => `
        <div class="amenity-card">
          <div class="amenity-icon">${icons[a.icon] || "✦"}</div>
          <h4>${a.title}</h4>
          <p>${a.desc}</p>
        </div>
      `).join("");
    }

    /* Specifications Grid */
    const specGrid = document.getElementById("specs-grid");
    if (specGrid) {
      specGrid.innerHTML = DATA.specifications.map((s, idx) => `
        <div class="spec-card">
          <div class="spec-num">0${idx + 1}</div>
          <h4>${s.title}</h4>
          <ul>${s.points.map((p) => `<li>${p}</li>`).join("")}</ul>
        </div>
      `).join("");
    }

    /* Brochure Gallery Preview Strip */
    const galleryStrip = document.getElementById("gallery-strip");
    if (galleryStrip) {
      galleryStrip.innerHTML = DATA.gallery.map((g, idx) => `
        <button class="gallery-preview-card" data-open-gallery="${idx}">
          <img src="${g.src}" alt="${g.title}" loading="lazy" decoding="async" />
          <div class="gallery-preview-cap">
            <strong>${g.title}</strong>
            <span>${g.caption}</span>
          </div>
        </button>
      `).join("");
      galleryStrip.querySelectorAll("[data-open-gallery]").forEach((b) => {
        b.addEventListener("click", () => openGallery(Number(b.dataset.openGallery)));
      });
    }

    /* Gallery Lightbox Thumbs */
    galleryThumbs.innerHTML = DATA.gallery.map((g, idx) => `
      <button class="g-thumb" data-g-thumb="${idx}" title="${g.title}">
        <img src="${g.src}" alt="${g.title}" />
      </button>
    `).join("");
    galleryThumbs.querySelectorAll("[data-g-thumb]").forEach((b) => {
      b.addEventListener("click", () => showGalleryItem(Number(b.dataset.gThumb)));
    });
  }

  /* ---------------- 10. MODALS (BROCHURE GALLERY & ENQUIRY) ---------------- */
  function openGallery(idx) {
    galleryModal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
    showGalleryItem(idx || 0);
  }
  function closeGallery() {
    galleryModal.classList.add("hidden");
    document.body.style.overflow = "";
  }
  function showGalleryItem(idx) {
    galleryIdx = (idx + DATA.gallery.length) % DATA.gallery.length;
    const item = DATA.gallery[galleryIdx];
    galleryImg.src = item.src;
    galleryCaption.innerHTML = `<strong>${item.title}</strong> — ${item.caption}`;
    galleryCounter.textContent = `${galleryIdx + 1} / ${DATA.gallery.length}`;
    galleryThumbs.querySelectorAll(".g-thumb").forEach((t, i) => {
      t.classList.toggle("active", i === galleryIdx);
    });
  }

  function openEnquiry() {
    enquiryModal.classList.remove("hidden");
    enquiryForm.classList.remove("hidden");
    enquirySuccess.classList.add("hidden");
    document.body.style.overflow = "hidden";
  }
  function closeEnquiry() {
    enquiryModal.classList.add("hidden");
    document.body.style.overflow = "";
  }

  /* ---------------- 11. EVENT WIRING ---------------- */
  function bindEvents() {
    window.addEventListener("scroll", () => {
      if (scrollTicking) return;
      scrollTicking = true;
      requestAnimationFrame(() => {
        scrollTicking = false;
        updateFromScroll();
      });
    }, { passive: true });

    document.querySelectorAll("[data-time-btn]").forEach((btn) => {
      btn.addEventListener("click", () => setTimeMode(btn.dataset.timeBtn));
    });

    btnOrbitToggle.addEventListener("click", () => setFreeOrbit(!isFreeOrbit));
    btnResetView.addEventListener("click", () => {
      if (isStudioMode) {
        frameActiveUnit(false);
      } else if (isFreeOrbit) {
        camera.position.set(-56, 26, 86);
        controls.target.set(-6, 18, -2);
        controls.update();
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    });

    if (btnTopPlan) {
      btnTopPlan.addEventListener("click", () => {
        if (!isStudioMode) enterFloorStudio(activeUnitId || DATA.units[0].id);
        frameActiveUnit(!isTopPlanView);
      });
    }
    if (btnToggleLabels) {
      btnToggleLabels.addEventListener("click", () => {
        labelsVisible = !labelsVisible;
        btnToggleLabels.classList.toggle("active", labelsVisible);
        Object.values(builtUnits).forEach((b) => {
          if (b.setLabelsVisible) b.setLabelsVisible(labelsVisible);
        });
      });
    }

    btnFloorStudio.addEventListener("click", () => enterFloorStudio("ab-4bhk-1455"));
    btnExitStudio.addEventListener("click", exitFloorStudio);
    btnGallery.addEventListener("click", () => openGallery(0));
    btnEnquire.addEventListener("click", openEnquiry);
    if (btnHeroExplore) btnHeroExplore.addEventListener("click", () => setFreeOrbit(true));
    if (btnHeroPlans) btnHeroPlans.addEventListener("click", () => enterFloorStudio("ab-4bhk-1455"));

    floorSlider.addEventListener("input", () => {
      const val = Number(floorSlider.value);
      if (val === 0) {
        floorReadout.textContent = "All 14 Floors";
        if (complexApi) complexApi.highlightFloor(0);
      } else {
        const label = val === 1 ? "1st Floor" : val === 2 ? "2nd Floor" : val === 3 ? "3rd Floor" : `${val}th Floor`;
        floorReadout.textContent = `Highlight: ${label}`;
        if (complexApi) complexApi.highlightFloor(val);
      }
      needsRender = true;
    });

    btnToggle2D.addEventListener("click", () => {
      const unit = DATA.units.find((u) => u.id === activeUnitId) || DATA.units[0];
      plateOverlayImg.src = unit.brochureImage;
      const nowHidden = plateOverlay2D.classList.toggle("hidden");
      document.body.classList.toggle("plate-open", !nowHidden);
      Object.values(builtUnits).forEach((b) => {
        if (b.setLabelsVisible) b.setLabelsVisible(nowHidden ? labelsVisible : false);
      });
    });
    btnClose2D.addEventListener("click", () => {
      plateOverlay2D.classList.add("hidden");
      document.body.classList.remove("plate-open");
      Object.values(builtUnits).forEach((b) => {
        if (b.setLabelsVisible) b.setLabelsVisible(labelsVisible);
      });
      needsRender = true;
    });

    document.getElementById("gallery-close").addEventListener("click", closeGallery);
    document.getElementById("gallery-prev").addEventListener("click", () => showGalleryItem(galleryIdx - 1));
    document.getElementById("gallery-next").addEventListener("click", () => showGalleryItem(galleryIdx + 1));
    galleryModal.addEventListener("click", (e) => { if (e.target === galleryModal) closeGallery(); });

    document.getElementById("enquiry-close").addEventListener("click", closeEnquiry);
    enquiryModal.addEventListener("click", (e) => { if (e.target === enquiryModal) closeEnquiry(); });

    enquiryForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("enq-name").value.trim();
      const phone = document.getElementById("enq-phone").value.trim();
      const config = document.getElementById("enq-unit").value;
      if (!name || !phone) return;
      document.getElementById("enq-confirm-text").textContent =
        `Thank you, ${name}. Your demo enquiry for ${config} has been captured locally (connect Formspree, WordPress CF7, or your CRM API to receive live leads).`;
      enquiryForm.classList.add("hidden");
      enquirySuccess.classList.remove("hidden");
    });

    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeGallery();
        closeEnquiry();
        plateOverlay2D.classList.add("hidden");
        document.body.classList.remove("plate-open");
        Object.values(builtUnits).forEach((b) => {
          if (b.setLabelsVisible) b.setLabelsVisible(labelsVisible);
        });
        if (isStudioMode) exitFloorStudio();
      } else if (!galleryModal.classList.contains("hidden")) {
        if (e.key === "ArrowRight") showGalleryItem(galleryIdx + 1);
        if (e.key === "ArrowLeft") showGalleryItem(galleryIdx - 1);
      }
    });
  }

  /* ---------------- BOOT ---------------- */
  populateUI();
  initThree();
  bindEvents();
  measureTrack();
  updateFromScroll();
  scrollCurrent = scrollTarget;
  applyScrollProgress(scrollCurrent);
})();
