(() => {
  "use strict";

  const prefersReduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function hasWebGL() {
    try {
      const c = document.createElement("canvas");
      return !!(c.getContext("webgl2") || c.getContext("webgl"));
    } catch {
      return false;
    }
  }

  /* =========================================================
   * 1. SPARK & CRIMSON-PINK LIGHTNING CURSOR
   * ======================================================= */
  function initSparkCursor(canvas) {
    if (
      !canvas ||
      prefersReduced() ||
      !window.matchMedia("(pointer: fine)").matches
    ) {
      return;
    }

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const SPARK_POOL = 56;
    const BRANCH_POOL = 8;
    const TRAIL_MAX = 8;

    const sparks = Array.from({ length: SPARK_POOL }, () => ({ x: 0, y: 0, vx: 0, vy: 0, life: 0, max: 1, size: 1, hot: false }));
    const branches = Array.from({ length: BRANCH_POOL }, () => ({ pts: [], life: 0, max: 1, width: 1, bright: false }));
    const trail = [];

    let sparkIdx = 0;
    let branchIdx = 0;
    let mouseX = -9999;
    let mouseY = -9999;
    let prevX = -9999;
    let prevY = -9999;
    let speedNorm = 0;
    let auraPower = 0;
    let active = false;
    let lastTime = performance.now();
    let dpr = 1;

    function onResize() {
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(window.innerWidth * dpr);
      canvas.height = Math.round(window.innerHeight * dpr);
    }
    onResize();

    function generateBranch(ox, oy, angle, length, pts) {
      pts.length = 0;
      const segs = 4 + Math.floor(Math.random() * 3);
      let cx = ox;
      let cy = oy;
      pts.push(cx, cy);
      for (let i = 1; i <= segs; i++) {
        const a = angle + (Math.random() - 0.5) * 1.1;
        cx += Math.cos(a) * (length / segs);
        cy += Math.sin(a) * (length / segs);
        pts.push(cx, cy);
      }
    }

    function spawnSpark(x, y, vx, vy, speed) {
      const s = sparks[sparkIdx];
      sparkIdx = (sparkIdx + 1) % SPARK_POOL;
      const angle = Math.atan2(vy, vx) + Math.PI + (Math.random() - 0.5) * 2.6;
      const force = 0.05 + Math.random() * 0.22 * (0.5 + speed);
      s.x = x;
      s.y = y;
      s.vx = Math.cos(angle) * force + vx * 0.02;
      s.vy = Math.sin(angle) * force + vy * 0.02;
      s.max = s.life = 220 + Math.random() * 340;
      s.size = 0.6 + Math.random() * 1.4;
      s.hot = Math.random() < 0.2;
    }

    function spawnBranch(x, y, speed, bright) {
      const b = branches[branchIdx];
      branchIdx = (branchIdx + 1) % BRANCH_POOL;
      generateBranch(x, y, Math.random() * Math.PI * 2, (10 + Math.random() * 24) * (bright ? 1.6 : 1) * (0.6 + speed * 0.5), b.pts);
      b.max = b.life = bright ? 140 : 65 + Math.random() * 75;
      b.width = bright ? 1.4 : 0.6 + Math.random() * 0.7;
      b.bright = bright;
    }

    function loop(now) {
      const dt = Math.min(48, now - lastTime);
      lastTime = now;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      ctx.globalCompositeOperation = "lighter";

      let alive = false;
      auraPower *= Math.pow(0.992, dt);
      if (auraPower > 0.02) {
        alive = true;
        const grad = ctx.createRadialGradient(mouseX, mouseY, 0, mouseX, mouseY, 64);
        grad.addColorStop(0, `rgba(255,42,95,${0.14 * auraPower})`);
        grad.addColorStop(1, "rgba(255,42,95,0)");
        ctx.fillStyle = grad;
        ctx.fillRect(mouseX - 64, mouseY - 64, 128, 128);
      }

      while (trail.length && now - trail[0].t > 200) trail.shift();
      if (trail.length > 1) {
        alive = true;
        ctx.lineCap = "round";
        for (let i = 1; i < trail.length; i++) {
          const ratio = 1 - (now - trail[i].t) / 200;
          ctx.strokeStyle = `rgba(184,20,66,${ratio * 0.55})`;
          ctx.lineWidth = 2.6 * ratio;
          ctx.beginPath();
          ctx.moveTo(trail[i - 1].x, trail[i - 1].y);
          ctx.lineTo(trail[i].x, trail[i].y);
          ctx.stroke();
        }
      }

      for (const b of branches) {
        if (b.life <= 0) continue;
        b.life -= dt;
        alive = true;
        const ratio = Math.max(0, b.life / b.max);
        ctx.beginPath();
        ctx.moveTo(b.pts[0], b.pts[1]);
        for (let j = 2; j < b.pts.length; j += 2) ctx.lineTo(b.pts[j], b.pts[j + 1]);
        ctx.strokeStyle = `rgba(255,42,95,${ratio * 0.78})`;
        ctx.lineWidth = b.width * 1.8;
        ctx.stroke();
        ctx.strokeStyle = `rgba(255,190,220,${ratio * (b.bright ? 0.75 : 0.4)})`;
        ctx.lineWidth = b.width * 0.5;
        ctx.stroke();
      }

      for (const s of sparks) {
        if (s.life <= 0) continue;
        s.life -= dt;
        alive = true;
        const ratio = Math.max(0, s.life / s.max);
        const ox = s.x;
        const oy = s.y;
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        s.vx *= 0.985;
        s.vy *= 0.985;
        ctx.strokeStyle = `rgba(${s.hot ? "255,190,220" : "255,42,95"},${ratio * 0.85})`;
        ctx.lineWidth = s.size * ratio;
        ctx.beginPath();
        ctx.moveTo(ox - s.vx * 16, oy - s.vy * 16);
        ctx.lineTo(s.x, s.y);
        ctx.stroke();
      }

      speedNorm *= Math.pow(0.95, dt / 16);
      if (alive) {
        requestAnimationFrame(loop);
      } else {
        active = false;
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      }
    }

    window.addEventListener(
      "pointermove",
      (e) => {
        if (e.pointerType !== "mouse") return;
        mouseX = e.clientX;
        mouseY = e.clientY;
        if (prevX < -999) {
          prevX = mouseX;
          prevY = mouseY;
        }
        const dx = mouseX - prevX;
        const dy = mouseY - prevY;
        const dist = Math.hypot(dx, dy);
        speedNorm = Math.min(1.4, speedNorm * 0.6 + dist / 42);
        const now = performance.now();
        trail.push({ x: mouseX, y: mouseY, t: now });
        if (trail.length > TRAIL_MAX) trail.shift();

        const count = Math.min(2, Math.floor(dist / 16) + (Math.random() < 0.25 ? 1 : 0));
        for (let i = 0; i < count; i++) {
          const t = Math.random();
          spawnSpark(prevX + dx * t, prevY + dy * t, dx, dy, speedNorm);
        }
        if (Math.random() < 0.05 + speedNorm * 0.14) spawnBranch(mouseX, mouseY, speedNorm, false);
        if (dist > 64 && Math.random() < 0.1) spawnBranch(mouseX, mouseY, speedNorm, true);

        auraPower = Math.min(1, auraPower + dist / 130);
        prevX = mouseX;
        prevY = mouseY;

        if (!active) {
          active = true;
          lastTime = now;
          requestAnimationFrame(loop);
        }
      },
      { passive: true }
    );
    window.addEventListener("resize", onResize);
  }

  /* =========================================================
   * 3. 3D SHATTERED GLASS HERO + SEAMLESS PORTRAIT COMPOSITE
   * ======================================================= */
  const V_TOP_A = [0.22, 0];
  const V_TOP_B = [0.515, 0];
  const V_TOP_C = [0.84, 0];
  const V_BOT_A = [0.34, 1];
  const V_BOT_B = [0.865, 1];
  const V_MID_A = [0.385, 0.72];
  const V_MID_B = [0.48, 0.62];
  const V_MID_C = [0.716, 0.49];

  const SHARD_POLYGONS = [
    [[0, 0], V_TOP_A, V_MID_B, V_MID_A, V_BOT_A, [0, 1]],
    [V_TOP_A, V_TOP_B, V_MID_C, V_MID_B],
    [V_TOP_B, V_TOP_C, V_MID_C],
    [V_TOP_C, [1, 0], [1, 1], V_BOT_B, V_MID_C],
    [V_MID_A, V_MID_B, V_MID_C, V_BOT_B, V_BOT_A]
  ];
  const BREATHING_VERTICES = [V_MID_A, V_MID_B, V_MID_C];
  const SPRING = { stiffness: 85, damping: 14, maxOffsetRatio: 0.12 };

  function stepSpring(s, target, dt) {
    let remaining = Math.min(Math.max(dt, 0), 0.05);
    while (remaining > 0) {
      const h = Math.min(remaining, 1 / 120);
      s.velocity += ((target - s.position) * SPRING.stiffness - s.velocity * SPRING.damping) * h;
      s.position += s.velocity * h;
      remaining -= h;
    }
    if (Math.abs(s.position - target) < 1e-4 && Math.abs(s.velocity) < 1e-4) {
      s.position = target;
      s.velocity = 0;
    }
  }

  function clampOffset(v, size) {
    const m = size * SPRING.maxOffsetRatio;
    return Math.max(-m, Math.min(m, v));
  }

  function plateLayout(w, h) {
    const mobile = w < 768;
    const left = mobile ? Math.min(Math.max(w * 0.05, 16), 22) : w * 0.05;
    const top = Math.max(h * 0.095, mobile ? 84 : 96);
    const height = mobile ? Math.min(h * 0.4, 330) : h - top - h * 0.075;
    return { left, top, width: w - left * 2, height, mobile };
  }

  function insetPolygon(pts, d) {
    const n = pts.length;
    const area = pts.reduce((sum, p, i) => {
      const q = pts[(i + 1) % n];
      return sum + (p[0] * q[1] - q[0] * p[1]);
    }, 0);
    const sign = area > 0 ? 1 : -1;
    const edges = pts.map((p, i) => {
      const q = pts[(i + 1) % n];
      let nx = -(q[1] - p[1]);
      let ny = q[0] - p[0];
      const len = Math.hypot(nx, ny) || 1;
      nx = (nx / len) * sign * d;
      ny = (ny / len) * sign * d;
      return [
        [p[0] + nx, p[1] + ny],
        [q[0] + nx, q[1] + ny]
      ];
    });
    return edges.map((e, i) => {
      const [a, b] = edges[(i - 1 + n) % n];
      const [c] = e;
      const dx1 = b[0] - a[0];
      const dy1 = b[1] - a[1];
      const dx2 = e[1][0] - c[0];
      const dy2 = e[1][1] - c[1];
      const det = dx1 * dy2 - dy1 * dx2;
      if (Math.abs(det) < 1e-9) return c;
      const t = ((c[0] - a[0]) * dy2 - (c[1] - a[1]) * dx2) / det;
      return [a[0] + dx1 * t, a[1] + dy1 * t];
    });
  }

  function roundedShape(pts, r, THREE) {
    const shape = new THREE.Shape();
    const n = pts.length;
    for (let i = 0; i < n; i++) {
      const p = pts[i];
      const prev = pts[(i - 1 + n) % n];
      const next = pts[(i + 1) % n];
      const v1 = [prev[0] - p[0], prev[1] - p[1]];
      const v2 = [next[0] - p[0], next[1] - p[1]];
      const l1 = Math.hypot(v1[0], v1[1]);
      const l2 = Math.hypot(v2[0], v2[1]);
      const rad = Math.min(r, l1 * 0.4, l2 * 0.4);
      const a = [p[0] + (v1[0] / l1) * rad, p[1] + (v1[1] / l1) * rad];
      const b = [p[0] + (v2[0] / l2) * rad, p[1] + (v2[1] / l2) * rad];
      if (i === 0) shape.moveTo(a[0], a[1]);
      else shape.lineTo(a[0], a[1]);
      shape.quadraticCurveTo(p[0], p[1], b[0], b[1]);
    }
    shape.closePath();
    return shape;
  }

  /**
   * Composites ./Assets/profile.png naturally onto a 16:9 dark obsidian-crimson
   * studio backdrop: left side stays deep black for typography; right side frames
   * Priyansh's portrait with soft radial feathering and zero face distortion.
   */
  function buildHeroCompositeTexture(THREE, src, onReady) {
    const W = 1920;
    const H = 1080;
    const canvas = document.createElement("canvas");
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext("2d");

    function paintBase() {
      const bgGrad = ctx.createLinearGradient(0, 0, W, H);
      bgGrad.addColorStop(0, "#050205");
      bgGrad.addColorStop(0.45, "#0d0308");
      bgGrad.addColorStop(0.76, "#2c0614");
      bgGrad.addColorStop(1, "#4c0a21");
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, W, H);

      const halo = ctx.createRadialGradient(W * 0.71, H * 0.44, 40, W * 0.71, H * 0.48, H * 0.65);
      halo.addColorStop(0, "rgba(255, 42, 95, 0.42)");
      halo.addColorStop(0.45, "rgba(184, 20, 66, 0.2)");
      halo.addColorStop(1, "rgba(5, 2, 5, 0)");
      ctx.fillStyle = halo;
      ctx.fillRect(0, 0, W, H);
    }

    paintBase();
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 8;

    const img = new Image();
    img.onload = () => {
      paintBase();

      /* Draw portrait preserving exact natural 1:1 aspect ratio, zero distortion */
      const targetH = H * 0.96;
      const aspect = img.naturalWidth / Math.max(1, img.naturalHeight);
      const targetW = targetH * aspect;
      const drawX = W * 0.71 - targetW * 0.5;
      const drawY = H - targetH + 18;

      const tmp = document.createElement("canvas");
      tmp.width = Math.ceil(targetW);
      tmp.height = Math.ceil(targetH);
      const tctx = tmp.getContext("2d");
      tctx.drawImage(img, 0, 0, tmp.width, tmp.height);

      /* Soft radial & edge feather so dark portrait backdrop melts into crimson smoke */
      tctx.globalCompositeOperation = "destination-in";
      const radMask = tctx.createRadialGradient(
        tmp.width * 0.5,
        tmp.height * 0.44,
        tmp.width * 0.22,
        tmp.width * 0.5,
        tmp.height * 0.48,
        tmp.width * 0.54
      );
      radMask.addColorStop(0, "rgba(0,0,0,1)");
      radMask.addColorStop(0.72, "rgba(0,0,0,0.92)");
      radMask.addColorStop(0.92, "rgba(0,0,0,0.35)");
      radMask.addColorStop(1, "rgba(0,0,0,0)");
      tctx.fillStyle = radMask;
      tctx.fillRect(0, 0, tmp.width, tmp.height);

      ctx.drawImage(tmp, drawX, drawY);

      /* Left vignette guard so hero typography stays ultra-legible */
      const leftGuard = ctx.createLinearGradient(0, 0, W * 0.62, 0);
      leftGuard.addColorStop(0, "rgba(4, 2, 5, 0.96)");
      leftGuard.addColorStop(0.62, "rgba(5, 2, 6, 0.82)");
      leftGuard.addColorStop(1, "rgba(5, 2, 6, 0)");
      ctx.fillStyle = leftGuard;
      ctx.fillRect(0, 0, W * 0.65, H);

      /* Subtle crimson-pink rim glow behind right edge */
      const rim = ctx.createRadialGradient(W * 0.72, H * 0.35, 30, W * 0.72, H * 0.38, 340);
      rim.addColorStop(0, "rgba(255, 85, 138, 0.14)");
      rim.addColorStop(1, "rgba(255, 42, 95, 0)");
      ctx.fillStyle = rim;
      ctx.fillRect(W * 0.4, 0, W * 0.6, H);

      tex.needsUpdate = true;
      onReady && onReady();
    };
    img.src = src;
    return tex;
  }

  function createStudioEnvironment(THREE, renderer) {
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envScene = new THREE.Scene();
    envScene.background = new THREE.Color(0x090407);

    const panels = [
      { pos: [-8, 6, 6], scale: [6, 4, 0.2], color: 0xffd6e4, intensity: 3.5 },
      { pos: [8, -4, 5], scale: [6, 3, 0.2], color: 0xff2a5f, intensity: 4.5 },
      { pos: [0, 9, 0], scale: [10, 0.2, 10], color: 0xff85b3, intensity: 2.8 },
      { pos: [0, -8, -4], scale: [10, 0.2, 10], color: 0x45091d, intensity: 2.0 }
    ];
    panels.forEach((p) => {
      const m = new THREE.Mesh(
        new THREE.BoxGeometry(1, 1, 1),
        new THREE.MeshBasicMaterial({ color: new THREE.Color(p.color).multiplyScalar(p.intensity) })
      );
      m.position.set(...p.pos);
      m.scale.set(...p.scale);
      envScene.add(m);
    });

    const rt = pmrem.fromScene(envScene, 0.04);
    pmrem.dispose();
    return rt;
  }

  function initShatteredGlassHero(options) {
    const { section, stage, copyEl, fallbackEl, portraitSrc, onReady } = options;
    if (!section || !stage) return { start: () => {} };

    if (!hasWebGL() || !window.THREE) {
      if (fallbackEl) fallbackEl.hidden = false;
      if (copyEl) copyEl.classList.add("is-fallback");
      onReady && onReady();
      return { start: () => {} };
    }

    const THREE = window.THREE;
    const reduceMotion = prefersReduced();
    const coarse = window.matchMedia("(pointer: coarse)").matches;

    const reflectionColor = new THREE.Color("#ff2a5f");
    const highlightColor = new THREE.Color("#ff85b3");

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: !coarse, alpha: true, powerPreference: "high-performance" });
    } catch {
      if (fallbackEl) fallbackEl.hidden = false;
      onReady && onReady();
      return { start: () => {} };
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, coarse ? 1.0 : 1.5));
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.02;
    stage.appendChild(renderer.domElement);
    renderer.domElement.style.cssText = "position:absolute;inset:0;width:100%;height:100%;display:block";

    const scene = new THREE.Scene();
    const envRT = createStudioEnvironment(THREE, renderer);
    scene.environment = envRT.texture;
    scene.environmentIntensity = 0.28;

    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
    camera.position.set(0, 0, 10);

    const plate = new THREE.Group();
    scene.add(plate);

    scene.add(new THREE.AmbientLight(0xffffff, 0.12));
    const key = new THREE.DirectionalLight(0xffe6ee, 0.78);
    key.position.set(-4, 5, 6);
    scene.add(key);
    const rim = new THREE.DirectionalLight(highlightColor, 0.55);
    rim.position.set(5, -3, 2);
    scene.add(rim);
    const cursorLight = new THREE.PointLight(reflectionColor, 0, 6, 1.6);
    cursorLight.position.set(0, 0, 1.5);
    scene.add(cursorLight);

    let textureReady = false;
    const portraitTex = buildHeroCompositeTexture(THREE, portraitSrc, () => {
      textureReady = true;
      stage.dataset.sceneReady = "1";
      onReady && onReady();
    });

    const baseMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x160910,
      roughness: 0.34,
      metalness: 0,
      specularIntensity: 0.42,
      specularColor: highlightColor,
      clearcoat: 0.72,
      clearcoatRoughness: 0.12,
      iridescence: 0.58,
      iridescenceIOR: 1.6,
      iridescenceThicknessRange: [100, 400],
      emissive: 0xffffff,
      emissiveMap: portraitTex,
      emissiveIntensity: 0.96,
      envMapIntensity: 0.32,
      transparent: true,
      opacity: 0.93
    });

    const tintIridescence = (shader) => {
      shader.uniforms.redReflection = { value: reflectionColor };
      shader.fragmentShader = "uniform vec3 redReflection;\n" + shader.fragmentShader;
      const chunk = THREE.ShaderChunk.lights_fragment_begin.replace(
        "material.iridescenceFresnel = mix(",
        `iridescenceFresnelDielectric = redReflection * dot(iridescenceFresnelDielectric, vec3(0.333333));
         iridescenceFresnelMetallic = redReflection * dot(iridescenceFresnelMetallic, vec3(0.333333));
         material.iridescenceFresnel = mix(`
      );
      shader.fragmentShader = shader.fragmentShader.replace("#include <lights_fragment_begin>", chunk);
    };

    const edgeMaterial = new THREE.LineBasicMaterial({
      color: reflectionColor,
      transparent: true,
      opacity: 0.32
    });

    let shards = [];
    let plateW = 1;
    let plateH = 1;
    let isMobile = false;

    function buildShards() {
      const previous = shards;
      shards.forEach((s) => {
        plate.remove(s.mesh);
        s.mesh.geometry.dispose();
        s.edge.geometry.dispose();
        s.mat.dispose();
      });
      shards = [];

      const t = reduceMotion ? 0 : performance.now() / 1000;
      const minSide = Math.min(plateW, plateH);

      SHARD_POLYGONS.forEach((poly, idx) => {
        const world = poly.map((p) => {
          let [px, py] = p;
          const b = BREATHING_VERTICES.indexOf(p);
          if (b >= 0) {
            px += Math.sin(t * 0.5 + b * 2.1) * 0.0055;
            py += Math.cos(t * 0.4 + b * 1.3) * 0.0055;
          }
          if (isMobile) [px, py] = [py, px];
          return [(px - 0.5) * plateW, (0.5 - py) * plateH];
        });

        const shape = roundedShape(insetPolygon(world, minSide * 0.011), minSide * 0.034, THREE);
        const depth = minSide * 0.044;
        const geo = new THREE.ExtrudeGeometry(shape, {
          depth,
          bevelEnabled: true,
          bevelThickness: depth * 0.35,
          bevelSize: depth * 0.3,
          bevelSegments: 3,
          curveSegments: 8
        });
        geo.translate(0, 0, -depth);

        /* Cover-fit UV mapping keeping subject centered on mobile too */
        const pos = geo.attributes.position;
        const uv = geo.attributes.uv;
        const imgAspect = 16 / 9;
        const plateAspect = plateW / plateH;
        let sx = 1;
        let sy = 1;
        if (plateAspect > imgAspect) sy = imgAspect / plateAspect;
        else sx = plateAspect / imgAspect;
        const subjectX = 0.71;
        const shift = sx < 1 ? Math.min(0.5, Math.max(0, (subjectX - 0.5) / (1 - sx))) : 0;
        for (let i = 0; i < pos.count; i++) {
          const u = (pos.getX(i) / plateW + 0.5) * sx + (1 - sx) / 2 + shift * (1 - sx);
          const v = (pos.getY(i) / plateH + 0.5) * sy + (1 - sy) / 2;
          uv.setXY(i, Math.min(1, Math.max(0, u)), v);
        }
        uv.needsUpdate = true;

        const mat = baseMaterial.clone();
        mat.onBeforeCompile = tintIridescence;
        mat.customProgramCacheKey = () => "crimson-pink-iridescence";

        const mesh = new THREE.Mesh(geo, mat);
        const edge = new THREE.LineSegments(new THREE.EdgesGeometry(geo, 25), edgeMaterial);
        mesh.add(edge);

        const centroid = world.reduce((acc, p) => [acc[0] + p[0] / world.length, acc[1] + p[1] / world.length], [0, 0]);
        const dir = new THREE.Vector3(centroid[0] / plateW, centroid[1] / plateH, 0.4 + (idx % 3) * 0.25).normalize();
        const spin = new THREE.Vector3((Math.random() - 0.5) * 1.5, (Math.random() - 0.5) * 1.5, (Math.random() - 0.5) * 0.8);

        mesh.userData.idx = idx;
        plate.add(mesh);
        shards.push({
          mesh,
          edge,
          mat,
          dir,
          spin: previous[idx]?.spin ?? spin,
          lift: previous[idx]?.lift ?? 0,
          phase: idx * 1.37,
          x: previous[idx]?.x ?? { position: 0, velocity: 0 },
          y: previous[idx]?.y ?? { position: 0, velocity: 0 },
          targetX: previous[idx]?.targetX ?? 0,
          targetY: previous[idx]?.targetY ?? 0
        });
      });
    }

    let layout = plateLayout(1, 1);
    let cachedRect = null;
    let rectDirty = true;
    let scrollDirty = true;
    let cachedScrollTarget = 0;

    function resize() {
      const w = section.clientWidth;
      const h = section.clientHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      layout = plateLayout(w, h);

      const worldPerPx = (2 * camera.position.z * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2))) / h;
      plateW = layout.width * worldPerPx;
      plateH = layout.height * worldPerPx;
      plate.position.set(0, -((layout.top - (h - layout.top - layout.height)) / 2) * worldPerPx, 0);
      isMobile = layout.mobile;
      camera.updateProjectionMatrix();
      buildShards();
      rectDirty = true;
      scrollDirty = true;

      if (!copyEl) return;
      if (layout.mobile) {
        const top = layout.top + layout.height + 18;
        Object.assign(copyEl.style, {
          left: `${layout.left}px`,
          top: `${top}px`,
          width: `${layout.width}px`,
          height: `${Math.max(h - top - 16, 220)}px`
        });
      } else {
        Object.assign(copyEl.style, {
          left: `${layout.left}px`,
          top: `${layout.top}px`,
          width: `${layout.width}px`,
          height: `${layout.height}px`
        });
      }
    }
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(section);

    const ndc = new THREE.Vector2(0, 0);
    const raycaster = new THREE.Raycaster();
    const dragPlane = new THREE.Plane();
    const grabLocal = new THREE.Vector3();
    const hitPoint = new THREE.Vector3();
    let dragIndex = -1;
    let dragPointerId = null;
    let dragZ = 0;
    const dragStart = new THREE.Vector2();
    let hovering = false;

    const shardMeshes = () => shards.map((s) => s.mesh);

    function readSectionRect() {
      if (!cachedRect || rectDirty) {
        cachedRect = section.getBoundingClientRect();
        rectDirty = false;
      }
      return cachedRect;
    }

    function onPointerMove(e) {
      const rect = readSectionRect();
      ndc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      ndc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      hovering = true;

      if (dragIndex >= 0 && e.pointerId === dragPointerId) {
        raycaster.setFromCamera(ndc, camera);
        if (raycaster.ray.intersectPlane(dragPlane, hitPoint)) {
          const local = plate.worldToLocal(hitPoint.clone());
          const s = shards[dragIndex];
          s.targetX = clampOffset(dragStart.x + local.x - grabLocal.x, plateW);
          s.targetY = clampOffset(dragStart.y + local.y - grabLocal.y, plateH);
        }
      }
    }

    function release() {
      if (dragIndex < 0) return;
      const s = shards[dragIndex];
      s.targetX = 0;
      s.targetY = 0;
      dragIndex = -1;
      section.classList.remove("shard-dragging");
      stage.style.cursor = "";
      if (dragPointerId !== null && section.hasPointerCapture(dragPointerId)) {
        section.releasePointerCapture(dragPointerId);
      }
      dragPointerId = null;
    }

    function onPointerDown(e) {
      if (dragIndex >= 0) return;
      if (e.pointerType === "mouse" && e.button !== 0) return;
      if (e.target.closest("a, button, input, textarea, nav")) return;
      if (readSectionRect().top < -section.clientHeight * 0.05) return;

      onPointerMove(e);
      scene.updateMatrixWorld(true);
      raycaster.setFromCamera(ndc, camera);
      const hit = raycaster.intersectObjects(shardMeshes(), false)[0];
      if (!hit) return;

      dragIndex = hit.object.userData.idx;
      dragPointerId = e.pointerId;
      const s = shards[dragIndex];
      dragZ = s.mesh.position.z;
      dragPlane.setFromNormalAndCoplanarPoint(new THREE.Vector3(0, 0, 1), hit.point);
      grabLocal.copy(plate.worldToLocal(hit.point.clone()));
      dragStart.set(s.x.position, s.y.position);
      section.setPointerCapture(e.pointerId);
      section.classList.add("shard-dragging");
      stage.style.cursor = "grabbing";
      e.preventDefault();
    }

    section.addEventListener("pointermove", (e) => {
      boostUntil = performance.now() + 800;
      onPointerMove(e);
    });
    section.addEventListener("pointerleave", () => {
      hovering = false;
      boostUntil = performance.now() + 600;
    });
    section.addEventListener("pointerdown", (e) => {
      boostUntil = performance.now() + 1000;
      onPointerDown(e);
    });
    section.addEventListener("pointerup", () => {
      boostUntil = performance.now() + 1200;
      release();
    });
    section.addEventListener("pointercancel", release);
    section.addEventListener("lostpointercapture", release);
    window.addEventListener("blur", release);

    const tilt = { x: 0, y: 0 };
    let hoverIndex = -1;
    let scrollSmooth = 0;
    let lastTime = performance.now();
    let lastRenderMs = 0;
    let boostUntil = 0;
    let visible = true;
    let started = false;
    let rafId = 0;

    window.addEventListener(
      "scroll",
      () => {
        if (visible) {
          rectDirty = true;
          scrollDirty = true;
          boostUntil = performance.now() + 900;
        }
      },
      { passive: true }
    );

    function scheduleHeroLoop() {
      if (!started || rafId || !visible || document.hidden) return;
      lastTime = performance.now();
      rafId = requestAnimationFrame(frame);
    }

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (!visible) release();
      else {
        rectDirty = true;
        scrollDirty = true;
        boostUntil = performance.now() + 600;
        scheduleHeroLoop();
      }
    });
    io.observe(section);
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden && visible) scheduleHeroLoop();
    });

    function frame(nowMs) {
      rafId = 0;
      if (!started || !visible || document.hidden) {
        lastTime = nowMs;
        return;
      }

      const interacting =
        nowMs < boostUntil ||
        dragIndex >= 0 ||
        hovering ||
        scrollSmooth > 0.001 ||
        Math.abs(tilt.x) > 0.002 ||
        Math.abs(tilt.y) > 0.002 ||
        shards.some((s) => s.lift > 0.005 || s.x.position !== 0 || s.y.position !== 0 || Math.abs(s.x.velocity) > 0.001);

      const idleInterval = coarse ? 66 : 45;
      if (!interacting && nowMs - lastRenderMs < idleInterval) {
        rafId = requestAnimationFrame(frame);
        return;
      }
      lastRenderMs = nowMs;
      const dt = Math.min((nowMs - lastTime) / 1000, 0.05);
      lastTime = nowMs;
      const time = nowMs / 1000;
      const damp = (k) => 1 - Math.exp(-k * dt);

      const dragging = dragIndex >= 0;
      const wantX = dragging ? tilt.x : hovering && !reduceMotion ? -ndc.y * THREE.MathUtils.degToRad(5.2) : 0;
      const wantY = dragging ? tilt.y : hovering && !reduceMotion ? ndc.x * THREE.MathUtils.degToRad(6.5) : 0;
      tilt.x += (wantX - tilt.x) * damp(5);
      tilt.y += (wantY - tilt.y) * damp(5);

      if (scrollDirty) {
        const rect = readSectionRect();
        cachedScrollTarget = THREE.MathUtils.clamp(-rect.top / (rect.height * 0.8), 0, 1);
        scrollDirty = false;
      }
      const scrollTarget = cachedScrollTarget;
      scrollSmooth += (scrollTarget - scrollSmooth) * damp(scrollTarget === 0 ? 18 : 9);
      if (scrollTarget === 0 && scrollSmooth < 0.002) scrollSmooth = 0;
      const sp = scrollSmooth * scrollSmooth * (3 - 2 * scrollSmooth);

      plate.rotation.set(tilt.x, tilt.y, 0);
      plate.updateMatrixWorld(true);

      hoverIndex = -1;
      if (hovering && !coarse && sp < 0.05) {
        raycaster.setFromCamera(ndc, camera);
        const hit = raycaster.intersectObjects(shardMeshes(), false)[0];
        if (hit) {
          hoverIndex = hit.object.userData.idx;
          cursorLight.position.set(hit.point.x, hit.point.y, hit.point.z + 1.2);
        }
      }
      cursorLight.intensity += ((hoverIndex >= 0 || dragIndex >= 0 ? 1.5 : 0) - cursorLight.intensity) * damp(6);

      /* NOTE: Geometry is built once on init/resize only — zero idle rebuild churn */
      const fly = sp * Math.max(plateW, plateH) * 0.9;
      shards.forEach((s, i) => {
        const moved = dragIndex === i || s.x.position !== 0 || s.y.position !== 0;
        s.lift += ((!moved && hoverIndex === i ? 1 : 0) - s.lift) * damp(7);
        stepSpring(s.x, s.targetX, dt);
        stepSpring(s.y, s.targetY, dt);

        const bob = reduceMotion || moved ? 0 : Math.sin(time * 0.8 + s.phase) * 0.028;
        s.mesh.position.set(
          s.dir.x * fly + s.x.position,
          s.dir.y * fly + s.y.position,
          (dragIndex === i ? dragZ : bob + s.lift * 0.35) + s.dir.z * fly * 0.6
        );
        s.mesh.rotation.set(
          s.spin.x * sp + s.lift * -0.05 * ndc.y + s.y.position * -0.06,
          s.spin.y * sp + s.lift * 0.06 * ndc.x + s.x.position * 0.06,
          s.spin.z * sp + s.x.position * 0.025
        );
        s.mat.emissiveIntensity = (textureReady ? 0.96 : 0) * (1 - sp * 0.5) + s.lift * 0.08;
      });

      if (copyEl) {
        const shiftX = isMobile ? 0 : -sp * 140;
        copyEl.style.transform = `perspective(1400px) rotateX(${(-tilt.x * 180) / Math.PI}deg) rotateY(${
          (tilt.y * 180) / Math.PI
        }deg) translate3d(${shiftX}px, ${-sp * 50}px, ${sp * 70}px)`;
        copyEl.style.opacity = String(Math.max(0, 1 - sp * 1.25));
      }

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(frame);
    }

    function start() {
      if (started) return;
      started = true;
      lastTime = performance.now();
      renderer.render(scene, camera);
      scheduleHeroLoop();
    }

    return { start };
  }

  window.PortfolioVisuals = {
    hasWebGL,
    initSparkCursor,
    initShatteredGlassHero
  };
})();
