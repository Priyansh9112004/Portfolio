(() => {
  "use strict";

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Encode spaces/unsafe characters without double-encoding pre-existing %XX escapes */
  function normalizeAssetUrl(rawUrl) {
    if (typeof rawUrl !== "string") return "";
    const trimmed = rawUrl.trim();
    if (!trimmed) return "";
    return trimmed.replace(/(%[0-9A-Fa-f]{2})|[^%]+|%/g, (seg, validPct) =>
      validPct ? validPct : encodeURI(seg)
    );
  }

  /* =========================================================
   * VERIFIED PROJECT CATALOG BUILDER (DATA-DRIVEN)
   * Loads from `window.PORTFOLIO_PROJECTS` (projectsData.js)
   * ======================================================= */
  function buildProjectCatalog(rawList) {
    if (!Array.isArray(rawList)) return [];
    const usedIds = new Set();

    return rawList
      .filter((item) => item && typeof item === "object")
      .map((item, idx) => {
        const rawBaseId =
          typeof item.id === "string" && item.id.trim()
            ? item.id.trim()
            : `project-${idx + 1}`;
        let uniqueId = rawBaseId;
        if (usedIds.has(uniqueId)) {
          let suffix = 2;
          while (usedIds.has(`${rawBaseId}-${suffix}`)) suffix += 1;
          uniqueId = `${rawBaseId}-${suffix}`;
        }
        usedIds.add(uniqueId);

        const title = String(item.title || item.name || `Project ${idx + 1}`).trim();
        const tabLabel = String(item.tabLabel || item.name || title).trim();
        const rawScreens = Array.isArray(item.screenshots)
          ? item.screenshots
          : Array.isArray(item.thumbs)
            ? item.thumbs
            : [];
        const screenshots = rawScreens
          .filter((src) => typeof src === "string" && src.trim().length > 0)
          .map((src) => src.trim());

        const rawTags = Array.isArray(item.tags)
          ? item.tags
          : Array.isArray(item.tools)
            ? item.tools
            : [];
        const tags = rawTags
          .filter((t) => typeof t === "string" && t.trim().length > 0)
          .map((t) => t.trim());

        const rawDetails = Array.isArray(item.details)
          ? item.details
          : typeof item.details === "string" && item.details.trim()
            ? [item.details]
            : [];
        const details = rawDetails
          .filter((d) => typeof d === "string" && d.trim().length > 0)
          .map((d) => d.trim());

        const repoUrl =
          typeof item.repoUrl === "string" && item.repoUrl.trim()
            ? item.repoUrl.trim()
            : typeof item.githubUrl === "string" && item.githubUrl.trim()
              ? item.githubUrl.trim()
              : "";

        const liveUrl =
          typeof item.liveUrl === "string" && item.liveUrl.trim()
            ? item.liveUrl.trim()
            : "";

        return {
          id: uniqueId,
          tabLabel,
          dateLabel: typeof item.dateLabel === "string" ? item.dateLabel.trim() : "",
          title,
          category: typeof item.category === "string" && item.category.trim() ? item.category.trim() : "Analytics Project",
          subtitle: typeof item.subtitle === "string" ? item.subtitle.trim() : "",
          description: typeof item.description === "string" ? item.description.trim() : "",
          details,
          aiWorkflow: typeof item.aiWorkflow === "string" ? item.aiWorkflow.trim() : "",
          verification: typeof item.verification === "string" ? item.verification.trim() : "",
          repoPrivate: Boolean(item.repoPrivate),
          repoAccessNote: typeof item.repoAccessNote === "string" ? item.repoAccessNote.trim() : "",
          pbixUrl: typeof item.pbixUrl === "string" ? item.pbixUrl.trim() : "",
          pbixLabel: typeof item.pbixLabel === "string" ? item.pbixLabel.trim() : "",
          pbixTitle: typeof item.pbixTitle === "string" ? item.pbixTitle.trim() : "",
          pbixStatus: typeof item.pbixStatus === "string" ? item.pbixStatus.trim() : "",
          pbixMissingLabel: typeof item.pbixMissingLabel === "string" ? item.pbixMissingLabel.trim() : "",
          pbixMissingReason: typeof item.pbixMissingReason === "string" ? item.pbixMissingReason.trim() : "",
          embedUrl: typeof item.embedUrl === "string" ? item.embedUrl.trim() : "",
          tags,
          screenshots,
          thumbs: screenshots,
          repoUrl,
          liveUrl
        };
      });
  }

  const PROJECTS = buildProjectCatalog(window.PORTFOLIO_PROJECTS);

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
   * 6. PERSISTENT 3D PROJECT SHOWCASE & DYNAMIC SLIDESHOW
   * ======================================================= */
  let modalOpenStateHook = null;

  function initProjectsShowcase(onInspectProject) {
    const section = document.getElementById("projects");
    const viewport = document.getElementById("projects3dViewport");
    const canvasWrap = document.getElementById("projectsCanvasWrap");
    const fallbackImg = document.getElementById("projectFallbackImg");
    const missingBox = document.getElementById("projectMissingFallback");
    const missingText = document.getElementById("projectMissingText");
    const stageCounter = document.getElementById("stageProjectCounter");
    const stageModeBadge = document.getElementById("stageModeBadge");

    const prevBtn = document.getElementById("slidePrevBtn");
    const toggleBtn = document.getElementById("slideToggleBtn");
    const nextBtn = document.getElementById("slideNextBtn");
    const slideDots = document.getElementById("slideDots");
    const slideCounter = document.getElementById("slideCounter");
    const inspectBtn = document.getElementById("showcaseInspectBtn");

    const tabsContainer = document.getElementById("projectSelectorTabs");
    const infoCard = document.getElementById("activeProjectCard");
    const catEl = document.getElementById("activeProjectCategory");
    const dateEl = document.getElementById("activeProjectDate");
    const subEl = document.getElementById("activeProjectSubtitle");
    const titleEl = document.getElementById("activeProjectTitle");
    const descEl = document.getElementById("activeProjectDesc");
    const pointsEl = document.getElementById("activeProjectPoints");
    const wfEl = document.getElementById("activeProjectWorkflow");
    const aiWrapEl = document.getElementById("activeProjectAiWrap");
    const aiTextEl = document.getElementById("activeProjectAiText");
    const verifyWrapEl = document.getElementById("activeProjectVerifyWrap");
    const verifyTextEl = document.getElementById("activeProjectVerifyText");
    const accessNoteEl = document.getElementById("activeProjectAccessNote");
    const pbixNoteEl = document.getElementById("activeProjectPbixNote");
    const tagsEl = document.getElementById("activeProjectTags");
    const linksEl = document.getElementById("activeProjectLinks");

    if (!section || !viewport || !tabsContainer || !PROJECTS.length) return;

    const SLIDE_INTERVAL_MS = 3800;
    const ASPECT_16_9 = 16 / 9;

    let activeProjIdx = 0;
    let activeSlideIdx = 0;
    let isPausedByUser = prefersReduced;
    let isSectionVisible = false;
    let isNearSection = false;
    let slideshowTimer = 0;
    let activeToken = 0;
    let modalIsOpen = false;

    /* WebGL stage controller reference (populated when Three.js mounts) */
    let stage3D = null;
    const failedUrls = new Set();

    function formatTwo(n) {
      return String(n).padStart(2, "0");
    }

    function clearSlideshowTimer() {
      if (slideshowTimer) {
        clearInterval(slideshowTimer);
        slideshowTimer = 0;
      }
    }

    function getActiveProject() {
      return PROJECTS[activeProjIdx] || PROJECTS[0];
    }

    function syncSlideshowTimer() {
      clearSlideshowTimer();
      const proj = getActiveProject();
      const slideCount = proj.screenshots.length;
      const webglContextDown = stage3D ? stage3D.isContextLost() : false;

      if (
        slideCount <= 1 ||
        prefersReduced ||
        isPausedByUser ||
        !isSectionVisible ||
        document.hidden ||
        modalIsOpen ||
        webglContextDown
      ) {
        return;
      }

      slideshowTimer = setInterval(() => {
        const currentProj = getActiveProject();
        if (currentProj.screenshots.length <= 1) {
          clearSlideshowTimer();
          return;
        }
        const nextSlide = (activeSlideIdx + 1) % currentProj.screenshots.length;
        showSlide(nextSlide, true);
      }, SLIDE_INTERVAL_MS);
    }

    function updateHudUI() {
      const proj = getActiveProject();
      const totalSlides = proj.screenshots.length;
      const isMulti = totalSlides > 1;

      if (stageCounter) {
        stageCounter.textContent = `${formatTwo(activeProjIdx + 1)} / ${formatTwo(PROJECTS.length)}`;
      }

      if (stageModeBadge) {
        stageModeBadge.classList.remove("is-live");
        if (totalSlides === 0) {
          stageModeBadge.textContent = "No Preview";
        } else if (!isMulti) {
          stageModeBadge.textContent = "Static Preview";
        } else if (prefersReduced) {
          stageModeBadge.textContent = "Manual Slides";
        } else if (isPausedByUser) {
          stageModeBadge.textContent = "Paused";
        } else {
          stageModeBadge.textContent = "Auto Slideshow";
          stageModeBadge.classList.add("is-live");
        }
      }

      if (prevBtn) {
        prevBtn.disabled = !isMulti;
        prevBtn.setAttribute("aria-disabled", String(!isMulti));
        prevBtn.title = isMulti ? "Previous screenshot" : "Static single screenshot";
      }
      if (nextBtn) {
        nextBtn.disabled = !isMulti;
        nextBtn.setAttribute("aria-disabled", String(!isMulti));
        nextBtn.title = isMulti ? "Next screenshot" : "Static single screenshot";
      }
      if (toggleBtn) {
        const disableToggle = !isMulti || prefersReduced;
        toggleBtn.disabled = disableToggle;
        toggleBtn.setAttribute("aria-disabled", String(disableToggle));
        toggleBtn.setAttribute("aria-pressed", String(isMulti ? isPausedByUser : false));
        toggleBtn.textContent = isPausedByUser ? "▶ Play" : "❚❚ Pause";
        toggleBtn.setAttribute(
          "aria-label",
          isPausedByUser ? "Play automatic slideshow" : "Pause automatic slideshow"
        );
        toggleBtn.title = !isMulti
          ? "Static single screenshot"
          : prefersReduced
            ? "Autoplay disabled due to reduced motion preference"
            : isPausedByUser
              ? "Resume automatic slideshow"
              : "Pause automatic slideshow";
      }

      if (slideCounter) {
        slideCounter.textContent =
          totalSlides === 0
            ? "0 / 0"
            : isMulti
              ? `${activeSlideIdx + 1} / ${totalSlides}`
              : "1 / 1 • Static";
      }

      if (slideDots) {
        slideDots.innerHTML = "";
        if (isMulti) {
          proj.screenshots.forEach((_, idx) => {
            const dot = document.createElement("button");
            dot.type = "button";
            dot.className = `slide-dot${idx === activeSlideIdx ? " is-active" : ""}`;
            dot.setAttribute("aria-label", `View screenshot ${idx + 1} of ${totalSlides}`);
            dot.setAttribute("aria-current", idx === activeSlideIdx ? "true" : "false");
            dot.addEventListener("click", () => {
              showSlide(idx, true);
              syncSlideshowTimer();
            });
            slideDots.appendChild(dot);
          });
        }
      }

      if (inspectBtn) {
        inspectBtn.disabled = totalSlides === 0;
        inspectBtn.textContent = isMulti ? `Inspect ${totalSlides} Pages ↗` : "Inspect Full View ↗";
      }
    }

    function showMissingState(show, reason) {
      const isMissing = Boolean(show);
      viewport.classList.toggle("is-missing", isMissing);
      if (isMissing) {
        if (fallbackImg) {
          fallbackImg.removeAttribute("src");
          fallbackImg.alt = "";
        }
        if (stage3D) stage3D.clearDisplay();
      }
      if (missingBox) missingBox.hidden = !isMissing;
      if (missingText && reason) missingText.textContent = reason;
    }

    function updateFallbackImage(proj, slideIdx, animateSwap, token) {
      if (!fallbackImg) return;
      const src = proj.screenshots[slideIdx] || "";
      if (!src || failedUrls.has(src)) {
        showMissingState(true, src ? `Screenshot not found: ${src}` : "No screenshots configured for this project.");
        return;
      }

      showMissingState(false);
      if (animateSwap && !prefersReduced && viewport.classList.contains("is-fallback")) {
        viewport.classList.add("is-swapping");
        setTimeout(() => {
          if (token === activeToken) viewport.classList.remove("is-swapping");
        }, 220);
      }

      fallbackImg.onload = () => {
        if (token !== activeToken) return;
        showMissingState(false);
      };
      fallbackImg.onerror = () => {
        failedUrls.add(src);
        if (token !== activeToken) return;
        showMissingState(true, `Preview unavailable for ${src}`);
      };
      fallbackImg.alt = `${proj.title} — Screenshot ${slideIdx + 1} of ${proj.screenshots.length}`;
      fallbackImg.src = normalizeAssetUrl(src);
    }

    function showSlide(slideIdx, animateSwap, isProjectSwitch = false) {
      const proj = getActiveProject();
      const count = proj.screenshots.length;
      if (count === 0) {
        activeSlideIdx = 0;
        showMissingState(true, "No screenshots configured for this project.");
        updateHudUI();
        if (stage3D) stage3D.clearDisplay();
        return;
      }

      const safeIdx = ((slideIdx % count) + count) % count;
      activeSlideIdx = safeIdx;
      const token = activeToken;

      updateHudUI();
      updateFallbackImage(proj, safeIdx, animateSwap, token);

      if (stage3D) {
        stage3D.setSlide(proj.screenshots[safeIdx], {
          token,
          animate: Boolean(animateSwap && !prefersReduced),
          fromBlank: Boolean(isProjectSwitch),
          onError: (badSrc) => {
            failedUrls.add(badSrc);
            if (token === activeToken && proj.screenshots[activeSlideIdx] === badSrc) {
              showMissingState(true, `Preview unavailable for ${badSrc}`);
            }
          }
        });

        /* Preload next slide for seamless looping on multi-image projects */
        if (count > 1) {
          const nextUrl = proj.screenshots[(safeIdx + 1) % count];
          if (nextUrl && !failedUrls.has(nextUrl)) stage3D.preload(nextUrl);
        }
      }
    }

    function renderProjectDetails(proj, animateCard) {
      if (!infoCard) return;

      if (animateCard && !prefersReduced) {
        infoCard.classList.add("is-swapping");
        requestAnimationFrame(() => {
          setTimeout(() => infoCard.classList.remove("is-swapping"), 210);
        });
      }

      if (catEl) {
        catEl.textContent = `${formatTwo(activeProjIdx + 1)} // ${proj.category}`;
      }
      if (dateEl) {
        dateEl.hidden = !proj.dateLabel;
        dateEl.textContent = proj.dateLabel;
      }
      if (subEl) {
        subEl.hidden = !proj.subtitle;
        subEl.textContent = proj.subtitle;
      }
      if (titleEl) titleEl.textContent = proj.title;

      if (descEl) {
        descEl.hidden = !proj.description;
        descEl.textContent = proj.description;
      }

      if (pointsEl) {
        pointsEl.innerHTML = "";
        if (proj.details.length) {
          proj.details.forEach((pt) => {
            const li = document.createElement("li");
            li.textContent = pt;
            pointsEl.appendChild(li);
          });
          pointsEl.hidden = false;
        } else {
          pointsEl.hidden = true;
        }
      }

      if (wfEl && aiWrapEl && aiTextEl && verifyWrapEl && verifyTextEl) {
        const hasAi = Boolean(proj.aiWorkflow);
        const hasVer = Boolean(proj.verification);
        aiTextEl.textContent = proj.aiWorkflow;
        aiWrapEl.hidden = !hasAi;
        verifyTextEl.textContent = proj.verification;
        verifyWrapEl.hidden = !hasVer;
        wfEl.hidden = !(hasAi || hasVer);
      }

      if (accessNoteEl) {
        accessNoteEl.hidden = !proj.repoAccessNote;
        accessNoteEl.textContent = proj.repoAccessNote;
      }
      if (pbixNoteEl) {
        pbixNoteEl.hidden = true;
        pbixNoteEl.textContent = "";
      }

      if (tagsEl) {
        tagsEl.innerHTML = "";
        if (proj.tags.length) {
          proj.tags.forEach((tag) => {
            const span = document.createElement("span");
            span.className = "tech-tag-pill";
            span.textContent = tag;
            tagsEl.appendChild(span);
          });
          tagsEl.hidden = false;
        } else {
          tagsEl.hidden = true;
        }
      }

      if (linksEl) {
        linksEl.innerHTML = "";
        if (proj.repoUrl) {
          const gh = document.createElement("a");
          gh.href = proj.repoUrl;
          gh.target = "_blank";
          gh.rel = "noopener noreferrer";
          gh.className = proj.repoPrivate ? "glass-chip is-private-repo" : "glass-chip";
          gh.textContent = proj.repoPrivate ? "GitHub (Private Repo) ↗" : "View GitHub ↗";
          if (proj.repoPrivate) {
            gh.title = "Private repository — architecture & dashboard previews are inspectable directly above";
          }
          linksEl.appendChild(gh);
        }

        if (proj.pbixUrl) {
          const pbix = document.createElement("a");
          pbix.href = proj.pbixUrl;
          pbix.target = "_blank";
          pbix.rel = "noopener noreferrer";
          pbix.className = "glass-chip btn-pbi-file";
          pbix.textContent = proj.pbixLabel || "Power BI File ↓";
          if (proj.pbixTitle) pbix.title = proj.pbixTitle;
          linksEl.appendChild(pbix);
        } else {
          const locked = document.createElement("button");
          locked.type = "button";
          const isHold = proj.pbixStatus === "audit-hold";
          locked.className = `glass-chip btn-pbi-file ${isHold ? "is-audit-hold" : "is-protected"}`;
          locked.textContent = proj.pbixMissingLabel || "PBIX Protected (Private) 🔒";
          locked.setAttribute("aria-expanded", "false");
          locked.setAttribute(
            "aria-label",
            `${locked.textContent} — click to read data protection details`
          );
          if (proj.pbixMissingReason) locked.title = proj.pbixMissingReason;
          locked.addEventListener("click", () => {
            if (!pbixNoteEl) return;
            const willOpen = pbixNoteEl.hidden;
            pbixNoteEl.textContent =
              proj.pbixMissingReason ||
              "Source PBIX file is intentionally withheld under project data-privacy governance.";
            pbixNoteEl.classList.toggle("is-audit-hold", isHold);
            pbixNoteEl.hidden = !willOpen;
            locked.setAttribute("aria-expanded", String(willOpen));
          });
          linksEl.appendChild(locked);
        }

        const showDash = document.createElement("a");
        showDash.href = `./dashboards/?project=${encodeURIComponent(proj.id)}`;
        showDash.className = "glass-red btn-show-dashboard";
        showDash.textContent = "Show Full Dashboard ↗";
        linksEl.appendChild(showDash);

        linksEl.hidden = linksEl.children.length === 0;
      }
    }

    function renderSelectorTabs() {
      tabsContainer.innerHTML = "";
      PROJECTS.forEach((proj, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `project-tab${idx === activeProjIdx ? " is-active" : ""}`;
        btn.setAttribute("role", "tab");
        btn.id = `project-tab-${proj.id}`;
        btn.setAttribute("aria-selected", String(idx === activeProjIdx));
        btn.setAttribute("aria-controls", "activeProjectCard");
        btn.tabIndex = idx === activeProjIdx ? 0 : -1;
        btn.dataset.idx = String(idx);

        const numSpan = document.createElement("span");
        numSpan.className = "project-tab-idx";
        numSpan.textContent = formatTwo(idx + 1);

        const labelSpan = document.createElement("span");
        labelSpan.textContent = proj.tabLabel;

        btn.append(numSpan, labelSpan);
        btn.addEventListener("click", () => selectProject(idx, { focusScrollTab: true }));
        btn.addEventListener("keydown", (e) => {
          let next = -1;
          if (e.key === "ArrowRight") next = (idx + 1) % PROJECTS.length;
          else if (e.key === "ArrowLeft") next = (idx - 1 + PROJECTS.length) % PROJECTS.length;
          else if (e.key === "Home") next = 0;
          else if (e.key === "End") next = PROJECTS.length - 1;
          if (next >= 0) {
            e.preventDefault();
            selectProject(next, { focusTab: true, focusScrollTab: true });
          }
        });
        tabsContainer.appendChild(btn);
      });
    }

    function syncTabStates(options = {}) {
      const tabButtons = tabsContainer.querySelectorAll(".project-tab");
      tabButtons.forEach((btn, idx) => {
        const active = idx === activeProjIdx;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-selected", String(active));
        btn.tabIndex = active ? 0 : -1;
        if (active) {
          if (infoCard) infoCard.setAttribute("aria-labelledby", btn.id);
          if (options.focusTab) btn.focus({ preventScroll: true });
          if (options.focusScrollTab) {
            btn.scrollIntoView({
              behavior: prefersReduced ? "auto" : "smooth",
              inline: "center",
              block: "nearest"
            });
          }
        }
      });
    }

    function selectProject(idx, options = {}) {
      const safeIdx = ((idx % PROJECTS.length) + PROJECTS.length) % PROJECTS.length;
      const changed = safeIdx !== activeProjIdx || !options.skipTransition;

      clearSlideshowTimer();
      activeToken += 1;
      activeProjIdx = safeIdx;
      activeSlideIdx = 0;

      const proj = getActiveProject();
      syncTabStates(options);
      renderProjectDetails(proj, changed && !options.initial);
      if (stage3D && changed && !options.initial && !prefersReduced) {
        stage3D.triggerSwitchPulse();
      }
      showSlide(0, changed && !options.initial, true);
      syncSlideshowTimer();
    }

    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        const proj = getActiveProject();
        if (proj.screenshots.length <= 1) return;
        showSlide(activeSlideIdx - 1, true);
        syncSlideshowTimer();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        const proj = getActiveProject();
        if (proj.screenshots.length <= 1) return;
        showSlide(activeSlideIdx + 1, true);
        syncSlideshowTimer();
      });
    }

    if (toggleBtn) {
      toggleBtn.addEventListener("click", () => {
        const proj = getActiveProject();
        if (proj.screenshots.length <= 1 || prefersReduced) return;
        isPausedByUser = !isPausedByUser;
        updateHudUI();
        syncSlideshowTimer();
      });
    }

    if (inspectBtn) {
      inspectBtn.addEventListener("click", () => {
        if (typeof onInspectProject === "function") {
          onInspectProject(getActiveProject(), activeSlideIdx);
        }
      });
    }

    modalOpenStateHook = (open) => {
      modalIsOpen = Boolean(open);
      syncSlideshowTimer();
    };

    /* Three.js Persistent Central 3D Display Stage */
    function mount3DDisplay() {
      if (
        stage3D ||
        !canvasWrap ||
        prefersReduced ||
        !window.THREE ||
        !(window.PortfolioVisuals && window.PortfolioVisuals.hasWebGL())
      ) {
        viewport.classList.add("is-fallback");
        return;
      }

      const THREE = window.THREE;
      const isMobile = window.matchMedia("(max-width: 768px), (pointer: coarse)").matches;
      const isCoarse = window.matchMedia("(pointer: coarse)").matches;
      let renderer;
      try {
        renderer = new THREE.WebGLRenderer({
          antialias: !isMobile,
          alpha: true,
          powerPreference: "high-performance"
        });
      } catch {
        viewport.classList.add("is-fallback");
        return;
      }

      const maxDpr = isCoarse || isMobile ? 1.0 : 1.5;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDpr));
      renderer.setClearColor(0x000000, 0);
      const canvas = renderer.domElement;
      canvas.style.cssText = "position:relative;width:100%;height:100%;display:block;opacity:1;";
      canvasWrap.appendChild(canvas);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(34, 16 / 9, 0.1, 100);
      camera.position.set(0, 0.08, 5.45);

      /* Crimson / Pink Lighting */
      scene.add(new THREE.AmbientLight(0xffffff, 0.65));
      const keyLight = new THREE.PointLight(0xff2a5f, 3.0, 26);
      keyLight.position.set(-4.2, 2.5, 4.6);
      const rimLight = new THREE.PointLight(0xff85b3, 2.2, 26);
      rimLight.position.set(4.4, -2.0, 3.8);
      scene.add(keyLight, rimLight);

      const screenRig = new THREE.Group();
      scene.add(screenRig);

      const SCREEN_W = 4.95;
      const SCREEN_H = SCREEN_W / ASPECT_16_9;

      /* Subtle curved 16:9 screen plane for genuine 3D parallax depth */
      const screenGeo = new THREE.PlaneGeometry(SCREEN_W, SCREEN_H, 24, 8);
      const posAttr = screenGeo.attributes.position;
      for (let i = 0; i < posAttr.count; i++) {
        const vx = posAttr.getX(i);
        const normX = vx / (SCREEN_W * 0.5);
        posAttr.setZ(i, (1 - normX * normX) * 0.085);
      }
      screenGeo.computeVertexNormals();

      const fallbackTex = new THREE.DataTexture(new Uint8Array([14, 5, 10, 255]), 1, 1);
      fallbackTex.needsUpdate = true;

      const screenMat = new THREE.ShaderMaterial({
        uniforms: {
          uTexA: { value: fallbackTex },
          uTexB: { value: fallbackTex },
          uMix: { value: 1.0 },
          uUvScaleA: { value: new THREE.Vector2(1, 1) },
          uUvOffsetA: { value: new THREE.Vector2(0, 0) },
          uUvScaleB: { value: new THREE.Vector2(1, 1) },
          uUvOffsetB: { value: new THREE.Vector2(0, 0) },
          uReadyA: { value: 0 },
          uReadyB: { value: 0 },
          uHover: { value: 0 }
        },
        vertexShader: `
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,
        fragmentShader: `
          uniform sampler2D uTexA;
          uniform sampler2D uTexB;
          uniform float uMix;
          uniform vec2 uUvScaleA;
          uniform vec2 uUvOffsetA;
          uniform vec2 uUvScaleB;
          uniform vec2 uUvOffsetB;
          uniform float uReadyA;
          uniform float uReadyB;
          uniform float uHover;
          varying vec2 vUv;

          float rbox(vec2 p, vec2 b, float r) {
            vec2 q = abs(p) - b + r;
            return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
          }

          vec3 sampleSlide(sampler2D tex, vec2 scale, vec2 offset, float ready, vec2 uv) {
            vec2 mapped = (uv - 0.5) / max(scale, vec2(0.001)) + 0.5;
            if (mapped.x < 0.0 || mapped.x > 1.0 || mapped.y < 0.0 || mapped.y > 1.0) {
              return vec3(0.03, 0.012, 0.022);
            }
            vec4 raw = texture2D(tex, mapped);
            vec3 solid = mix(vec3(0.05, 0.02, 0.035), raw.rgb, raw.a);
            return mix(vec3(0.05, 0.02, 0.035), solid, ready);
          }

          void main() {
            vec2 p = (vUv - 0.5) * vec2(${ASPECT_16_9.toFixed(4)}, 1.0);
            float d = rbox(p, vec2(${(ASPECT_16_9 * 0.5).toFixed(4)}, 0.5), 0.042);
            float mask = 1.0 - smoothstep(-0.0025, 0.0025, d);
            if (mask < 0.01) discard;

            vec3 colA = sampleSlide(uTexA, uUvScaleA, uUvOffsetA, uReadyA, vUv);
            vec3 colB = sampleSlide(uTexB, uUvScaleB, uUvOffsetB, uReadyB, vUv);
            vec3 col = mix(colA, colB, clamp(uMix, 0.0, 1.0));

            /* Subtle glass reflection & crimson rim sheen */
            col += vec3(1.0) * 0.035 * smoothstep(0.65, 1.0, vUv.y) * (1.0 - vUv.x * 0.55);
            float rim = smoothstep(-0.018, -0.002, d);
            vec3 rimCol = mix(vec3(0.95, 0.35, 0.55), vec3(1.0, 0.52, 0.72), uHover);
            col = mix(col, rimCol, rim * (0.42 + 0.38 * uHover));

            gl_FragColor = vec4(col, mask);
          }
        `,
        transparent: true
      });

      const screenMesh = new THREE.Mesh(screenGeo, screenMat);
      screenRig.add(screenMesh);

      /* 3D Recessed Obsidian Chassis + Neon Frame Edge */
      const chassisMesh = new THREE.Mesh(
        new THREE.BoxGeometry(SCREEN_W + 0.16, SCREEN_H + 0.14, 0.08),
        new THREE.MeshStandardMaterial({
          color: 0x10050c,
          metalness: 0.55,
          roughness: 0.38
        })
      );
      chassisMesh.position.z = -0.09;
      screenRig.add(chassisMesh);

      const frameWire = new THREE.LineSegments(
        new THREE.EdgesGeometry(new THREE.BoxGeometry(SCREEN_W + 0.18, SCREEN_H + 0.16, 0.09)),
        new THREE.LineBasicMaterial({ color: 0xff2a5f, transparent: true, opacity: 0.55 })
      );
      frameWire.position.z = -0.08;
      screenRig.add(frameWire);

      /* Subtle Ambient Orbital Halo & Perspective Grid Floor */
      const haloRing = new THREE.Mesh(
        new THREE.TorusGeometry(2.75, 0.012, 10, 96),
        new THREE.MeshBasicMaterial({ color: 0xff85b3, transparent: true, opacity: 0.24 })
      );
      haloRing.position.set(0, 0, -0.95);
      haloRing.rotation.x = 0.32;
      scene.add(haloRing);

      const floorGrid = new THREE.GridHelper(11, 16, 0xff2a5f, 0x3b0c1f);
      floorGrid.position.set(0, -1.78, -0.6);
      floorGrid.material.transparent = true;
      floorGrid.material.opacity = 0.24;
      scene.add(floorGrid);

      /* Bounded LRU Texture Cache */
      const MAX_CACHE = 24;
      const texCache = new Map();
      const texLoader = new THREE.TextureLoader();

      function computeAspectContain(imgW, imgH) {
        const imgAspect = imgW / Math.max(1, imgH);
        if (imgAspect > ASPECT_16_9) {
          return { sx: 1, sy: ASPECT_16_9 / imgAspect };
        }
        return { sx: imgAspect / ASPECT_16_9, sy: 1 };
      }

      function touchCache(url, tex) {
        if (texCache.has(url)) texCache.delete(url);
        texCache.set(url, tex);
        if (texCache.size > MAX_CACHE) {
          const oldestKey = texCache.keys().next().value;
          const oldTex = texCache.get(oldestKey);
          texCache.delete(oldestKey);
          if (
            oldTex &&
            oldTex !== screenMat.uniforms.uTexA.value &&
            oldTex !== screenMat.uniforms.uTexB.value &&
            oldTex.dispose
          ) {
            oldTex.dispose();
          }
        }
      }

      function applyTextureToScreen(tex, animateTransition, fromBlank = false) {
        const img = tex.image || { width: 16, height: 9 };
        const fit = computeAspectContain(img.width, img.height);

        if (!animateTransition || screenMat.uniforms.uReadyB.value === 0) {
          screenMat.uniforms.uTexA.value = tex;
          screenMat.uniforms.uUvScaleA.value.set(fit.sx, fit.sy);
          screenMat.uniforms.uReadyA.value = 1;
          screenMat.uniforms.uTexB.value = tex;
          screenMat.uniforms.uUvScaleB.value.set(fit.sx, fit.sy);
          screenMat.uniforms.uReadyB.value = 1;
          screenMat.uniforms.uMix.value = 1.0;
          mixTarget = 1.0;
          mixCurrent = 1.0;
        } else {
          if (fromBlank) {
            screenMat.uniforms.uReadyA.value = 0;
          } else {
            screenMat.uniforms.uTexA.value = screenMat.uniforms.uTexB.value;
            screenMat.uniforms.uUvScaleA.value.copy(screenMat.uniforms.uUvScaleB.value);
            screenMat.uniforms.uReadyA.value = screenMat.uniforms.uReadyB.value;
          }

          screenMat.uniforms.uTexB.value = tex;
          screenMat.uniforms.uUvScaleB.value.set(fit.sx, fit.sy);
          screenMat.uniforms.uReadyB.value = 1;
          screenMat.uniforms.uMix.value = 0.0;
          mixCurrent = 0.0;
          mixTarget = 1.0;
          boostFrames = 36;
        }
      }

      function resetScreenToBlank() {
        screenMat.uniforms.uTexA.value = fallbackTex;
        screenMat.uniforms.uTexB.value = fallbackTex;
        screenMat.uniforms.uReadyA.value = 0;
        screenMat.uniforms.uReadyB.value = 0;
        screenMat.uniforms.uMix.value = 1.0;
        mixCurrent = 1.0;
        mixTarget = 1.0;
      }

      function loadSlideTexture(url, opts = {}) {
        if (!url || failedUrls.has(url)) {
          if (!opts.preloadOnly && (opts.token === undefined || opts.token === activeToken)) {
            resetScreenToBlank();
            if (!contextLost) renderer.render(scene, camera);
            if (typeof opts.onError === "function") opts.onError(url);
          }
          return;
        }

        const encoded = normalizeAssetUrl(url);
        const cached = texCache.get(encoded);
        if (cached) {
          touchCache(encoded, cached);
          if (opts.token === undefined || opts.token === activeToken) {
            applyTextureToScreen(cached, opts.animate, opts.fromBlank);
          }
          return;
        }

        /* Clear stale previous project frame immediately while a new project's first slide loads or may fail */
        if (!opts.preloadOnly && opts.fromBlank && (opts.token === undefined || opts.token === activeToken)) {
          resetScreenToBlank();
          if (!contextLost) renderer.render(scene, camera);
        }

        texLoader.load(
          encoded,
          (tex) => {
            tex.minFilter = THREE.LinearFilter;
            tex.magFilter = THREE.LinearFilter;
            tex.generateMipmaps = false;
            tex.colorSpace = THREE.SRGBColorSpace;
            touchCache(encoded, tex);
            if (!opts.preloadOnly && (opts.token === undefined || opts.token === activeToken)) {
              applyTextureToScreen(tex, opts.animate, opts.fromBlank);
            }
          },
          undefined,
          () => {
            if (!opts.preloadOnly && (opts.token === undefined || opts.token === activeToken)) {
              resetScreenToBlank();
              if (!contextLost) renderer.render(scene, camera);
            }
            if (typeof opts.onError === "function") opts.onError(url);
          }
        );
      }

      /* Sizing + Scroll-linked Camera Perspective + Pointer Tilt */
      function resize3D() {
        const w = Math.max(1, viewport.clientWidth);
        const h = Math.max(1, viewport.clientHeight);
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        const pad = w < 520 ? 1.05 : 1.0;
        camera.position.z = 5.45 * pad;
      }
      resize3D();
      window.addEventListener("resize", resize3D);

      let ptrX = 0;
      let ptrY = 0;
      let hoverTarget = 0;
      let hoverVal = 0;
      let mixCurrent = 1.0;
      let mixTarget = 1.0;
      let pulseYaw = 0;
      let pulseZ = 0;
      let scrollRatio = 0;
      let boostFrames = 24;

      function updateScrollRatio() {
        const rect = section.getBoundingClientRect();
        const vh = Math.max(1, window.innerHeight);
        const centerOffset = (rect.top + rect.height * 0.5 - vh * 0.5) / vh;
        scrollRatio = Math.max(-1.2, Math.min(1.2, centerOffset));
        boostFrames = Math.max(boostFrames, 14);
      }

      if (!isCoarse) {
        viewport.addEventListener("pointermove", (e) => {
          const rect = viewport.getBoundingClientRect();
          ptrX = ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2;
          ptrY = ((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2;
          hoverTarget = 1;
          boostFrames = Math.max(boostFrames, 18);
        });
        viewport.addEventListener("pointerleave", () => {
          ptrX = 0;
          ptrY = 0;
          hoverTarget = 0;
          boostFrames = Math.max(boostFrames, 18);
        });
      }

      window.addEventListener(
        "scroll",
        () => {
          if (!isNearSection && !isSectionVisible) return;
          updateScrollRatio();
        },
        { passive: true }
      );

      let rafId = 0;
      let contextLost = false;
      let pageSuspended = document.hidden;
      let lastFrameMs = 0;
      const minFrameMs = isCoarse || isMobile ? 28 : 1000 / 60;
      const clock = new THREE.Clock();

      function wakeLoop() {
        if (rafId || !isSectionVisible || document.hidden || pageSuspended || contextLost) return;
        rafId = requestAnimationFrame(renderFrame);
      }

      function suspendLoop() {
        if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
      }

      function renderFrame(now) {
        rafId = 0;
        if (!isSectionVisible || document.hidden || pageSuspended || contextLost) return;

        if (minFrameMs > 0 && now - lastFrameMs + 0.5 < minFrameMs) {
          rafId = requestAnimationFrame(renderFrame);
          return;
        }
        lastFrameMs = now;

        const dt = Math.min(clock.getDelta(), 0.08);
        const t = clock.elapsedTime;

        if (mixCurrent < mixTarget) {
          mixCurrent = Math.min(1, mixCurrent + dt * 4.2);
          screenMat.uniforms.uMix.value = mixCurrent;
        }

        hoverVal += (hoverTarget - hoverVal) * (1 - Math.exp(-9 * dt));
        screenMat.uniforms.uHover.value = hoverVal;

        pulseYaw *= Math.exp(-7 * dt);
        pulseZ *= Math.exp(-8 * dt);

        const targetRotY = ptrX * 0.11 + Math.sin(t * 0.45) * 0.032 + pulseYaw;
        const targetRotX = -ptrY * 0.065 + scrollRatio * 0.075;
        const targetPosY = Math.sin(t * 0.7) * 0.035 - scrollRatio * 0.14;

        screenRig.rotation.y += (targetRotY - screenRig.rotation.y) * (1 - Math.exp(-7 * dt));
        screenRig.rotation.x += (targetRotX - screenRig.rotation.x) * (1 - Math.exp(-7 * dt));
        screenRig.position.y += (targetPosY - screenRig.position.y) * (1 - Math.exp(-7 * dt));
        screenRig.position.z = pulseZ;

        haloRing.rotation.z = t * 0.14;
        haloRing.rotation.y = Math.sin(t * 0.3) * 0.12 - scrollRatio * 0.18;
        camera.position.y += ((0.1 - scrollRatio * 0.38) - camera.position.y) * 0.08;
        camera.lookAt(0, -scrollRatio * 0.08, 0);

        keyLight.position.x = -4.2 + Math.sin(t * 0.4) * 1.4;
        rimLight.position.y = -2.0 + Math.cos(t * 0.35) * 1.2;

        if (boostFrames > 0) boostFrames -= 1;

        renderer.render(scene, camera);
        rafId = requestAnimationFrame(renderFrame);
      }

      canvas.addEventListener("webglcontextlost", (e) => {
        e.preventDefault();
        contextLost = true;
        canvas.style.opacity = "0";
        viewport.classList.add("is-fallback");
        suspendLoop();
        syncSlideshowTimer();
      });

      canvas.addEventListener("webglcontextrestored", () => {
        contextLost = false;
        /* Dispose stale GPU texture handles from lost context and re-bind cleanly */
        texCache.forEach((tex) => tex && tex.dispose && tex.dispose());
        texCache.clear();
        screenMat.uniforms.uReadyA.value = 0;
        screenMat.uniforms.uReadyB.value = 0;
        canvas.style.opacity = "1";
        viewport.classList.remove("is-fallback");
        const proj = getActiveProject();
        if (proj.screenshots[activeSlideIdx]) {
          loadSlideTexture(proj.screenshots[activeSlideIdx], {
            token: activeToken,
            animate: false
          });
        }
        pageSuspended = document.hidden;
        lastFrameMs = 0;
        updateScrollRatio();
        renderer.render(scene, camera);
        wakeLoop();
        syncSlideshowTimer();
      });

      document.addEventListener("visibilitychange", () => {
        pageSuspended = document.hidden;
        if (pageSuspended) {
          suspendLoop();
          syncSlideshowTimer();
        } else {
          lastFrameMs = 0;
          wakeLoop();
          syncSlideshowTimer();
        }
      });

      window.addEventListener("pagehide", () => {
        pageSuspended = true;
        suspendLoop();
        syncSlideshowTimer();
      });

      window.addEventListener("pageshow", () => {
        pageSuspended = document.hidden;
        lastFrameMs = 0;
        wakeLoop();
        syncSlideshowTimer();
      });

      viewport.classList.remove("is-fallback");
      updateScrollRatio();
      renderer.render(scene, camera);

      stage3D = {
        setSlide(url, opts) {
          loadSlideTexture(url, opts);
          boostFrames = 24;
          wakeLoop();
        },
        preload(url) {
          loadSlideTexture(url, { preloadOnly: true });
        },
        clearDisplay() {
          resetScreenToBlank();
          boostFrames = 12;
          if (!contextLost) renderer.render(scene, camera);
          wakeLoop();
        },
        triggerSwitchPulse() {
          pulseYaw = (Math.random() > 0.5 ? 1 : -1) * 0.13;
          pulseZ = 0.16;
          boostFrames = 32;
          wakeLoop();
        },
        isContextLost() {
          return contextLost;
        },
        wake() {
          updateScrollRatio();
          wakeLoop();
        }
      };

      /* Bind currently selected slide immediately once 3D stage is ready */
      const proj = getActiveProject();
      if (proj.screenshots[activeSlideIdx]) {
        stage3D.setSlide(proj.screenshots[activeSlideIdx], {
          token: activeToken,
          animate: false
        });
      }
      wakeLoop();
    }

    /* Section visibility observer governs both slideshow timer & 3D render loop */
    if ("IntersectionObserver" in window) {
      const visIO = new IntersectionObserver(
        ([entry]) => {
          isSectionVisible = entry.isIntersecting;
          isNearSection = entry.isIntersecting;
          if (isSectionVisible) {
            if (!stage3D && !prefersReduced) mount3DDisplay();
            if (stage3D) stage3D.wake();
          }
          syncSlideshowTimer();
        },
        { rootMargin: "220px 0px 220px 0px" }
      );
      visIO.observe(section);
    } else {
      isSectionVisible = true;
      isNearSection = true;
      mount3DDisplay();
    }

    /* Render tabs & first project immediately on init */
    viewport.classList.add("is-fallback");
    renderSelectorTabs();
    selectProject(0, { initial: true, skipTransition: true });

    /* Allow cross-section quick links (#sql, #excel, #powerbi, #python) to jump directly to a project tab */
    document.querySelectorAll("[data-select-project]").forEach((anchor) => {
      anchor.addEventListener("click", () => {
        const targetId = anchor.getAttribute("data-select-project");
        const targetIdx = PROJECTS.findIndex((p) => p.id === targetId);
        if (targetIdx >= 0) {
          selectProject(targetIdx, { focusScrollTab: true });
        }
      });
    });

    if (!prefersReduced && section.getBoundingClientRect().top < window.innerHeight * 1.6) {
      mount3DDisplay();
    }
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
  const modalPbix = document.getElementById("modalPbix");
  const modalPbixLocked = document.getElementById("modalPbixLocked");
  const modalLive = document.getElementById("modalLive");
  const modalAccessNote = document.getElementById("modalAccessNote");
  const modalCloseBtn = document.getElementById("modalCloseBtn");
  const modalPrevProj = document.getElementById("modalPrevProj");
  const modalNextProj = document.getElementById("modalNextProj");

  let activeProjectIndex = 0;

  function openProjectModal(projectOrId, initialSlideIdx = 0) {
    const idx =
      typeof projectOrId === "string"
        ? PROJECTS.findIndex((p) => p.id === projectOrId)
        : PROJECTS.findIndex((p) => p.id === projectOrId.id);
    if (idx < 0 || !modal) return;

    activeProjectIndex = idx;
    const p = PROJECTS[idx];
    const slides = p.screenshots || [];
    const safeSlide = slides.length
      ? Math.max(0, Math.min(initialSlideIdx, slides.length - 1))
      : 0;

    modalCat.textContent = p.category;
    modalTitle.textContent = p.title;
    if (slides.length) {
      modalImage.hidden = false;
      modalImage.src = normalizeAssetUrl(slides[safeSlide]);
      modalImage.alt = `${p.title} — Page ${safeSlide + 1}`;
    } else {
      modalImage.hidden = true;
      modalImage.removeAttribute("src");
    }

    if (modalDesc) {
      modalDesc.hidden = !p.description;
      modalDesc.textContent = p.description;
    }
    if (modalAccessNote) {
      modalAccessNote.hidden = !p.repoAccessNote;
      modalAccessNote.textContent = p.repoAccessNote || "";
    }
    if (modalTags) {
      modalTags.innerHTML = "";
      p.tags.forEach((t) => {
        const span = document.createElement("span");
        span.textContent = t;
        modalTags.appendChild(span);
      });
    }
    if (modalGithub) {
      modalGithub.hidden = !p.repoUrl;
      modalGithub.href = p.repoUrl || "#";
      modalGithub.textContent = p.repoPrivate ? "GitHub (Private Repo) ↗" : "View GitHub ↗";
    }
    if (modalPbix && modalPbixLocked) {
      if (p.pbixUrl) {
        modalPbix.hidden = false;
        modalPbixLocked.hidden = true;
        modalPbix.href = p.pbixUrl;
        modalPbix.textContent = p.pbixLabel || "Power BI File ↓";
        if (p.pbixTitle) modalPbix.title = p.pbixTitle;
      } else {
        modalPbix.hidden = true;
        modalPbixLocked.hidden = false;
        const isHold = p.pbixStatus === "audit-hold";
        modalPbixLocked.className = `glass-chip btn-pbi-file modal-action-link ${isHold ? "is-audit-hold" : "is-protected"}`;
        modalPbixLocked.textContent = p.pbixMissingLabel || "PBIX Protected (Private) 🔒";
        if (p.pbixMissingReason) modalPbixLocked.title = p.pbixMissingReason;
        modalPbixLocked.onclick = () => {
          if (!modalAccessNote) return;
          modalAccessNote.hidden = false;
          modalAccessNote.textContent =
            p.pbixMissingReason ||
            p.repoAccessNote ||
            "This PBIX file is intentionally protected from public redistribution.";
          modalAccessNote.scrollIntoView({ behavior: "smooth", block: "nearest" });
        };
      }
    }
    if (modalLive) {
      modalLive.hidden = false;
      modalLive.removeAttribute("target");
      modalLive.href = `./dashboards/?project=${encodeURIComponent(p.id)}`;
      modalLive.textContent = "Show Full Dashboard ↗";
    }

    if (slides.length > 1) {
      modalGalleryNav.hidden = false;
      modalGalleryNav.innerHTML = "";
      slides.forEach((src, i) => {
        const pill = document.createElement("button");
        pill.type = "button";
        pill.className = `gallery-pill${i === safeSlide ? " active" : ""}`;
        pill.textContent = `Page ${i + 1}`;
        pill.addEventListener("click", () => {
          modalGalleryNav.querySelectorAll(".gallery-pill").forEach((x) => x.classList.remove("active"));
          pill.classList.add("active");
          modalImage.src = normalizeAssetUrl(src);
          modalImage.alt = `${p.title} — Page ${i + 1}`;
        });
        modalGalleryNav.appendChild(pill);
      });
    } else {
      modalGalleryNav.hidden = true;
      modalGalleryNav.innerHTML = "";
    }

    modal.hidden = false;
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    if (modalOpenStateHook) modalOpenStateHook(true);
  }

  function closeModal() {
    if (!modal) return;
    modal.hidden = true;
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (modalOpenStateHook) modalOpenStateHook(false);
  }

  if (modalPrevProj) {
    modalPrevProj.addEventListener("click", () => {
      openProjectModal(PROJECTS[(activeProjectIndex - 1 + PROJECTS.length) % PROJECTS.length], 0);
    });
  }
  if (modalNextProj) {
    modalNextProj.addEventListener("click", () => {
      openProjectModal(PROJECTS[(activeProjectIndex + 1) % PROJECTS.length], 0);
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
    if (e.key === "ArrowLeft") openProjectModal(PROJECTS[(activeProjectIndex - 1 + PROJECTS.length) % PROJECTS.length], 0);
    if (e.key === "ArrowRight") openProjectModal(PROJECTS[(activeProjectIndex + 1) % PROJECTS.length], 0);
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
    ypsmCollege: {
      kpis: [["TOTAL STUDENTS", "320"], ["ATTENDANCE LOGS", "34,258"], ["DAX MEASURES", "61"]],
      bars: [["Effective Attendance", 85.8, "85.8%"], ["Exam Pass Rate", 88.6, "88.6%"], ["Admissions Conv.", 54.7, "54.7%"]],
      caption: "Verified live snapshot from YPSM College 9-page Star-Schema Power BI Suite (21 tables, 31 relationships, Deneb visuals, synthetic data)."
    },
    ypsmHospital: {
      kpis: [["TOTAL PATIENTS", "18,000"], ["PATIENT VISITS", "76,500"], ["DAX MEASURES", "53"]],
      bars: [["Payment Collection", 100, "100.0%"], ["Lab Completion", 100, "100.0%"], ["Recommendation Rate", 49.6, "49.6%"]],
      caption: "Verified live snapshot from YPSM Hospital 7-page Command Centre (18 tables, 38 relationships, 565,257 synthetic rows)."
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
   * 8B. AI-ASSISTED ANALYTICS WORKFLOW INTERACTIVE CONSOLE
   * ======================================================= */
  const AI_WORKFLOW_STAGES = [
    {
      key: "understand",
      letter: "A",
      eyebrow: "STAGE A // INITIAL DISCOVERY",
      title: "Data Understanding & Schema Exploration",
      summary:
        "Mapping unfamiliar multi-table datasets, reviewing data dictionaries and cardinality, and defining meaningful KPIs before transformation begins.",
      bullets: [
        "Inspecting unfamiliar dataset exports and table schemas across multi-sheet and multi-CSV systems.",
        "Exploring data dictionaries, candidate primary/foreign keys, and grain compatibility between facts.",
        "Identifying practical business questions and KPI definitions supported cleanly by actual columns."
      ],
      aiRole:
        "Accelerates schema summarization, highlights potential join paths across complex CSV inventories, and frames initial analytical questions for validation.",
      humanCheck:
        "I inspect actual column values, reject incompatible table links (e.g., hospital billing vs departments, or college fee schedules vs collections), and document dataset boundaries upfront.",
      codeLabel: "VERIFICATION SNIPPET // DATA DICTIONARY & KEY INVENTORY",
      code: `<span class="cm"># Audit 18 raw CSV tables (565,257 rows) before database loading</span>
<span class="kw">for</span> table_name, df <span class="kw">in</span> tables.items():
    dupes = df.duplicated().sum()
    nulls = df.isna().sum().to_dict()
    <span class="kw">assert</span> dupes == <span class="num">0</span>, f<span class="str">"{table_name}: unexpected duplicates"</span>`
    },
    {
      key: "python",
      letter: "B",
      eyebrow: "STAGE B // PYTHON & PANDAS PREP",
      title: "Python Data Preparation & Quality Checks",
      summary:
        "Developing reproducible Pandas workflows for data cleaning, future-date anomaly checks, key uniqueness audits, and transformation validation.",
      bullets: [
        "AI-assisted Python script scaffolding and debugging for CSV inventory and cleaning automation.",
        "Pandas-based data cleaning, date standardization, and duplicate or anomaly logging.",
        "Automated primary key, null, and data-type validation scripts run cleanly on raw copies.",
        "Reproducible pipelines keeping original source workbooks and raw files strictly untouched."
      ],
      aiRole:
        "Helps draft modular Python profiling loops, edge-case checks, and clean Pandas transformation templates faster.",
      humanCheck:
        "Every cleaning script writes explicit audit logs (01_file_inventory.csv, 05_primary_key_audit.csv, date_correction_log.csv) that I review line by line before moving to SQL.",
      codeLabel: "VERIFICATION SNIPPET // PANDAS AUDIT ASSERTIONS",
      code: `<span class="cm"># Verify PK uniqueness and clean anomalies without altering raw files</span>
pk_nulls = df[pk_col].isna().sum()
pk_dupes = df[pk_col].duplicated().sum()
<span class="kw">assert</span> pk_nulls == <span class="num">0</span> <span class="kw">and</span> pk_dupes == <span class="num">0</span>, f<span class="str">"{table}: PK integrity failed"</span>
df.to_csv(clean_dir / f<span class="str">"{table}.csv"</span>, index=<span class="kw">False</span>, encoding=<span class="str">"utf-8-sig"</span>)`
    },
    {
      key: "sql",
      letter: "C",
      eyebrow: "STAGE C // SQL & RELATIONAL MODELING",
      title: "SQL & Database Analysis",
      summary:
        "Building normalized MySQL schemas, enforcing foreign-key integrity, and writing validated multi-table joins, aggregations, and analytical queries.",
      bullets: [
        "SQL query drafting and debugging across MySQL schemas (23 FK constraints in YPSM Hospital).",
        "Multi-table joins, CTEs, subqueries, and grouped aggregations tailored to reporting grain.",
        "Inspecting parent-child cardinality to prevent fan-out joins or silent row inflation.",
        "Cross-checking MySQL query totals directly against audited CSV and Excel baselines."
      ],
      aiRole:
        "Assists in structuring DDL foreign-key scripts and drafting complex join or window-function query variants during exploration.",
      humanCheck:
        "I verify 23/23 foreign keys pass without orphan rows, reconcile post-import row counts across all 18 MySQL tables (565,257 rows), and validate query totals against raw data.",
      codeLabel: "VERIFICATION SNIPPET // MYSQL REFERENTIAL CHECK",
      code: `<span class="kw">SELECT</span> <span class="str">'Payments -> Billing'</span> <span class="kw">AS</span> fk_check,
       <span class="fn">COUNT</span>(*) <span class="kw">AS</span> orphan_rows
<span class="kw">FROM</span> payments p
<span class="kw">LEFT JOIN</span> billing b <span class="kw">ON</span> p.bill_id = b.bill_id
<span class="kw">WHERE</span> b.bill_id <span class="kw">IS NULL</span>;  <span class="cm">-- Must evaluate to 0 orphans</span>`
    },
    {
      key: "powerbi",
      letter: "D",
      eyebrow: "STAGE D // POWER BI & TMDL MODELING",
      title: "Power BI, Star Schemas & DAX Engineering",
      summary:
        "Architecting clean star schemas in PBIP/TMDL, writing unambiguous DAX measures with role-playing dates, and designing executive multi-page interfaces.",
      bullets: [
        "Assistance authoring and debugging DAX measures, filter modifiers, and USERELATIONSHIP logic.",
        "Replacing bidirectional 1:1 ambiguity with disciplined single-direction 1:* star schemas.",
        "Designing legible report architecture, clear KPI hierarchy, and uncluttered slicer flows.",
        "Disclosing model rules directly in visual subtitles so stakeholders interpret KPIs accurately."
      ],
      aiRole:
        "Speeds up PBIR/TMDL inspection, DAX syntax exploration, and structured Vega-Lite (Deneb) chart layout drafting.",
      humanCheck:
        "All DAX measures (53 in Hospital, 61 in College) are executed against the live Power BI VertiPaq engine (0 errors) and checked across department, date, and period slicers.",
      codeLabel: "VERIFICATION SNIPPET // UNAMBIGUOUS USERELATIONSHIP DAX",
      code: `<span class="cm">// Explicit role-playing path prevents bi-directional ambiguity</span>
Faculty Scheduled Periods =
<span class="fn">CALCULATE</span>(
    [Scheduled Timetable Periods],
    <span class="fn">USERELATIONSHIP</span>(Timetable9[faculty_id], Faculty17[faculty_id]),
    <span class="fn">CROSSFILTER</span>(Faculty17[department_id], Departments16[department_id], <span class="kw">None</span>)
)`
    },
    {
      key: "insights",
      letter: "E",
      eyebrow: "STAGE E // INSIGHT SYNTHESIS",
      title: "Business Insights & Clear Storytelling",
      summary:
        "Translating verified SQL and Power BI patterns into plain business language, clear documentation, and honest metric interpretation.",
      bullets: [
        "Identifying meaningful operational, financial, and engagement patterns without overstating findings.",
        "Explaining metrics clearly for decision-makers (such as Department Proxy Revenue or Conversion Share).",
        "Preparing structured documentation, limitation disclosures, and project READMEs.",
        "Double-checking every written conclusion to verify direct support from queried dataset totals."
      ],
      aiRole:
        "Helps organize analytical summaries, tighten technical writing, and check clarity across multi-page project documentation.",
      humanCheck:
        "Zero invented savings, client outcomes, or synthetic occupancy assumptions: every KPI published in dashboards or portfolios traces back to verified live numbers.",
      codeLabel: "GOVERNANCE RULE // HONEST CAPACITY & FINANCIAL BOUNDARIES",
      code: `<span class="cm">/* YPSM Hospital: Billing has no department_id; Bed_Management is 25 static rows */</span>
<span class="cm">/* -> Report Department Proxy Revenue (OPD + IPD Est.), never attributed bills */</span>
<span class="cm">/* -> Present 25 static master beds cleanly without fabricated live occupancy   */</span>`
    },
    {
      key: "qa",
      letter: "F",
      eyebrow: "STAGE F // FINAL VERIFICATION GATE",
      title: "Quality Assurance — Trust Nothing Unchecked",
      summary:
        "Treating every AI-assisted script, query, or measure as a draft until independently audited against source files and live engine outputs.",
      bullets: [
        "Validating AI-assisted Python scripts, SQL joins, and DAX formulas before trusting results.",
        "Checking row counts, null percentages, duplicate keys, and numeric data types at every boundary.",
        "Reconciling SQL and Excel outputs against raw source extracts to confirm zero silent drift.",
        "Inspecting Power BI relationships, visual labels, responsive layouts, and filter behavior live."
      ],
      aiRole:
        "Supports checklist generation and automated test harnesses so verification runs systematically across files, visuals, and viewports.",
      humanCheck:
        "Never assume AI output is correct: every schema fix, measure value, and exported dashboard screenshot is inspected directly before shipping.",
      codeLabel: "FINAL GATE // AUTOMATED LIVE MODEL & RECONCILIATION CHECK",
      code: `<span class="cm">// Live Power BI VertiPaq Verification Results:</span>
<span class="cm">// YPSM Hospital: 18 tables | 38 rels (3 inactive) | 53/53 DAX PASS (0 errors)</span>
<span class="cm">// YPSM College:  21 tables | 31 rels (10 inactive)| 61/61 DAX PASS (0 errors)</span>
<span class="cm">// Bill-to-Payment Variance: 90,000 invoices checked = 0 variance</span>`
    }
  ];

  function initAiWorkflowSection() {
    const shell = document.getElementById("aiWorkflowShell");
    const tabList = document.getElementById("aiWorkflowTabs");
    if (!shell || !tabList) return;

    const tabs = Array.from(tabList.querySelectorAll(".wf-stage-btn"));
    const counterEl = document.getElementById("wfStepCounter");
    const eyebrowEl = document.getElementById("wfStageEyebrow");
    const titleEl = document.getElementById("wfStageTitle");
    const summaryEl = document.getElementById("wfStageSummary");
    const bulletsEl = document.getElementById("wfStageBullets");
    const aiEl = document.getElementById("wfAiRole");
    const humanEl = document.getElementById("wfHumanCheck");
    const codeLabelEl = document.getElementById("wfCodeLabel");
    const codeEl = document.getElementById("wfCodeOutput");
    const panelEl = document.getElementById("wfDetailPanel");
    const prevBtn = document.getElementById("wfPrevBtn");
    const nextBtn = document.getElementById("wfNextBtn");

    let activeIdx = 0;

    function selectWorkflowStage(idx, moveFocus) {
      const safeIdx = ((idx % AI_WORKFLOW_STAGES.length) + AI_WORKFLOW_STAGES.length) % AI_WORKFLOW_STAGES.length;
      activeIdx = safeIdx;
      const stage = AI_WORKFLOW_STAGES[safeIdx];

      tabs.forEach((btn, i) => {
        const isCurrent = i === safeIdx;
        btn.classList.toggle("is-active", isCurrent);
        btn.setAttribute("aria-selected", String(isCurrent));
        btn.tabIndex = isCurrent ? 0 : -1;
      });

      if (moveFocus && tabs[safeIdx]) {
        tabs[safeIdx].focus({ preventScroll: true });
      }

      if (panelEl && !prefersReduced) {
        panelEl.classList.add("is-swapping");
        requestAnimationFrame(() => {
          setTimeout(() => panelEl.classList.remove("is-swapping"), 180);
        });
      }

      if (counterEl) counterEl.textContent = `${stage.letter} · ${String(safeIdx + 1).padStart(2, "0")} / ${String(AI_WORKFLOW_STAGES.length).padStart(2, "0")}`;
      if (eyebrowEl) eyebrowEl.textContent = stage.eyebrow;
      if (titleEl) titleEl.textContent = stage.title;
      if (summaryEl) summaryEl.textContent = stage.summary;
      if (aiEl) aiEl.textContent = stage.aiRole;
      if (humanEl) humanEl.textContent = stage.humanCheck;
      if (codeLabelEl) codeLabelEl.textContent = stage.codeLabel;
      if (codeEl) codeEl.querySelector("code").innerHTML = stage.code;

      if (bulletsEl) {
        bulletsEl.innerHTML = "";
        stage.bullets.forEach((pt) => {
          const li = document.createElement("li");
          li.textContent = pt;
          bulletsEl.appendChild(li);
        });
      }
    }

    tabs.forEach((btn, idx) => {
      btn.addEventListener("click", () => selectWorkflowStage(idx, false));
    });

    tabList.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown" || e.key === "ArrowRight") {
        e.preventDefault();
        selectWorkflowStage(activeIdx + 1, true);
      } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
        e.preventDefault();
        selectWorkflowStage(activeIdx - 1, true);
      }
    });

    if (prevBtn) prevBtn.addEventListener("click", () => selectWorkflowStage(activeIdx - 1, false));
    if (nextBtn) nextBtn.addEventListener("click", () => selectWorkflowStage(activeIdx + 1, false));

    selectWorkflowStage(0, false);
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

    /* Scroll-linked 3D Camera Path flying cleanly in updated page section order */
    const sceneStops = [
      { id: "#projects", cam: { x: 0, y: -3.5, z: 14.5, lookX: 0, lookY: -3.5, lookZ: -4 } },
      { id: "#skills", cam: { x: 1.6, y: -5.2, z: 12.8, lookX: 0, lookY: -5.2, lookZ: -5 } },
      { id: "#ai-workflow", cam: { x: -1.8, y: -7.2, z: 11.4, lookX: 0, lookY: -7.2, lookZ: -6 } },
      { id: "#sql", cam: { x: -3.2, y: -8.8, z: 6.5, lookX: -5.2, lookY: -5.5, lookZ: -10 } },
      { id: "#excel", cam: { x: 2.8, y: -11.4, z: 4.5, lookX: 5.2, lookY: -10.5, lookZ: -12 } },
      { id: "#powerbi", cam: { x: -2.8, y: -15.4, z: 5.2, lookX: -5.0, lookY: -15.8, lookZ: -10 } },
      { id: "#python", cam: { x: 2.6, y: -21.4, z: 4.8, lookX: 5.0, lookY: -21.8, lookZ: -11 } },
      { id: "#experience", cam: { x: -1.2, y: -10.5, z: 13.5, lookX: 0, lookY: -10.5, lookZ: -6 } },
      { id: "#about", cam: { x: -1.4, y: -2.8, z: 13.5, lookX: 0, lookY: -2.4, lookZ: -2 } },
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
  initAiWorkflowSection();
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
      initProjectsShowcase(openProjectModal);
      observeVenomButton(document.getElementById("contactVenomBtn"), "600px");
      if (window.ScrollTrigger) {
        setTimeout(() => window.ScrollTrigger.refresh(), 100);
      }
    }
  });
})();
