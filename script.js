(() => {
  "use strict";

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* =========================================================
   * VERIFIED PROJECT CATALOG (100% GENUINE DATA)
   * ======================================================= */
  const PROJECTS = [
    {
      id: "cricket-360",
      title: "CRICKET 360 — End-to-End Cricket Analytics",
      subtitle: "22,000+ matches · 13,000+ players · 11.5M+ records",
      category: "Sports Analytics • Data Engineering",
      thumbs: ["./Assets/cricket360.png"],
      description:
        "Built an end-to-end cricket analytics platform covering 22,000+ matches, 13,000+ players, and 11.5M+ ball-by-ball records with automated Python pipelines and a 9-page Power BI dashboard.",
      tags: ["Python", "Pandas", "Power BI", "DAX", "Data Engineering"],
      repoUrl: "https://github.com/Priyansh9112004/CRICKET-360",
      liveUrl:
        "https://app.powerbi.com/links/blC_2mVsZQ?ctid=2864f9ea-0c7b-42dd-9963-ebea1864a44d&pbi_source=linkShare&bookmarkGuid=9c1eec19-64aa-481c-a6de-88965ba7e0e2"
    },
    {
      id: "fraud-detection",
      title: "Financial Fraud Detection & Risk Analytics",
      subtitle: "50,000+ transactions · Risk scoring · 3-page BI",
      category: "Finance Analytics",
      thumbs: ["./Assets/fraud.png", "./Assets/Page 2.png", "./Assets/Page 3.png"],
      description:
        "Analyzed 50,000+ transactions to identify suspicious activity using transaction frequency, location mismatch, device behaviour, amount anomalies, and customer risk profiling.",
      tags: ["Excel", "SQL", "Python", "Power BI"],
      repoUrl: "https://github.com/Priyansh9112004/Financial-Fraud-Detection-Risk-Analytics",
      liveUrl: "https://app.powerbi.com/links/F0ROzT_O5i?ctid=2864f9ea-0c7b-42dd-9963-ebea1864a44d&pbi_source=linkShare"
    },
    {
      id: "ecommerce-sales",
      title: "E-Commerce Recommendation & Sales Analysis",
      subtitle: "7,800+ records · RFM · Apriori market-basket",
      category: "Sales & Customer Analytics",
      thumbs: ["./Assets/Sales Dashboard.png"],
      description:
        "Analyzed 7,800+ transaction records to study sales performance, customer behaviour, RFM segments, and product relationships with an Apriori recommendation workflow.",
      tags: ["Excel", "SQL", "Python", "Power BI"],
      repoUrl: "https://github.com/Priyansh9112004/E-Commerce-Recommendation-Sales-Analysis",
      liveUrl: "https://app.powerbi.com/links/g_q9DTRXTU?ctid=2864f9ea-0c7b-42dd-9963-ebea1864a44d&pbi_source=linkShare"
    },
    {
      id: "hr-analytics",
      title: "HR Analytics Dashboard",
      subtitle: "Attrition · Workforce trends · Job-role KPIs",
      category: "People Analytics",
      thumbs: ["./Assets/HR.png"],
      description:
        "Built an interactive dashboard to analyze employee attrition, workforce distribution, departmental trends, job roles, and employee demographics.",
      tags: ["Power BI", "Excel"],
      repoUrl: "https://github.com/Priyansh9112004/HR-Analytics-Dashboard",
      liveUrl: "https://app.powerbi.com/links/6czq0Pu778?ctid=2864f9ea-0c7b-42dd-9963-ebea1864a44d&pbi_source=linkShare"
    },
    {
      id: "ola-rides",
      title: "Ola Ride Performance Dashboard",
      subtitle: "Bookings · Revenue · Cancellations · Vehicle KPIs",
      category: "Mobility Analytics",
      thumbs: ["./Assets/OLA overall.png"],
      description:
        "Tracked ride bookings, revenue, cancellations, customer ratings, payment methods, and vehicle-level performance through an interactive dashboard.",
      tags: ["Power BI", "Excel"],
      repoUrl: "https://github.com/Priyansh9112004/ola-sales-performance-dashboard",
      liveUrl:
        "https://app.powerbi.com/links/k4mMMzrhPT?ctid=2864f9ea-0c7b-42dd-9963-ebea1864a44d&pbi_source=linkShare&bookmarkGuid=272a5b8f-41e4-4774-b90e-0eb16a6d41c9"
    },
    {
      id: "rohit-sharma",
      title: "Rohit Sharma Career Statistics Dashboard",
      subtitle: "Test · ODI · T20I career milestones & trends",
      category: "Sports Analytics",
      thumbs: ["./Assets/RS.png"],
      description:
        "Developed an interactive cricket analytics dashboard to evaluate career performance across formats, including runs, centuries, batting average, strike rate, and yearly trends.",
      tags: ["Power BI", "Excel", "Data Visualization"],
      repoUrl: "https://github.com/Priyansh9112004/rohit-sharma-career-analysis-dashboard",
      liveUrl: "https://app.powerbi.com/links/UJBdZJVT5d?ctid=2864f9ea-0c7b-42dd-9963-ebea1864a44d&pbi_source=linkShare"
    }
  ];

  /* =========================================================
   * 1. NAVIGATION & MOBILE DRAWER
   * ======================================================= */
  const siteHeader = document.getElementById("siteHeader");
  const navLinksContainer = document.getElementById("navLinks");
  const menuButton = document.getElementById("menuBtn");
  const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
  const sections = document.querySelectorAll("main section[id]");

  function setMenuState(open) {
    if (!navLinksContainer || !menuButton) return;
    navLinksContainer.classList.toggle("active", open);
    menuButton.setAttribute("aria-expanded", String(open));
    const icon = menuButton.querySelector(".menu-icon");
    if (icon) icon.textContent = open ? "✕" : "☰";
  }

  if (menuButton) {
    menuButton.addEventListener("click", (e) => {
      e.stopPropagation();
      setMenuState(!navLinksContainer.classList.contains("active"));
    });
  }

  navLinks.forEach((link) => link.addEventListener("click", () => setMenuState(false)));

  document.addEventListener("click", (e) => {
    if (!navLinksContainer || !menuButton) return;
    if (!navLinksContainer.contains(e.target) && !menuButton.contains(e.target)) {
      setMenuState(false);
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 920) setMenuState(false);
  });

  let prevScrolled = false;
  window.addEventListener(
    "scroll",
    () => {
      if (!siteHeader) return;
      const isScrolled = window.scrollY > 36;
      if (isScrolled !== prevScrolled) {
        prevScrolled = isScrolled;
        siteHeader.classList.toggle("scrolled", isScrolled);
      }
    },
    { passive: true }
  );

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.id;
        navLinks.forEach((l) => l.classList.toggle("active", l.getAttribute("href") === `#${id}`));
      });
    },
    { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
  );
  sections.forEach((s) => sectionObserver.observe(s));

  /* =========================================================
   * 2. GLITCH STATEMENT LOADER (SMOOTH 60FPS ODOMETER + SLICE TEAR)
   * ======================================================= */
  function initGlitchLoader(options) {
    const opts = typeof options === "function" ? { onDone: options } : options || {};
    const onRevealStart = typeof opts.onRevealStart === "function" ? opts.onRevealStart : null;
    const onDone = typeof opts.onDone === "function" ? opts.onDone : null;

    const loader = document.getElementById("pageLoader");
    const countWrap = document.getElementById("loaderCount");
    const tensStrip = document.getElementById("tensStrip");
    const onesStrip = document.getElementById("onesStrip");
    const statement = document.getElementById("loaderStatement");
    const words = statement ? Array.from(statement.querySelectorAll(".glitch-loader__word")) : [];

    if (!loader) {
      onRevealStart && onRevealStart();
      onDone && onDone();
      return;
    }

    if (prefersReduced) {
      loader.remove();
      onRevealStart && onRevealStart();
      onDone && onDone();
      return;
    }

    document.body.style.overflow = "hidden";

    const totalAssets = 4; // profile.png, fonts, window load, hero shards ready
    let loaded = 0;
    let targetRatio = 0.25;
    let currentVal = 0;
    let finished = false;
    let lastPct = -1;
    let lastWordStep = -1;

    function tickAsset() {
      loaded += 1;
      targetRatio = Math.min(1, 0.2 + (loaded / totalAssets) * 0.8);
    }

    const preloadImg = new Image();
    preloadImg.onload = preloadImg.onerror = tickAsset;
    preloadImg.src = "./Assets/profile.png";

    (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(tickAsset, tickAsset);
    if (document.readyState === "complete") tickAsset();
    else window.addEventListener("load", tickAsset, { once: true });

    let sceneChecks = 0;
    const checkScene = () => {
      if (document.querySelector("[data-scene-ready]") || sceneChecks > 28) tickAsset();
      else {
        sceneChecks += 1;
        setTimeout(checkScene, 60);
      }
    };
    checkScene();

    const maxTimeout = setTimeout(() => {
      targetRatio = 1;
    }, 2200);

    let lastTime = performance.now();
    function loop(now) {
      const dt = Math.min(48, Math.max(4, now - lastTime));
      lastTime = now;

      const targetVal = targetRatio * 100;
      currentVal = Math.min(targetVal, currentVal + Math.max(0.42, (targetVal - currentVal) * 0.011 * dt));

      const pct = Math.floor(currentVal);
      const tens = Math.floor(currentVal / 10);
      const ones = pct % 10;

      if (tensStrip) {
        tensStrip.style.transform = `translate3d(0, ${-(tens * 1.05).toFixed(3)}em, 0)`;
      }
      if (onesStrip) {
        onesStrip.style.transform = `translate3d(0, ${-((9 - ones) * 1.05).toFixed(3)}em, 0)`;
      }

      if (pct !== lastPct) {
        lastPct = pct;
        loader.setAttribute("aria-valuenow", String(pct));

        /* Quantize word reveal updates to 4% steps so layout/style writes stay minimal */
        const wordStep = Math.floor(pct / 4);
        if (wordStep !== lastWordStep && words.length) {
          lastWordStep = wordStep;
          const frac = pct / 100;
          for (let idx = 0; idx < words.length; idx++) {
            const offset = idx / words.length;
            words[idx].style.opacity = String(Math.max(0, Math.min(1, (frac - offset * 0.65) * 3.1)).toFixed(2));
          }
        }
      }

      if (currentVal >= 99.6 && !finished) {
        finished = true;
        clearTimeout(maxTimeout);
        loader.setAttribute("aria-valuenow", "100");
        if (countWrap) countWrap.innerHTML = `<span class="glitch-loader__final">100</span>`;
        for (let idx = 0; idx < words.length; idx++) words[idx].style.opacity = "1";

        /* Render first frame of hero + restored 3D universe right before the veil tears open */
        setTimeout(() => {
          onRevealStart && onRevealStart();
        }, 90);
        setTimeout(() => loader.classList.add("is-revealing"), 280);
        setTimeout(() => {
          document.body.style.overflow = "";
          loader.remove();
          onDone && onDone();
        }, 1200);
        return;
      }

      requestAnimationFrame(loop);
    }
    requestAnimationFrame(loop);
  }

  /* =========================================================
   * 3. VENOM BUTTONS (DEFERRED WEBGL2 + GRACEFUL FALLBACK)
   * ======================================================= */
  function initVenomButton(hostEl) {
    if (!hostEl || hostEl.dataset.venomMounted) return;
    hostEl.dataset.venomMounted = "1";

    const anchor = hostEl.querySelector(".venom-anchor");
    const label = hostEl.dataset.venomLabel || hostEl.textContent.trim();
    const variant = hostEl.dataset.venomVariant || "primary";

    if (!anchor || typeof window.createVenomEngine !== "function") {
      hostEl.classList.add("is-fallback");
      return;
    }

    const engine = window.createVenomEngine(anchor, hostEl, {
      variant,
      reducedMotion: prefersReduced,
      labelSize: 14,
      halfHeight: 27,
      sidePad: 28,
      onLayout: (w, h) => {
        hostEl.style.width = `${Math.round(w)}px`;
        hostEl.style.height = `${Math.round(h)}px`;
      }
    });

    if (!engine) {
      hostEl.classList.add("is-fallback");
      return;
    }

    hostEl.classList.add("is-webgl");
    engine.setLabel(label);
  }

  function observeVenomButton(hostEl, rootMargin = "600px") {
    if (!hostEl) return;
    if (!("IntersectionObserver" in window)) {
      initVenomButton(hostEl);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          io.disconnect();
          initVenomButton(hostEl);
        }
      },
      { rootMargin }
    );
    io.observe(hostEl);
  }

  /* =========================================================
   * 4. CURSOR-REACTIVE GLASS STATS & GSAP COUNT-UP
   * ======================================================= */
  function initStatsSection() {
    const section = document.getElementById("stats");
    const panel = document.getElementById("statPanel");
    if (!section || !panel) return;

    /* Pointer spotlight & edge rim light */
    if (window.gsap && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      const target = { x: 0, y: 0, o: 0 };
      const current = { x: 0, y: 0, o: 0 };
      let last = performance.now();
      let running = false;

      const tick = () => {
        const now = performance.now();
        const dt = Math.min((now - last) / 1000, 0.05);
        last = now;
        current.x += (target.x - current.x) * (1 - Math.exp(-(prefersReduced ? 40 : 9) * dt));
        current.y += (target.y - current.y) * (1 - Math.exp(-(prefersReduced ? 40 : 9) * dt));
        current.o += (target.o - current.o) * (1 - Math.exp(-(prefersReduced ? 40 : 5.5) * dt));
        panel.style.setProperty("--mx", `${current.x.toFixed(1)}px`);
        panel.style.setProperty("--my", `${current.y.toFixed(1)}px`);
        panel.style.setProperty("--lo", current.o.toFixed(3));
        if (target.o === 0 && current.o < 0.003) {
          panel.style.setProperty("--lo", "0");
          running = false;
          window.gsap.ticker.remove(tick);
        }
      };

      section.addEventListener("pointermove", (e) => {
        if (e.pointerType === "touch") return;
        const rect = panel.getBoundingClientRect();
        target.x = e.clientX - rect.left;
        target.y = e.clientY - rect.top;
        if (target.o === 0) {
          current.x = target.x;
          current.y = target.y;
        }
        target.o = 1;
        if (!running) {
          running = true;
          last = performance.now();
          window.gsap.ticker.add(tick);
        }
      });

      section.addEventListener("pointerleave", () => {
        target.o = 0;
      });
    }

    /* GSAP count-up & progress bars */
    if (!window.gsap || !window.ScrollTrigger || prefersReduced) return;
    window.gsap.registerPlugin(window.ScrollTrigger);

    window.ScrollTrigger.config({ ignoreMobileResize: true, autoRefreshEvents: "visibilitychange,DOMContentLoaded,load" });

    const tl = window.gsap.timeline({
      scrollTrigger: { trigger: section, start: "top 82%", once: true }
    });

    tl.fromTo(panel, { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.55, ease: "power3.out", clearProps: "transform,opacity" });

    panel.querySelectorAll(".stat-item").forEach((item, idx) => {
      const numEl = item.querySelector(".stat-num");
      const figEl = item.querySelector(".stat-fig");
      const barEl = item.querySelector(".stat-bar");
      const labelEl = item.querySelector(".stat-label");
      const targetVal = Number(item.dataset.value || 0);
      if (!numEl || !figEl || !barEl || !labelEl) return;

      const counter = { v: 0 };
      let lastRounded = -1;
      const at = 0.1 + idx * 0.08;
      numEl.textContent = "0";
      tl.fromTo(figEl, { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: "power3.out", clearProps: "transform,opacity" }, at)
        .to(
          counter,
          {
            v: targetVal,
            duration: 0.95,
            ease: "power2.out",
            onUpdate: () => {
              const rounded = Math.round(counter.v);
              if (rounded !== lastRounded) {
                lastRounded = rounded;
                numEl.textContent = String(rounded);
              }
            },
            onComplete: () => {
              numEl.textContent = String(targetVal);
            }
          },
          at
        )
        .fromTo(barEl, { scaleX: 0 }, { scaleX: 1, duration: 0.95, ease: "power2.out" }, at)
        .fromTo(labelEl, { y: 10, opacity: 0 }, { y: 0, opacity: 1, duration: 0.42, ease: "power3.out", clearProps: "transform,opacity" }, at + 0.12);
    });
  }

  /* =========================================================
   * 5. HANGING PHYSICS PORTRAIT IN ABOUT
   * ======================================================= */
  function initHangingPhoto() {
    const rig = document.getElementById("hangRig");
    const swing = document.getElementById("hangSwing");
    const shadow = document.getElementById("hangShadow");
    if (!rig || !swing) return;

    const isCoarse = window.matchMedia("(pointer: coarse)").matches;
    const Fb = 18;
    const Ib = 55;
    const Lb = 0.32;
    const Rb = 5e-4;
    const clamp = (v, m) => Math.max(-m, Math.min(m, v));

    let angle = 0;
    let angularVel = 0;
    let roll = 0;
    let targetAngle = 0;
    let isDragging = false;
    let activePointerId = -1;
    let prevPointerX = 0;
    let lastMoveTime = performance.now();
    let isIntersecting = true;

    let cachedRigRect = null;
    let rigRectDirty = true;

    function getRigRect() {
      if (!cachedRigRect || rigRectDirty) {
        cachedRigRect = rig.getBoundingClientRect();
        rigRectDirty = false;
      }
      return cachedRigRect;
    }

    function getPivot() {
      const rect = getRigRect();
      return { x: rect.left + rect.width / 2, y: rect.top + 8 };
    }

    window.addEventListener(
      "scroll",
      () => {
        if (isIntersecting) rigRectDirty = true;
      },
      { passive: true }
    );
    window.addEventListener("resize", () => {
      rigRectDirty = true;
    });

    window.addEventListener(
      "pointermove",
      (e) => {
        if ((!isIntersecting && !isDragging) || document.hidden) return;
        const now = performance.now();
        const dt = Math.max((now - lastMoveTime) / 1000, 0.008);
        const vx = (e.clientX - prevPointerX) / dt;
        prevPointerX = e.clientX;
        lastMoveTime = now;

        if (isDragging && e.pointerId === activePointerId) {
          const pivot = getPivot();
          targetAngle = clamp(Math.atan2(-(e.clientX - pivot.x), Math.max(e.clientY - pivot.y, 60)), Lb);
          return;
        }
        if (prefersReduced || isCoarse) return;
        const rect = getRigRect();
        const dist =
          Math.abs(e.clientX - (rect.left + rect.width / 2)) +
          Math.max(0, Math.abs(e.clientY - (rect.top + rect.height / 2)) - rect.height / 2);
        const influence = Math.max(0, 1 - dist / 900);
        angularVel += clamp(-vx * Rb * influence, 0.25);
      },
      { passive: true }
    );

    swing.addEventListener("pointerdown", (e) => {
      isDragging = true;
      activePointerId = e.pointerId;
      swing.setPointerCapture && swing.setPointerCapture(e.pointerId);
      swing.style.cursor = "grabbing";
      prevPointerX = e.clientX;
    });

    const releaseHang = (e) => {
      if (e.pointerId === activePointerId) {
        isDragging = false;
        activePointerId = -1;
        targetAngle = 0;
        swing.style.cursor = "";
      }
    };
    window.addEventListener("pointerup", releaseHang);
    window.addEventListener("pointercancel", releaseHang);

    let prevFrame = performance.now();
    let rafId = 0;
    const isSettled = () =>
      !isDragging && Math.abs(angle) < 0.0005 && Math.abs(angularVel) < 0.0005 && Math.abs(roll) < 0.0005;

    function wakeTick() {
      if (rafId || !isIntersecting || document.hidden) return;
      prevFrame = performance.now();
      rafId = requestAnimationFrame(tick);
    }

    function tick(now) {
      rafId = 0;
      const dt = Math.min((now - prevFrame) / 1000, 0.05);
      prevFrame = now;
      if ((!isIntersecting && !isDragging) || document.hidden) return;

      const stiffness = isDragging ? Ib : Fb;
      const target = isDragging ? targetAngle : 0;
      angularVel += -stiffness * (angle - target) * dt;
      angularVel *= Math.exp(-4.0 * dt);
      angle += angularVel * dt;
      if (Math.abs(angle) > Lb) {
        angle = Math.sign(angle) * Lb;
        angularVel *= -0.25;
      }
      roll += (angularVel * 0.45 - roll) * (1 - Math.exp(-5 * dt));
      const deg = (angle * 180) / Math.PI;
      swing.style.transform = `rotateZ(${deg}deg) rotateY(${clamp(roll, 0.4) * 30}deg)`;
      if (shadow) {
        shadow.style.transform = `translateX(${-deg * 2.2}px) rotateZ(${deg * 0.8}deg)`;
      }

      if (!isSettled()) {
        rafId = requestAnimationFrame(tick);
      } else {
        angle = 0;
        angularVel = 0;
        roll = 0;
        swing.style.transform = "rotateZ(0deg) rotateY(0deg)";
        if (shadow) shadow.style.transform = "translateX(0px) rotateZ(0deg)";
      }
    }

    new IntersectionObserver(([entry]) => {
      isIntersecting = entry.isIntersecting;
      if (isIntersecting) wakeTick();
    }, { rootMargin: "200px" }).observe(rig);

    window.addEventListener(
      "pointermove",
      () => {
        if (isIntersecting && !document.hidden) wakeTick();
      },
      { passive: true }
    );
    swing.addEventListener("pointerdown", wakeTick, { passive: true });
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden && isIntersecting) wakeTick();
    });
  }

  /* =========================================================
   * 6. 3D CATMULL-ROM SPLINE -> 3x2 GRID PROJECTS
   * ======================================================= */
  function initSplineProjects(onSelectProject) {
    const container = document.getElementById("projectsSplineStage");
    const canvasWrap = document.getElementById("projectsCanvasWrap");
    const tooltip = document.getElementById("projectsTooltip");
    if (!container || !canvasWrap) return;

    if (prefersReduced || !window.THREE || !(window.PortfolioVisuals && window.PortfolioVisuals.hasWebGL())) {
      container.classList.add("is-disabled");
      return;
    }

    const THREE = window.THREE;
    const isMobile = window.matchMedia("(max-width: 768px), (pointer: coarse)").matches;
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: !isMobile, alpha: true, powerPreference: "high-performance" });
    } catch {
      container.classList.add("is-disabled");
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.1 : 1.5));
    renderer.setClearColor(0, 0);
    canvasWrap.appendChild(renderer.domElement);
    renderer.domElement.style.cssText = "position:absolute;inset:0;width:100%;height:100%;display:block";

    const scene = new THREE.Scene();
    const FOV = 42;
    const CAM_Z = 9;
    const CARD_W = 3.4;
    const SPACING = 0.13;
    const RAIL_SPAN = 1.7;
    const FLY_SPAN = 0.35;
    const HOLD = 0.12;
    const ASPECT_16_9 = 16 / 9;

    const camera = new THREE.PerspectiveCamera(FOV, 1, 0.1, 200);
    camera.position.set(0, 0, CAM_Z);

    const RAIL = isMobile
      ? [[0, 3, -50], [-4, 1.5, -26], [-3.5, 0, -8], [0, -0.6, 2.5], [3.5, 0, -8], [4, 1.5, -24], [1, 2.4, -32]]
      : [[0, 3, -60], [-10, 2, -34], [-12, 0.5, -14], [-7, -0.4, -1], [0, -0.8, 3.2], [7, -0.4, -1], [12, 0.6, -12], [9, 1.6, -26], [2, 2.2, -34]];

    const spline = new THREE.CatmullRomCurve3(RAIL.map(([x, y, z]) => new THREE.Vector3(x, y, z)), false, "centripetal");
    const samplePts = [];
    const sampleTangs = [];
    for (let i = 0; i <= 400; i++) {
      samplePts.push(spline.getPointAt(i / 400));
      sampleTangs.push(spline.getTangentAt(i / 400));
    }

    function sampleSpline(tNorm, outPos, outTang) {
      const scaled = Math.max(0, Math.min(1, tNorm)) * 400;
      const idx = Math.min(Math.floor(scaled), 399);
      const frac = scaled - idx;
      outPos.lerpVectors(samplePts[idx], samplePts[idx + 1], frac);
      outTang.lerpVectors(sampleTangs[idx], sampleTangs[idx + 1], frac).normalize();
    }

    const clamp01 = (v) => Math.max(0, Math.min(1, v));
    const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
    const totalSpan = RAIL_SPAN + FLY_SPAN + (PROJECTS.length - 1) * SPACING + HOLD;

    function getCardProgress(scrollNorm, index) {
      const r = clamp01(scrollNorm) * totalSpan - index * SPACING;
      return {
        rail: clamp01(r / RAIL_SPAN),
        fly: clamp01((r - RAIL_SPAN) / FLY_SPAN),
        opacity: r <= 0 ? 0 : Math.min(1, r / 0.12)
      };
    }

    function computeGridCells(count, width, height) {
      const vFovRad = (FOV / 2) * (Math.PI / 180);
      const viewH = 2 * CAM_Z * Math.tan(vFovRad);
      const aspect = width / Math.max(1, height);
      const viewW = viewH * aspect;
      const cols = aspect < 0.8 ? 2 : 3;
      const rows = Math.ceil(count / cols);
      const topFrac = Math.min(0.42, Math.max(0.27, 250 / Math.max(height, 1)));
      const topReserved = viewH * topFrac;
      const availH = viewH - topReserved - viewH * 0.03;
      const gap = Math.min(viewW, viewH) * 0.018;
      let cellW = Math.min((viewW * 0.94 - gap * (cols - 1)) / cols, ((availH - gap * (rows - 1)) / rows) * ASPECT_16_9);
      cellW = Math.max(cellW, 0.5);
      const cellH = cellW / ASPECT_16_9;
      const totalGridW = cols * cellW + (cols - 1) * gap;
      const totalGridH = rows * cellH + (rows - 1) * gap;
      const startY = viewH / 2 - topReserved - (availH - totalGridH) / 2;

      const cells = Array.from({ length: count }, (_, idx) => {
        const c = idx % cols;
        const r = Math.floor(idx / cols);
        return {
          x: -totalGridW / 2 + cellW / 2 + c * (cellW + gap),
          y: startY - cellH / 2 - r * (cellH + gap),
          side: cols > 1 && c === 0 ? -1 : cols > 1 && c === cols - 1 ? 1 : 0,
          vert: r === 0 ? 1 : r === rows - 1 ? -1 : 0
        };
      });
      return { cells, cellW, cellH };
    }

    const VERT_SHADER = `varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;
    const FRAG_SHADER = `
      uniform sampler2D map;
      uniform vec2 uvScale;
      uniform vec2 uvOffset;
      uniform float uOpacity;
      uniform float uHover;
      uniform float uReady;
      varying vec2 vUv;
      float rbox(vec2 p, vec2 b, float r) { vec2 q = abs(p) - b + r; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r; }
      void main() {
        vec2 uv = vUv;
        if (!gl_FrontFacing) uv.x = 1.0 - uv.x;
        vec2 p = (uv - 0.5) * vec2(${ASPECT_16_9.toFixed(4)}, 1.0);
        float d = rbox(p, vec2(${(ASPECT_16_9 / 2).toFixed(4)}, 0.5), 0.07);
        float mask = 1.0 - smoothstep(-0.003, 0.003, d);
        if (mask < 0.01) discard;
        vec3 tex = texture2D(map, uv * uvScale + uvOffset).rgb;
        vec3 col = mix(vec3(0.05, 0.02, 0.04), tex, uReady);
        col *= 0.86 + 0.24 * uHover;
        col += vec3(1.0) * 0.06 * smoothstep(0.55, 1.0, uv.y) * (1.0 - uv.x * 0.6);
        col += vec3(1.0, 0.16, 0.37) * 0.2 * uHover * smoothstep(0.45, 0.0, uv.y);
        float rim = smoothstep(-0.022, -0.004, d);
        vec3 rimCol = mix(vec3(0.85, 0.65, 0.75), vec3(1.0, 0.25, 0.45), uHover);
        col = mix(col, rimCol, rim * (0.35 + 0.45 * uHover));
        gl_FragColor = vec4(col, mask * uOpacity);
      }
    `;

    const cardGeom = new THREE.PlaneGeometry(ASPECT_16_9, 1, 20, 12);
    const texLoader = new THREE.TextureLoader();
    const fallbackTex = new THREE.DataTexture(new Uint8Array([14, 6, 10, 255]), 1, 1);
    fallbackTex.needsUpdate = true;

    function fitUv(mat, w, h) {
      const r = w / Math.max(1, h);
      if (r > ASPECT_16_9) {
        const s = ASPECT_16_9 / r;
        mat.uniforms.uvScale.value.set(s, 1);
        mat.uniforms.uvOffset.value.set((1 - s) / 2, 0);
      } else {
        const s = r / ASPECT_16_9;
        mat.uniforms.uvScale.value.set(1, s);
        mat.uniforms.uvOffset.value.set(0, (1 - s) / 2);
      }
    }

    const cards = PROJECTS.map((proj, idx) => {
      const mat = new THREE.ShaderMaterial({
        vertexShader: VERT_SHADER,
        fragmentShader: FRAG_SHADER,
        transparent: true,
        side: THREE.DoubleSide,
        depthWrite: false,
        uniforms: {
          map: { value: fallbackTex },
          uvScale: { value: new THREE.Vector2(1, 1) },
          uvOffset: { value: new THREE.Vector2(0, 0) },
          uOpacity: { value: 0 },
          uHover: { value: 0 },
          uReady: { value: 0 }
        }
      });

      const mesh = new THREE.Mesh(cardGeom, mat);
      mesh.userData.index = idx;
      scene.add(mesh);

      const state = { project: proj, mesh, mat, thumbs: [], thumbIdx: 0, hover: 0 };
      proj.thumbs.forEach((url, tIdx) => {
        texLoader.load(encodeURI(url), (tex) => {
          tex.minFilter = THREE.LinearFilter;
          tex.generateMipmaps = false;
          tex.colorSpace = THREE.SRGBColorSpace;
          state.thumbs[tIdx] = tex;
          if (tIdx === 0) {
            mat.uniforms.map.value = tex;
            fitUv(mat, tex.image.width, tex.image.height);
            mat.uniforms.uReady.value = 1;
          }
        });
      });

      return state;
    });

    let viewW = 1;
    let viewH = 1;
    let gridInfo = null;
    function onResize() {
      viewW = canvasWrap.clientWidth;
      viewH = canvasWrap.clientHeight;
      renderer.setSize(viewW, viewH, false);
      camera.aspect = viewW / Math.max(1, viewH);
      camera.updateProjectionMatrix();
      gridInfo = computeGridCells(cards.length, viewW, viewH);
    }
    onResize();
    window.addEventListener("resize", onResize);

    let scrollTarget = 0;
    let scrollCurrent = 0;
    let isSectionVisible = false;

    let nearSpline = true;
    let splineScrollDirty = true;

    window.addEventListener(
      "scroll",
      () => {
        if (!nearSpline && !isSectionVisible) return;
        splineScrollDirty = true;
        boostFrames = 14;
      },
      { passive: true }
    );

    let splineRaf = 0;
    let boostFrames = 14;
    let lastSplineRenderMs = 0;
    function wakeSplineLoop() {
      if (splineRaf || !isSectionVisible || document.hidden || !gridInfo) return;
      lastTime = performance.now();
      splineRaf = requestAnimationFrame(renderLoop);
    }

    new IntersectionObserver(
      ([entry]) => {
        isSectionVisible = entry.isIntersecting;
        nearSpline = entry.isIntersecting;
        if (isSectionVisible) {
          splineScrollDirty = true;
          boostFrames = 14;
          wakeSplineLoop();
        }
      },
      { rootMargin: "320px" }
    ).observe(container);

    document.addEventListener("visibilitychange", () => {
      if (!document.hidden && isSectionVisible) wakeSplineLoop();
    });

    const raycaster = new THREE.Raycaster();
    const mouseNdc = new THREE.Vector2(9, 9);
    let hoverIndex = -1;
    let ptrX = 0;
    let ptrY = 0;
    let downX = 0;
    let downY = 0;

    function checkRaycast() {
      if (mouseNdc.x > 5) {
        hoverIndex = -1;
        return;
      }
      raycaster.setFromCamera(mouseNdc, camera);
      const hits = raycaster.intersectObjects(cards.filter((c) => c.mat.uniforms.uOpacity.value > 0.3).map((c) => c.mesh));
      hoverIndex = hits.length ? hits[0].object.userData.index : -1;
    }

    canvasWrap.addEventListener("pointermove", (e) => {
      const rect = canvasWrap.getBoundingClientRect();
      ptrX = e.clientX - rect.left;
      ptrY = e.clientY - rect.top;
      mouseNdc.set((ptrX / rect.width) * 2 - 1, -(ptrY / rect.height) * 2 + 1);
      boostFrames = 12;
    });
    canvasWrap.addEventListener("pointerleave", () => {
      mouseNdc.set(9, 9);
      boostFrames = 14;
    });
    canvasWrap.addEventListener("pointerdown", (e) => {
      downX = e.clientX;
      downY = e.clientY;
    });
    canvasWrap.addEventListener("pointerup", (e) => {
      if (Math.hypot(e.clientX - downX, e.clientY - downY) > 8) return;
      checkRaycast();
      if (hoverIndex >= 0) onSelectProject(cards[hoverIndex].project);
    });

    const ptPos = new THREE.Vector3();
    const ptTang = new THREE.Vector3();
    const flatTang = new THREE.Vector3();
    const normVec = new THREE.Vector3();
    const upVec = new THREE.Vector3(0, 1, 0);
    const rotMat = new THREE.Matrix4();
    const baseQuat = new THREE.Quaternion();
    const identityQuat = new THREE.Quaternion();
    const bankQuat = new THREE.Quaternion();
    const gridPos = new THREE.Vector3();
    const ctrlPos = new THREE.Vector3();
    const railEndPos = new THREE.Vector3();
    const tempVec = new THREE.Vector3();

    let lastTime = performance.now();
    let cycleTime = 0;

    let tipW = 240;
    let tipH = 90;

    function renderLoop(now) {
      splineRaf = 0;
      if (!isSectionVisible || document.hidden || !gridInfo) {
        lastTime = now;
        return;
      }

      if (splineScrollDirty) {
        const rect = container.getBoundingClientRect();
        const range = rect.height - window.innerHeight;
        scrollTarget = range > 0 ? clamp01(-rect.top / range) : 0;
        splineScrollDirty = false;
      }

      const scrollSettled = Math.abs(scrollTarget - scrollCurrent) < 0.0006;
      const hoverSettled = mouseNdc.x > 5 && hoverIndex < 0 && cards.every((c) => c.hover < 0.003);
      if (boostFrames > 0) boostFrames -= 1;

      /* When settled and not hovered, throttle GPU updates to ~2 FPS for idle thumbnail cycling only */
      if (scrollSettled && hoverSettled && boostFrames === 0 && now - lastSplineRenderMs < 480) {
        splineRaf = requestAnimationFrame(renderLoop);
        return;
      }
      lastSplineRenderMs = now;

      const dt = Math.min((now - lastTime) / 1000, 0.5);
      lastTime = now;
      scrollCurrent += (scrollTarget - scrollCurrent) * (1 - Math.exp(-7 * dt));
      cycleTime += dt;

      cards.forEach((c, idx) => {
        const prog = getCardProgress(scrollCurrent, idx);
        sampleSpline(prog.rail, ptPos, ptTang);

        flatTang.set(ptTang.x, 0, ptTang.z);
        if (flatTang.lengthSq() < 1e-4) flatTang.set(1, 0, 0);
        flatTang.normalize();
        normVec.crossVectors(flatTang, upVec).normalize();
        if (normVec.z < 0) normVec.negate();

        rotMat.makeBasis(tempVec.crossVectors(upVec, normVec).normalize(), upVec, normVec);
        baseQuat.setFromRotationMatrix(rotMat);

        const cardScale = CARD_W / ASPECT_16_9;
        const cell = gridInfo.cells[idx];

        if (prog.fly <= 0) {
          c.mesh.position.copy(ptPos);
          c.mesh.quaternion.copy(baseQuat);
          c.mesh.scale.setScalar(cardScale);
        } else {
          sampleSpline(1, railEndPos, ptTang);
          gridPos.set(cell.x, cell.y, 0);
          ctrlPos.set(cell.x + cell.side * gridInfo.cellW * 0.9, cell.y + cell.vert * gridInfo.cellH * 1.5, 1.2);
          const tEased = easeInOutCubic(prog.fly);
          const invT = 1 - tEased;
          c.mesh.position.set(
            invT * invT * railEndPos.x + 2 * invT * tEased * ctrlPos.x + tEased * tEased * gridPos.x,
            invT * invT * railEndPos.y + 2 * invT * tEased * ctrlPos.y + tEased * tEased * gridPos.y,
            invT * invT * railEndPos.z + 2 * invT * tEased * ctrlPos.z + tEased * tEased * gridPos.z
          );
          identityQuat.identity();
          c.mesh.quaternion.copy(baseQuat).slerp(identityQuat, tEased);
          bankQuat.setFromAxisAngle(tempVec.set(0, 0, 1), Math.sin(Math.PI * tEased) * 0.18 * (cell.side || cell.vert || 1));
          c.mesh.quaternion.multiply(bankQuat);
          c.mesh.scale.setScalar(THREE.MathUtils.lerp(cardScale, gridInfo.cellH, tEased));
        }

        c.mesh.renderOrder = Math.round(c.mesh.position.z * 100);
        c.hover += ((idx === hoverIndex ? 1 : 0) - c.hover) * (1 - Math.exp(-10 * dt));
        c.mat.uniforms.uHover.value = c.hover;
        c.mesh.scale.multiplyScalar(1 + c.hover * 0.05);
        c.mat.uniforms.uOpacity.value = prog.opacity;
        c.mesh.visible = prog.opacity > 0.001;

        if (c.thumbs.length > 1) {
          const tIdx = Math.floor((cycleTime + idx * 0.7) / 2.4) % c.thumbs.length;
          if (tIdx !== c.thumbIdx && c.thumbs[tIdx]) {
            c.thumbIdx = tIdx;
            c.mat.uniforms.map.value = c.thumbs[tIdx];
            fitUv(c.mat, c.thumbs[tIdx].image.width, c.thumbs[tIdx].image.height);
          }
        }
      });

      scene.updateMatrixWorld(true);
      if (!isMobile) checkRaycast();
      canvasWrap.style.cursor = hoverIndex >= 0 ? "pointer" : "";

      if (tooltip) {
        if (hoverIndex >= 0) {
          const p = cards[hoverIndex].project;
          if (tooltip.dataset.id !== p.id) {
            tooltip.dataset.id = p.id;
            tooltip.querySelector("[data-c]").textContent = p.category;
            tooltip.querySelector("[data-t]").textContent = p.title;
            tooltip.querySelector("[data-s]").textContent = p.subtitle;
            tipW = tooltip.offsetWidth || 240;
            tipH = tooltip.offsetHeight || 90;
          }
          tooltip.style.opacity = "1";
          const maxL = viewW - tipW - 10;
          const maxT = viewH - tipH - 10;
          tooltip.style.transform = `translate3d(${Math.max(8, Math.min(ptrX + 18, maxL))}px, ${Math.max(8, Math.min(ptrY + 18, maxT))}px, 0)`;
        } else {
          tooltip.style.opacity = "0";
        }
      }

      renderer.render(scene, camera);
      splineRaf = requestAnimationFrame(renderLoop);
    }
    wakeSplineLoop();
  }

  /* =========================================================
   * 7. PROJECT MODAL (PREV/NEXT + MULTI-PAGE GALLERY)
   * ======================================================= */
  const modal = document.getElementById("dashboardModal");
  const modalCat = document.getElementById("modalCategory");
  const modalTitle = document.getElementById("modalTitle");
  const modalImage = document.getElementById("modalImage");
  const modalGalleryNav = document.getElementById("modalGalleryNav");
  const modalDesc = document.getElementById("modalDesc");
  const modalTags = document.getElementById("modalTags");
  const modalGithub = document.getElementById("modalGithub");
  const modalLive = document.getElementById("modalLive");
  const modalCloseBtn = document.getElementById("modalCloseBtn");
  const modalPrevProj = document.getElementById("modalPrevProj");
  const modalNextProj = document.getElementById("modalNextProj");

  let activeProjectIndex = 0;

  function openProjectModal(projectOrId) {
    const idx =
      typeof projectOrId === "string"
        ? PROJECTS.findIndex((p) => p.id === projectOrId)
        : PROJECTS.findIndex((p) => p.id === projectOrId.id);
    if (idx < 0 || !modal) return;

    activeProjectIndex = idx;
    const p = PROJECTS[idx];

    modalCat.textContent = p.category;
    modalTitle.textContent = p.title;
    modalImage.src = p.thumbs[0];
    modalImage.alt = p.title;
    modalDesc.textContent = p.description;
    modalTags.innerHTML = p.tags.map((t) => `<span>${t}</span>`).join("");
    modalGithub.href = p.repoUrl;
    modalLive.href = p.liveUrl;

    if (p.thumbs.length > 1) {
      modalGalleryNav.hidden = false;
      modalGalleryNav.innerHTML = p.thumbs
        .map(
          (src, i) =>
            `<button type="button" class="gallery-pill ${i === 0 ? "active" : ""}" data-src="${src}">Page ${i + 1}</button>`
        )
        .join("");
      modalGalleryNav.querySelectorAll(".gallery-pill").forEach((pill) => {
        pill.addEventListener("click", () => {
          modalGalleryNav.querySelectorAll(".gallery-pill").forEach((x) => x.classList.remove("active"));
          pill.classList.add("active");
          modalImage.src = pill.dataset.src;
        });
      });
    } else {
      modalGalleryNav.hidden = true;
      modalGalleryNav.innerHTML = "";
    }

    modal.hidden = false;
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    if (!modal) return;
    modal.hidden = true;
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  if (modalPrevProj) {
    modalPrevProj.addEventListener("click", () => {
      openProjectModal(PROJECTS[(activeProjectIndex - 1 + PROJECTS.length) % PROJECTS.length]);
    });
  }
  if (modalNextProj) {
    modalNextProj.addEventListener("click", () => {
      openProjectModal(PROJECTS[(activeProjectIndex + 1) % PROJECTS.length]);
    });
  }
  if (modalCloseBtn) modalCloseBtn.addEventListener("click", closeModal);
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (!modal || modal.hidden) return;
    if (e.key === "Escape") closeModal();
    if (e.key === "ArrowLeft") openProjectModal(PROJECTS[(activeProjectIndex - 1 + PROJECTS.length) % PROJECTS.length]);
    if (e.key === "ArrowRight") openProjectModal(PROJECTS[(activeProjectIndex + 1) % PROJECTS.length]);
  });

  document.querySelectorAll(".inspect-btn").forEach((btn) => {
    btn.addEventListener("click", () => openProjectModal(btn.dataset.projectId));
  });

  /* Project Tool Filtering */
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const f = btn.dataset.filter;
      projectCards.forEach((card) => {
        const tools = (card.dataset.tools || "").split(" ");
        card.classList.toggle("is-hidden", f !== "all" && !tools.includes(f));
      });
      if (window.ScrollTrigger) window.ScrollTrigger.refresh();
    });
  });

  /* =========================================================
   * 8. INTERACTIVE SQL / EXCEL / POWER BI / PYTHON LABS
   * ======================================================= */
  const SQL_SNIPPETS = {
    cte: `<span class="kw">WITH</span> customer_risk <span class="kw">AS</span> (
  <span class="kw">SELECT</span>
    customer_id,
    <span class="fn">COUNT</span>(*) <span class="kw">AS</span> tx_count,
    <span class="fn">SUM</span>(amount) <span class="kw">AS</span> total_amount,
    <span class="fn">DENSE_RANK</span>() <span class="kw">OVER</span> (<span class="kw">ORDER BY</span> <span class="fn">SUM</span>(risk_score) <span class="kw">DESC</span>) <span class="kw">AS</span> risk_rank
  <span class="kw">FROM</span> transactions
  <span class="kw">GROUP BY</span> customer_id
)
<span class="kw">SELECT</span> * <span class="kw">FROM</span> customer_risk <span class="kw">WHERE</span> risk_rank &lt;= <span class="num">20</span>;`,
    joins: `<span class="kw">SELECT</span>
  t.transaction_id,
  c.customer_id,
  c.city,
  t.payment_method,
  t.amount
<span class="kw">FROM</span> transactions t
<span class="kw">INNER JOIN</span> customers c
  <span class="kw">ON</span> t.customer_id = c.customer_id
<span class="kw">WHERE</span> t.location_mismatch = <span class="num">1</span>
  <span class="kw">AND</span> t.device_change = <span class="num">1</span>;`,
    agg: `<span class="kw">SELECT</span>
  customer_id,
  <span class="fn">DATEDIFF</span>(<span class="fn">MAX</span>(order_date), <span class="fn">MIN</span>(order_date)) <span class="kw">AS</span> span_days,
  <span class="fn">COUNT</span>(<span class="kw">DISTINCT</span> order_id) <span class="kw">AS</span> frequency,
  <span class="fn">ROUND</span>(<span class="fn">SUM</span>(revenue), <span class="num">2</span>) <span class="kw">AS</span> monetary_value
<span class="kw">FROM</span> ecommerce_orders
<span class="kw">GROUP BY</span> customer_id
<span class="kw">ORDER BY</span> monetary_value <span class="kw">DESC</span>;`
  };

  const sqlLab = document.getElementById("sqlLab");
  const sqlOut = document.getElementById("sqlCodeOutput");
  if (sqlLab && sqlOut) {
    const tabs = sqlLab.querySelectorAll(".lab-tab");
    const nodes = sqlLab.querySelectorAll(".schema-node");
    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        tabs.forEach((t) => {
          t.classList.remove("active");
          t.setAttribute("aria-selected", "false");
        });
        tab.classList.add("active");
        tab.setAttribute("aria-selected", "true");
        const k = tab.dataset.sql;
        sqlOut.querySelector("code").innerHTML = SQL_SNIPPETS[k] || SQL_SNIPPETS.cte;
        nodes.forEach((n, idx) => n.classList.toggle("active", (k === "cte" && idx === 0) || (k === "joins" && idx === 1) || (k === "agg" && idx === 2)));
      });
    });
  }

  const EXCEL_VIEWS = {
    pivot: [
      ["KPI Aggregation", "Pivot Tables", "Daily / Weekly / Monthly", "VALIDATED"],
      ["Cross-Sheet Mapping", "Lookup Functions", "Unified Reference Keys", "MATCHED"],
      ["Quality Control", "Data Validation", "Duplicate & Null Checks", "VERIFIED"],
      ["Trend Visuals", "Charts & Slicers", "Management Dashboards", "PUBLISHED"]
    ],
    lookup: [
      ["Customer Mapping", "VLOOKUP / XLOOKUP", "Master Table Sync", "MATCHED"],
      ["Conditional Checks", "IF / COUNTIFS / SUMIFS", "Exception Flagging", "AUDITED"],
      ["Date Standardization", "TEXT / DATEVALUE", "Uniform Reporting Periods", "CLEANED"],
      ["Google Sheets Sync", "Shared Workbooks", "Team QA Tracking", "LIVE"]
    ],
    cadence: [
      ["Daily Tracking", "Operational Sheets", "Volume & Status Logs", "ON TIME"],
      ["Weekly Summaries", "Pivot + Trend Charts", "KPI Performance Review", "DELIVERED"],
      ["Monthly Reports", "Comparative Analysis", "Executive Business Deck", "APPROVED"],
      ["Ad-Hoc Extraction", "Cleaned CSV / XLSX", "Power BI Ingestion Prep", "READY"]
    ]
  };

  const excelLab = document.getElementById("excelLab");
  const excelPreview = document.getElementById("excelPreview");
  if (excelLab && excelPreview) {
    const tabs = excelLab.querySelectorAll(".lab-tab");
    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        tabs.forEach((t) => {
          t.classList.remove("active");
          t.setAttribute("aria-selected", "false");
        });
        tab.classList.add("active");
        tab.setAttribute("aria-selected", "true");
        const rows = EXCEL_VIEWS[tab.dataset.excel] || EXCEL_VIEWS.pivot;
        excelPreview.innerHTML =
          `<div class="excel-row excel-head"><span>Dimension</span><span>Formula / Feature</span><span>Reporting Output</span><span>Status</span></div>` +
          rows.map(([d, f, o, s]) => `<div class="excel-row"><span>${d}</span><code>${f}</code><span>${o}</span><span class="badge-ok">${s}</span></div>`).join("");
      });
    });
  }

  const PBI_DATASETS = {
    cricket: {
      kpis: [["TOTAL PLAYERS", "13,163"], ["TOTAL MATCHES", "22,818"], ["BALL RECORDS", "11.5M+"]],
      bars: [["T20 Format Share", 62.08, "62.1%"], ["ODI Format Share", 13.93, "13.9%"], ["Multi-Page Depth", 90, "9 Pages"]],
      caption: "Verified snapshot from CRICKET 360 Power BI dashboard (Home, Players, Batting, Bowling, Teams, Matches, Records)."
    },
    ecommerce: {
      kpis: [["TOTAL REVENUE", "₹68.08M"], ["TOTAL ORDERS", "3,000"], ["TOTAL CUSTOMERS", "873"]],
      bars: [["UPI Payment Share", 34.01, "34.0%"], ["Credit Card Share", 20.01, "20.0%"], ["COD Payment Share", 16.65, "16.7%"]],
      caption: "Verified metrics from E-Commerce Sales & Recommendation Power BI dashboard (AOV ₹22.69K across 10,976 units)."
    },
    hr: {
      kpis: [["EMPLOYEES", "1,470"], ["ATTRITION RATE", "16.12%"], ["ACTIVE STAFF", "1,233"]],
      bars: [["R&D Attrition Share", 56.12, "56.1%"], ["Sales Attrition Share", 38.82, "38.8%"], ["HR Attrition Share", 5.06, "5.1%"]],
      caption: "Verified metrics from HR Analytics Power BI dashboard (237 attrition records, average employee age 37)."
    },
    fraud: {
      kpis: [["TRANSACTIONS", "50,000+"], ["LOW RISK", "30,489"], ["HIGH RISK", "4,598"]],
      bars: [["Low Risk Share", 60.98, "61.0%"], ["Medium Risk Share", 29.83, "29.8%"], ["High Risk Share", 9.2, "9.2%"]],
      caption: "Verified metrics from Financial Fraud Detection 3-page Power BI dashboard (Average Risk Score: 36)."
    }
  };

  const pbiLab = document.getElementById("powerbiLab");
  if (pbiLab) {
    const tabs = pbiLab.querySelectorAll(".lab-tab");
    const l1 = document.getElementById("pbiLabel1");
    const v1 = document.getElementById("pbiVal1");
    const l2 = document.getElementById("pbiLabel2");
    const v2 = document.getElementById("pbiVal2");
    const l3 = document.getElementById("pbiLabel3");
    const v3 = document.getElementById("pbiVal3");
    const barsEl = document.getElementById("pbiBars");
    const capEl = document.getElementById("pbiCaption");

    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        tabs.forEach((t) => {
          t.classList.remove("active");
          t.setAttribute("aria-selected", "false");
        });
        tab.classList.add("active");
        tab.setAttribute("aria-selected", "true");
        const ds = PBI_DATASETS[tab.dataset.pbi] || PBI_DATASETS.cricket;
        l1.textContent = ds.kpis[0][0];
        v1.textContent = ds.kpis[0][1];
        l2.textContent = ds.kpis[1][0];
        v2.textContent = ds.kpis[1][1];
        l3.textContent = ds.kpis[2][0];
        v3.textContent = ds.kpis[2][1];
        capEl.textContent = ds.caption;
        barsEl.innerHTML = ds.bars
          .map(
            ([name, pct, label]) =>
              `<div class="pbi-bar-row"><span class="bar-name">${name}</span><div class="bar-track"><div class="bar-fill" style="width:${pct}%"></div></div><span class="bar-pct">${label}</span></div>`
          )
          .join("");
      });
    });
  }

  const PY_SNIPPETS = {
    clean: `<span class="kw">import</span> pandas <span class="kw">as</span> pd
<span class="kw">import</span> numpy <span class="kw">as</span> np

<span class="cm"># Automated validation &amp; cleaning pipeline (CRICKET 360 / Fraud)</span>
df = pd.read_csv(<span class="str">"dataset.csv"</span>)
df = df.drop_duplicates().dropna(subset=[<span class="str">"id"</span>])
df[<span class="str">"amount_z"</span>] = (df[<span class="str">"amount"</span>] - df[<span class="str">"amount"</span>].mean()) / df[<span class="str">"amount"</span>].std()`,
    eda: `<span class="kw">import</span> matplotlib.pyplot <span class="kw">as</span> plt

<span class="cm"># Exploratory distribution &amp; anomaly profiling</span>
summary = df.groupby(<span class="str">"payment_method"</span>)[<span class="str">"amount"</span>].agg([<span class="str">"count"</span>, <span class="str">"mean"</span>, <span class="str">"sum"</span>])
ax = summary[<span class="str">"count"</span>].plot(kind=<span class="str">"bar"</span>, title=<span class="str">"Transaction Distribution"</span>)
plt.tight_layout()`,
    model: `<span class="cm"># Market-basket &amp; customer RFM segmentation workflow</span>
rfm = orders.groupby(<span class="str">"customer_id"</span>).agg(
    recency=(<span class="str">"order_date"</span>, <span class="str">"max"</span>),
    frequency=(<span class="str">"order_id"</span>, <span class="str">"nunique"</span>),
    monetary=(<span class="str">"revenue"</span>, <span class="str">"sum"</span>)
)
<span class="cm"># Apriori association rules applied for product recommendations</span>`
  };

  const pythonLab = document.getElementById("pythonLab");
  const pyOut = document.getElementById("pythonCodeOutput");
  if (pythonLab && pyOut) {
    const tabs = pythonLab.querySelectorAll(".lab-tab");
    const steps = pythonLab.querySelectorAll(".pipe-step");
    tabs.forEach((tab, idx) => {
      tab.addEventListener("click", () => {
        tabs.forEach((t) => {
          t.classList.remove("active");
          t.setAttribute("aria-selected", "false");
        });
        tab.classList.add("active");
        tab.setAttribute("aria-selected", "true");
        pyOut.querySelector("code").innerHTML = PY_SNIPPETS[tab.dataset.py] || PY_SNIPPETS.clean;
        steps.forEach((s, i) => s.classList.toggle("active", i === idx));
      });
    });
  }

  /* Copy Email Micro-Interaction */
  const copyEmailBtn = document.getElementById("copyEmailBtn");
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", async () => {
      const email = copyEmailBtn.dataset.email;
      try {
        await navigator.clipboard.writeText(email);
        const prev = copyEmailBtn.textContent;
        copyEmailBtn.textContent = "Copied ✓";
        setTimeout(() => (copyEmailBtn.textContent = prev), 1800);
      } catch {
        window.location.href = `mailto:${email}`;
      }
    });
  }

  /* =========================================================
   * 9. RESTORED THREE.JS 3D DATA UNIVERSE (#three-stage)
   * ======================================================= */
  const cameraRig = {
    x: 0,
    y: 0.4,
    z: prefersReduced ? 15.5 : 28,
    lookX: 0,
    lookY: 0,
    lookZ: 0,
    zoneEnergy: 1
  };

  function createGlowTexture() {
    const THREE = window.THREE;
    const c = document.createElement("canvas");
    c.width = 64;
    c.height = 64;
    const ctx = c.getContext("2d");
    const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    grad.addColorStop(0, "rgba(255, 255, 255, 1)");
    grad.addColorStop(0.28, "rgba(255, 110, 158, 0.85)");
    grad.addColorStop(0.65, "rgba(255, 42, 95, 0.25)");
    grad.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 64, 64);
    return new THREE.CanvasTexture(c);
  }

  function initThreeUniverse() {
    const canvas = document.getElementById("three-stage");
    if (!canvas || !window.THREE) return null;

    const THREE = window.THREE;
    const isMobileView = window.innerWidth < 768;
    const isCoarse = window.matchMedia("(pointer: coarse)").matches;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x040205, 0.025);

    const camera = new THREE.PerspectiveCamera(56, window.innerWidth / window.innerHeight, 0.1, 140);
    camera.position.set(cameraRig.x, cameraRig.y, cameraRig.z);

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: !isMobileView,
        powerPreference: "high-performance"
      });
    } catch {
      return null;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isCoarse || isMobileView ? 1.0 : 1.5));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x040205, 1);

    /* Lighting */
    scene.add(new THREE.AmbientLight(0x3a0b1d, 1.3));
    const keyLight = new THREE.PointLight(0xff2a5f, 4.2, 42);
    keyLight.position.set(6, 5, 10);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0xff85b3, 3.0, 42);
    rimLight.position.set(-8, -4, 8);
    scene.add(rimLight);

    /* Shared Materials (Black & Red/Pink Neon Palette) */
    const neonPrimaryWire = new THREE.MeshBasicMaterial({
      color: 0xff2a5f,
      wireframe: true,
      transparent: true,
      opacity: 0.65
    });
    const neonSecondaryWire = new THREE.MeshBasicMaterial({
      color: 0xff85b3,
      wireframe: true,
      transparent: true,
      opacity: 0.36
    });
    const neonGlassMat = new THREE.MeshStandardMaterial({
      color: 0x260814,
      emissive: 0xff2a5f,
      emissiveIntensity: 0.32,
      roughness: 0.25,
      metalness: 0.75,
      transparent: true,
      opacity: 0.72
    });
    const nodeCoreMat = new THREE.MeshBasicMaterial({
      color: 0xff9ec4,
      transparent: true,
      opacity: 0.9
    });
    const connectorMat = new THREE.LineBasicMaterial({
      color: 0xff2a5f,
      transparent: true,
      opacity: 0.28
    });

    /* Perspective Neon Cyber Grid Floor */
    const gridHelper = new THREE.GridHelper(90, 46, 0xff2a5f, 0x3b0c1e);
    gridHelper.position.set(0, -6.5, -14);
    gridHelper.material.transparent = true;
    gridHelper.material.opacity = 0.22;
    scene.add(gridHelper);

    /* Volumetric Glow Particle Field */
    const particleCount = isMobileView ? 400 : 900;
    const pPositions = new Float32Array(particleCount * 3);
    const pColors = new Float32Array(particleCount * 3);
    const colA = new THREE.Color(0xff2a5f);
    const colB = new THREE.Color(0xff85b3);
    const colC = new THREE.Color(0xffffff);

    for (let i = 0; i < particleCount; i++) {
      pPositions[i * 3] = (Math.random() - 0.5) * 46;
      pPositions[i * 3 + 1] = (Math.random() - 0.5) * 38;
      pPositions[i * 3 + 2] = (Math.random() - 0.5) * 44 - 10;

      const mix = Math.random();
      const c = mix < 0.55 ? colA : mix < 0.9 ? colB : colC;
      pColors[i * 3] = c.r;
      pColors[i * 3 + 1] = c.g;
      pColors[i * 3 + 2] = c.b;
    }

    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(pPositions, 3));
    pGeo.setAttribute("color", new THREE.BufferAttribute(pColors, 3));

    const particles = new THREE.Points(
      pGeo,
      new THREE.PointsMaterial({
        size: 0.24,
        map: createGlowTexture(),
        vertexColors: true,
        transparent: true,
        opacity: 0.85,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      })
    );
    scene.add(particles);

    /* ZONE 1: Hero Data Constellation Core */
    const heroGroup = new THREE.Group();
    heroGroup.position.set(isMobileView ? 0.3 : 2.2, 0.2, isMobileView ? -1.5 : 0);
    scene.add(heroGroup);

    const coreIco = new THREE.Mesh(new THREE.IcosahedronGeometry(2.1, 1), neonPrimaryWire);
    heroGroup.add(coreIco);

    const innerCore = new THREE.Mesh(new THREE.OctahedronGeometry(1.15, 0), neonGlassMat);
    heroGroup.add(innerCore);

    const torusSegs = isMobileView ? 96 : 160;
    const ring1 = new THREE.Mesh(new THREE.TorusGeometry(4.2, 0.018, 12, torusSegs), neonPrimaryWire);
    ring1.rotation.set(1.18, 0.35, 0.2);
    heroGroup.add(ring1);

    const ring2 = new THREE.Mesh(new THREE.TorusGeometry(5.6, 0.014, 12, torusSegs), neonSecondaryWire);
    ring2.rotation.set(0.5, 1.05, -0.45);
    heroGroup.add(ring2);

    const ring3 = new THREE.Mesh(new THREE.TorusGeometry(6.9, 0.01, 10, torusSegs), neonPrimaryWire);
    ring3.rotation.set(-0.8, 0.4, 0.7);
    heroGroup.add(ring3);

    const orbitNodes = new THREE.Group();
    heroGroup.add(orbitNodes);
    const orbitPositions = [];
    for (let i = 0; i < 30; i++) {
      const a = (i / 30) * Math.PI * 2;
      const r = 4.6 + (i % 3) * 0.75;
      const y = Math.sin(a * 2) * 1.4;
      const dot = new THREE.Mesh(new THREE.SphereGeometry(0.065 + (i % 3) * 0.02, 10, 10), nodeCoreMat);
      dot.position.set(Math.cos(a) * r, y, Math.sin(a) * r * 0.65);
      orbitNodes.add(dot);
      orbitPositions.push(dot.position.clone());
    }
    const linePts = [];
    for (let i = 0; i < orbitPositions.length; i++) {
      if (i % 2 === 0) {
        linePts.push(new THREE.Vector3(0, 0, 0), orbitPositions[i]);
      }
      const next = orbitPositions[(i + 1) % orbitPositions.length];
      linePts.push(orbitPositions[i], next);
    }
    const networkLines = new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(linePts), connectorMat);
    orbitNodes.add(networkLines);

    /* ZONE 2: SQL Relational Graph Cluster */
    const sqlGroup = new THREE.Group();
    sqlGroup.position.set(-5.8, -5.5, -10);
    scene.add(sqlGroup);

    const sqlNodes = [
      new THREE.Vector3(0, 1.8, 0),
      new THREE.Vector3(-2.4, -0.4, 0.8),
      new THREE.Vector3(2.2, -0.2, -0.8),
      new THREE.Vector3(0.2, -2.0, 0.5),
      new THREE.Vector3(2.8, 1.5, 0.4)
    ];
    sqlNodes.forEach((pos, idx) => {
      const mesh = new THREE.Mesh(
        new THREE.OctahedronGeometry(idx === 0 ? 0.72 : 0.48, 0),
        idx % 2 === 0 ? neonPrimaryWire : neonGlassMat
      );
      mesh.position.copy(pos);
      sqlGroup.add(mesh);
    });
    const sqlEdges = [];
    for (let i = 0; i < sqlNodes.length; i++) {
      for (let j = i + 1; j < sqlNodes.length; j++) {
        sqlEdges.push(sqlNodes[i], sqlNodes[j]);
      }
    }
    sqlGroup.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(sqlEdges), connectorMat));

    /* ZONE 3: Excel Isometric Matrix */
    const excelGroup = new THREE.Group();
    excelGroup.position.set(5.6, -10.5, -12);
    scene.add(excelGroup);

    const excelCells = [];
    for (let x = -2; x <= 2; x++) {
      for (let z = -2; z <= 2; z++) {
        const cell = new THREE.Mesh(
          new THREE.BoxGeometry(0.68, 0.22, 0.68),
          (x + z) % 2 === 0 ? neonGlassMat : neonPrimaryWire
        );
        cell.position.set(x * 0.86, 0, z * 0.86);
        excelCells.push(cell);
        excelGroup.add(cell);
      }
    }
    excelGroup.rotation.set(0.45, -0.5, 0.15);

    /* ZONE 4: Power BI KPI Bars + Donut Arc */
    const pbiGroup = new THREE.Group();
    pbiGroup.position.set(-5.2, -16, -10);
    scene.add(pbiGroup);

    const kpiHeights = [1.4, 2.6, 1.9, 3.2, 2.3];
    const kpiBars = [];
    kpiHeights.forEach((h, i) => {
      const bar = new THREE.Mesh(new THREE.BoxGeometry(0.55, h, 0.55), neonGlassMat);
      bar.position.set((i - 2) * 0.9, h * 0.5 - 1.5, 0);
      const wire = new THREE.Mesh(new THREE.BoxGeometry(0.58, h + 0.03, 0.58), neonPrimaryWire);
      wire.position.copy(bar.position);
      kpiBars.push({ bar, wire, baseH: h, phase: i * 0.8 });
      pbiGroup.add(bar, wire);
    });
    const kpiRing = new THREE.Mesh(new THREE.TorusGeometry(2.5, 0.12, 14, 70, Math.PI * 1.45), neonSecondaryWire);
    kpiRing.position.set(0, 0.4, -1.2);
    pbiGroup.add(kpiRing);

    /* ZONE 5: Python Twin Helix Pipeline */
    const pythonGroup = new THREE.Group();
    pythonGroup.position.set(5.2, -22, -11);
    scene.add(pythonGroup);

    for (let i = 0; i < 24; i++) {
      const t = i * 0.42;
      const y = (i - 12) * 0.34;
      const a = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 10), nodeCoreMat);
      a.position.set(Math.cos(t) * 1.6, y, Math.sin(t) * 1.6);
      const b = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 10), neonGlassMat);
      b.position.set(Math.cos(t + Math.PI) * 1.6, y, Math.sin(t + Math.PI) * 1.6);
      pythonGroup.add(a, b);
      const rung = new THREE.Line(
        new THREE.BufferGeometry().setFromPoints([a.position, b.position]),
        connectorMat
      );
      pythonGroup.add(rung);
    }

    /* Pointer Parallax */
    let mx = 0;
    let my = 0;
    if (!isCoarse) {
      window.addEventListener(
        "pointermove",
        (e) => {
          mx = (e.clientX / window.innerWidth - 0.5) * 1.6;
          my = (e.clientY / window.innerHeight - 0.5) * 1.1;
        },
        { passive: true }
      );
    }

    const clock = new THREE.Clock();
    let universeRaf = 0;
    let lastUniverseRenderMs = 0;
    let pageSuspended = false;
    let lifecycleSuspended = document.hidden;
    let contextLost = false;
    const minFrameMs = isCoarse || isMobileView ? 28 : 1000 / 60;

    function scheduleUniverse() {
      if (universeRaf || document.hidden || pageSuspended || contextLost) return;
      universeRaf = requestAnimationFrame(animate);
    }

    function animate(now) {
      universeRaf = 0;
      if (document.hidden || pageSuspended || contextLost) return;

      /* Small tolerance prevents a 60Hz rAF jitter sample from skipping an entire vsync. */
      if (minFrameMs > 0 && now - lastUniverseRenderMs + 0.5 < minFrameMs) {
        universeRaf = requestAnimationFrame(animate);
        return;
      }
      lastUniverseRenderMs = now;

      const t = clock.getElapsedTime();
      const camY = camera.position.y;

      if (!prefersReduced) {
        if (Math.abs(camY - 0.2) < 16) {
          coreIco.rotation.x = t * 0.11;
          coreIco.rotation.y = t * 0.16;
          innerCore.rotation.y = -t * 0.22;
          ring1.rotation.z = t * 0.08;
          ring2.rotation.x = 0.5 + Math.sin(t * 0.18) * 0.14;
          ring2.rotation.z = -t * 0.06;
          ring3.rotation.y = t * 0.05;
          orbitNodes.rotation.y = t * 0.07;
        }

        if (Math.abs(camY + 5.5) < 15) {
          sqlGroup.rotation.y = t * 0.12;
          sqlGroup.rotation.x = Math.sin(t * 0.22) * 0.09;
        }

        if (Math.abs(camY + 10.5) < 15) {
          excelCells.forEach((cell, idx) => {
            cell.position.y = Math.sin(t * 1.15 + idx * 0.38) * 0.24;
          });
        }

        if (Math.abs(camY + 16) < 15) {
          kpiBars.forEach(({ bar, wire, phase }) => {
            const s = 0.86 + Math.sin(t * 1.05 + phase) * 0.15;
            bar.scale.y = s;
            wire.scale.y = s;
          });
          kpiRing.rotation.z = t * 0.14;
        }

        if (Math.abs(camY + 22) < 15) {
          pythonGroup.rotation.y = t * 0.18;
        }

        particles.rotation.y = t * 0.008;
        keyLight.position.x = 6 + Math.sin(t * 0.24) * 2.4;
        rimLight.position.y = -4 + Math.cos(t * 0.2) * 2.4;
      }

      /* Smooth camera damping combining GSAP scroll rig + pointer parallax */
      const targetCamX = cameraRig.x + mx * 0.65;
      const targetCamY = cameraRig.y - my * 0.45;
      camera.position.x += (targetCamX - camera.position.x) * 0.06;
      camera.position.y += (targetCamY - camera.position.y) * 0.06;
      camera.position.z += (cameraRig.z - camera.position.z) * 0.06;
      camera.lookAt(cameraRig.lookX, cameraRig.lookY, cameraRig.lookZ);

      renderer.render(scene, camera);
      universeRaf = requestAnimationFrame(animate);
    }

    function suspendUniverse() {
      pageSuspended = true;
      if (universeRaf) {
        cancelAnimationFrame(universeRaf);
        universeRaf = 0;
      }
    }

    function resumeUniverse() {
      pageSuspended = false;
      lastUniverseRenderMs = 0;
      scheduleUniverse();
    }

    document.addEventListener("visibilitychange", () => {
      lifecycleSuspended = document.hidden;
      if (lifecycleSuspended) suspendUniverse();
      else resumeUniverse();
    });
    window.addEventListener("pagehide", () => {
      lifecycleSuspended = true;
      suspendUniverse();
    });
    window.addEventListener("pageshow", () => {
      lifecycleSuspended = false;
      resumeUniverse();
    });

    function handleWebGLContextLost(event) {
      event.preventDefault();
      contextLost = true;
      canvas.style.opacity = "0";
      suspendUniverse();
    }

    function handleWebGLContextRestored() {
      contextLost = false;
      /* Context loss also suspends the loop; restore lifecycle state before scheduling. */
      pageSuspended = lifecycleSuspended || document.hidden;
      lastUniverseRenderMs = 0;
      canvas.style.opacity = "1";
      scheduleUniverse();
    }

    canvas.addEventListener("webglcontextlost", handleWebGLContextLost, false);
    canvas.addEventListener("webglcontextrestored", handleWebGLContextRestored, false);

    /* Render frame 1 immediately so the restored 3D universe is visible on reveal */
    camera.lookAt(cameraRig.lookX, cameraRig.lookY, cameraRig.lookZ);
    renderer.render(scene, camera);
    scheduleUniverse();

    window.addEventListener("resize", () => {
      const mobile = window.innerWidth < 768;
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isCoarse || mobile ? 1.0 : 1.5));
      heroGroup.position.set(mobile ? 0.3 : 2.2, 0.2, mobile ? -1.5 : 0);
    });

    return { heroGroup };
  }

  /* =========================================================
   * 10. GSAP SCROLL REVEALS, CAMERA FLIGHT + BOOTSTRAP SEQUENCE
   * ======================================================= */
  function initGSAPReveals(threeRefs) {
    if (!window.gsap || prefersReduced) return;
    const gsap = window.gsap;

    gsap.from("[data-hero-copy] > *", {
      y: 14,
      opacity: 0,
      duration: 0.52,
      stagger: 0.04,
      ease: "power3.out",
      clearProps: "transform,opacity"
    });

    gsap.to(cameraRig, { z: 15.2, y: 0.1, duration: 1.15, ease: "power2.out" });
    if (threeRefs && threeRefs.heroGroup) {
      gsap.from(threeRefs.heroGroup.scale, { x: 0.68, y: 0.68, z: 0.68, duration: 1.05, ease: "power3.out" });
    }

    if (!window.ScrollTrigger) return;
    gsap.registerPlugin(window.ScrollTrigger);
    window.ScrollTrigger.config({
      ignoreMobileResize: true,
      autoRefreshEvents: "visibilitychange,DOMContentLoaded,load"
    });

    /* Scroll-linked 3D Camera Path flying between portfolio data zones */
    const sceneStops = [
      { id: "#about", cam: { x: -1.4, y: -2.6, z: 13.5, lookX: 0, lookY: -2.2, lookZ: -2 } },
      { id: "#skills", cam: { x: 1.6, y: -4.2, z: 12.8, lookX: 0, lookY: -4.2, lookZ: -5 } },
      { id: "#sql", cam: { x: -3.2, y: -5.4, z: 6.5, lookX: -5.2, lookY: -5.5, lookZ: -10 } },
      { id: "#excel", cam: { x: 2.8, y: -10.2, z: 4.5, lookX: 5.2, lookY: -10.5, lookZ: -12 } },
      { id: "#powerbi", cam: { x: -2.8, y: -15.4, z: 5.2, lookX: -5.0, lookY: -15.8, lookZ: -10 } },
      { id: "#python", cam: { x: 2.6, y: -21.4, z: 4.8, lookX: 5.0, lookY: -21.8, lookZ: -11 } },
      { id: "#projects", cam: { x: 0, y: -12.0, z: 15.0, lookX: 0, lookY: -12.0, lookZ: -8 } },
      { id: "#experience", cam: { x: -1.2, y: -7.5, z: 13.5, lookX: 0, lookY: -8.0, lookZ: -6 } },
      { id: "#contact", cam: { x: 0, y: 0.5, z: 18.0, lookX: 0, lookY: 0, lookZ: 0 } }
    ];

    let activeStopId = "#home";
    const moveCameraToStop = (stopId, cam) => {
      if (activeStopId === stopId) return;
      activeStopId = stopId;
      gsap.to(cameraRig, { ...cam, duration: 0.9, ease: "power2.out", overwrite: "auto" });
    };

    sceneStops.forEach((stop) => {
      const el = document.querySelector(stop.id);
      if (!el) return;
      window.ScrollTrigger.create({
        trigger: el,
        start: "top 65%",
        end: "bottom 35%",
        onEnter: () => moveCameraToStop(stop.id, stop.cam),
        onEnterBack: () => moveCameraToStop(stop.id, stop.cam)
      });
    });

    window.ScrollTrigger.create({
      trigger: "#home",
      start: "top 80%",
      end: "bottom 40%",
      onEnterBack: () => moveCameraToStop("#home", { x: 0, y: 0.1, z: 15.2, lookX: 0, lookY: 0, lookZ: 0 })
    });

    /* Lightweight single IntersectionObserver for section entrances (zero ScrollTrigger per-card overhead) */
    const revealSections = Array.from(document.querySelectorAll("main .section")).filter((sec) => sec.id !== "stats");
    if ("IntersectionObserver" in window && revealSections.length) {
      document.documentElement.classList.add("reveal-ready");
      const vh = window.innerHeight || 900;
      const revealIO = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting && entry.boundingClientRect.top > vh) return;
            entry.target.classList.remove("reveal-pending");
            entry.target.classList.add("reveal-active");
            revealIO.unobserve(entry.target);
          });
        },
        { rootMargin: "80px 0px -4% 0px", threshold: 0.01 }
      );
      revealSections.forEach((sec) => {
        if (sec.getBoundingClientRect().top > vh * 0.92) {
          sec.classList.add("reveal-pending");
          revealIO.observe(sec);
        } else {
          sec.classList.add("reveal-active");
        }
      });
    }
  }

  function observeSplineProjects(onSelectProject) {
    const projectsSec = document.getElementById("projects");
    let mounted = false;
    const mount = () => {
      if (mounted) return;
      mounted = true;
      initSplineProjects(onSelectProject);
    };
    if (!projectsSec || !("IntersectionObserver" in window)) {
      mount();
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          io.disconnect();
          mount();
        }
      },
      { rootMargin: "700px" }
    );
    io.observe(projectsSec);
  }

  /* Initialize lightweight hero shard geometry prep during loader (deferred rAF start) */
  let heroController = null;
  if (window.PortfolioVisuals) {
    heroController = window.PortfolioVisuals.initShatteredGlassHero({
      section: document.getElementById("home"),
      stage: document.getElementById("heroStage"),
      copyEl: document.getElementById("heroCopy"),
      fallbackEl: document.getElementById("heroFallback"),
      portraitSrc: "./Assets/profile.png"
    });
  }

  initStatsSection();
  initHangingPhoto();

  let threeRefs = null;
  let revealedStarted = false;

  initGlitchLoader({
    onRevealStart: () => {
      if (revealedStarted) return;
      revealedStarted = true;
      heroController && heroController.start();
      requestAnimationFrame(() => {
        threeRefs = initThreeUniverse();
        initVenomButton(document.getElementById("heroVenomBtn"));
      });
    },
    onDone: () => {
      if (window.PortfolioVisuals) {
        window.PortfolioVisuals.initSparkCursor(document.getElementById("sparkCursor"));
      }
      initGSAPReveals(threeRefs);
      observeSplineProjects(openProjectModal);
      observeVenomButton(document.getElementById("contactVenomBtn"), "600px");
      if (window.ScrollTrigger) {
        setTimeout(() => window.ScrollTrigger.refresh(), 100);
      }
    }
  });
})();
