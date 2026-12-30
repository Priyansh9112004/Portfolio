(() => {
  "use strict";

  const PROJECTS = Array.isArray(window.PORTFOLIO_PROJECTS) ? window.PORTFOLIO_PROJECTS : [];
  if (!PROJECTS.length) return;

  function resolveUrl(rawUrl) {
    if (!rawUrl || typeof rawUrl !== "string") return "";
    const trimmed = rawUrl.trim();
    if (!trimmed) return "";
    if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) {
      return trimmed.replace(/(%[0-9A-Fa-f]{2})|[^%]+|%/g, (seg, valid) => (valid ? valid : encodeURI(seg)));
    }
    if (trimmed.startsWith("./")) return `../${trimmed.slice(2)}`;
    return trimmed;
  }

  const params = new URLSearchParams(window.location.search);
  const requestedId = params.get("project") || "";
  let activeIdx = Math.max(0, PROJECTS.findIndex((p) => p.id === requestedId));

  const titleEl = document.getElementById("vProjectTitle");
  const subEl = document.getElementById("vProjectSub");
  const catChipEl = document.getElementById("vCategoryChip");
  const dateChipEl = document.getElementById("vDateChip");
  const statusBadgeEl = document.getElementById("vEmbedStatusBadge");
  const tabsEl = document.getElementById("vProjectTabs");

  const ghBtn = document.getElementById("vGithubBtn");
  const pbixBtn = document.getElementById("vPbixBtn");
  const pbixLockedBtn = document.getElementById("vPbixLockedBtn");
  const fsBtn = document.getElementById("vFullscreenBtn");
  const stageMiniFs = document.getElementById("vStageMiniFs");
  const stageWrap = document.getElementById("viewerStageWrap");
  const stageCounterEl = document.getElementById("vStageCounter");
  const stageModeEl = document.getElementById("vStageModeText");

  const iframeShell = document.getElementById("vEmbedIframeShell");
  const iframeLoader = document.getElementById("vIframeLoader");
  const iframeEl = document.getElementById("vPowerBiIframe");
  let loaderTimer = null;

  const fbPanel = document.getElementById("vFallbackPanel");
  const fbKicker = document.getElementById("vFallbackKicker");
  const fbHeadline = document.getElementById("vFallbackHeadline");
  const fbBody = document.getElementById("vFallbackBody");
  const fbFacts = document.getElementById("vFallbackFacts");
  const fbActions = document.getElementById("vFallbackActions");

  const refSection = document.getElementById("vReferenceSection");
  const refPills = document.getElementById("vRefPills");
  const refImage = document.getElementById("vRefImage");
  const backBtn = document.getElementById("viewerBackBtn");

  function getEmbedStatus(p) {
    if (p.embedUrl && typeof p.embedUrl === "string" && p.embedUrl.includes("app.powerbi.com/view")) {
      return { kind: "live", label: "Interactive Embed Live" };
    }
    if (p.repoPrivate) {
      return { kind: "private", label: "Private Repository • PBIX Protected" };
    }
    if (p.pbixStatus === "audit-hold") {
      return { kind: "audit", label: "Audit Hold • Approval Pending" };
    }
    if (p.liveUrl && p.liveUrl.includes("app.powerbi.com/links/")) {
      return { kind: "org", label: "Org Share Link • Publish-to-Web Needed" };
    }
    return { kind: "unpublished", label: "Awaiting Power BI Service Publish" };
  }

  function renderTabs() {
    tabsEl.innerHTML = "";
    PROJECTS.forEach((p, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `viewer-tab${idx === activeIdx ? " is-active" : ""}`;
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(idx === activeIdx));

      const st = getEmbedStatus(p);
      const dot = document.createElement("span");
      dot.className = `tab-status-dot is-${st.kind === "live" ? "live" : st.kind === "org" ? "org" : "private"}`;

      const lbl = document.createElement("span");
      lbl.textContent = `${String(idx + 1).padStart(2, "0")} ${p.tabLabel || p.title}`;

      btn.append(dot, lbl);
      btn.addEventListener("click", () => selectProject(idx));
      tabsEl.appendChild(btn);
    });
  }

  function renderReferenceGallery(p) {
    const shots = Array.isArray(p.screenshots) ? p.screenshots : [];
    if (!shots.length) {
      refSection.hidden = true;
      return;
    }
    refSection.hidden = false;
    refPills.innerHTML = "";

    const setSlide = (sIdx) => {
      refImage.src = resolveUrl(shots[sIdx]);
      refImage.alt = `${p.title} — Page ${sIdx + 1} (Static Reference)`;
      refPills.querySelectorAll(".ref-pill").forEach((pill, i) => pill.classList.toggle("active", i === sIdx));
    };

    shots.forEach((_, i) => {
      const pill = document.createElement("button");
      pill.type = "button";
      pill.className = `ref-pill${i === 0 ? " active" : ""}`;
      pill.textContent = `Page ${i + 1}`;
      pill.addEventListener("click", () => setSlide(i));
      refPills.appendChild(pill);
    });

    setSlide(0);
  }

  function selectProject(idx) {
    activeIdx = Math.max(0, Math.min(idx, PROJECTS.length - 1));
    const p = PROJECTS[activeIdx];
    const st = getEmbedStatus(p);

    const nextUrl = new URL(window.location.href);
    nextUrl.searchParams.set("project", p.id);
    window.history.replaceState({}, "", nextUrl.toString());

    document.title = `${p.tabLabel || p.title} — Power BI Viewer | Priyansh Agarwal`;
    titleEl.textContent = p.title;
    subEl.textContent = p.subtitle || p.description || "";
    catChipEl.textContent = p.category || "Analytics Project";
    dateChipEl.hidden = !p.dateLabel;
    dateChipEl.textContent = p.dateLabel || "";
    statusBadgeEl.textContent = st.label;
    stageCounterEl.textContent = `${String(activeIdx + 1).padStart(2, "0")} / ${String(PROJECTS.length).padStart(2, "0")}`;
    backBtn.href = `../index.htm#projects`;

    // Toolbar buttons
    if (p.repoUrl) {
      ghBtn.hidden = false;
      ghBtn.href = p.repoUrl;
      ghBtn.textContent = p.repoPrivate ? "GitHub (Private Repo) ↗" : "GitHub ↗";
    } else {
      ghBtn.hidden = true;
    }

    if (p.pbixUrl) {
      pbixBtn.hidden = false;
      pbixLockedBtn.hidden = true;
      pbixBtn.href = p.pbixUrl;
      pbixBtn.textContent = p.pbixLabel || "Power BI File ↓";
      pbixBtn.title = p.pbixTitle || "Download Power BI (.pbix) file";
    } else {
      pbixBtn.hidden = true;
      pbixLockedBtn.hidden = false;
      const isHold = p.pbixStatus === "audit-hold";
      pbixLockedBtn.className = `v-btn ${isHold ? "v-btn-audit" : "v-btn-protected"}`;
      pbixLockedBtn.textContent = p.pbixMissingLabel || "PBIX Protected (Private) 🔒";
      pbixLockedBtn.title = p.pbixMissingReason || "Power BI file is intentionally protected from public download.";
      pbixLockedBtn.onclick = () => {
        if (!fbPanel) return;
        fbPanel.scrollIntoView({ behavior: "smooth", block: "center" });
        fbPanel.classList.remove("is-highlighted");
        void fbPanel.offsetWidth;
        fbPanel.classList.add("is-highlighted");
        const pbixFact = fbFacts && fbFacts.querySelector("[data-fact='pbix']");
        if (pbixFact) {
          pbixFact.classList.add("is-highlighted");
        }
      };
    }

    renderTabs();

    if (st.kind === "live") {
      stageModeEl.textContent = "LIVE INTERACTIVE POWER BI EMBED";
      iframeShell.hidden = false;
      fbPanel.hidden = true;
      refSection.hidden = true;

      if (loaderTimer) clearTimeout(loaderTimer);
      if (iframeLoader) iframeLoader.hidden = false;
      iframeEl.onload = () => {
        if (loaderTimer) clearTimeout(loaderTimer);
        if (iframeLoader) iframeLoader.hidden = true;
      };
      loaderTimer = setTimeout(() => {
        if (iframeLoader) iframeLoader.hidden = true;
      }, 9000);

      iframeEl.title = `${p.title} — Interactive Power BI Report`;
      iframeEl.src = p.embedUrl;
      return;
    }

    if (loaderTimer) clearTimeout(loaderTimer);
    if (iframeLoader) iframeLoader.hidden = true;
    iframeEl.onload = null;
    stageModeEl.textContent = st.label.toUpperCase();
    iframeEl.src = "about:blank";
    iframeShell.hidden = true;
    fbPanel.hidden = false;
    fbPanel.classList.remove("is-highlighted");
    fbActions.innerHTML = "";
    fbFacts.innerHTML = "";

    if (st.kind === "org") {
      fbKicker.textContent = "EMBED STATUS // TENANT SHARE LINK BLOCKS ANONYMOUS IFRAME";
      fbHeadline.textContent = "Organization Link Active — Publish to Web Needed for Public Embed";
      fbBody.textContent =
        "This report is already published to Microsoft Power BI Service, but its existing link uses tenant sharing (/links/?ctid=...), which sends X-Frame-Options: deny and requires an organization Microsoft 365 login inside browsers. To embed live interactively for public visitors, the report owner must generate a public Publish-to-Web embed URL (app.powerbi.com/view?r=...) in Power BI Service.";

      addFact("EXISTING POWER BI URL", "Tenant Share (/links/) — Blocked in public iframes (CSP frame-ancestors)");
      addFact("LOCAL PBIX ACCESS", p.pbixUrl ? "Direct verified .pbix download ready via Power BI File ↓" : "Not available");
      addFact("NEXT OWNER STEP", "Power BI Service → File → Embed report → Publish to web (public)");

      const openOrg = document.createElement("a");
      openOrg.href = p.liveUrl;
      openOrg.target = "_blank";
      openOrg.rel = "noopener noreferrer";
      openOrg.className = "v-btn v-btn-primary";
      openOrg.textContent = "Open in Power BI Service (Org Sign-In) ↗";
      fbActions.appendChild(openOrg);
    } else if (st.kind === "private") {
      fbKicker.textContent = "HEALTHCARE GOVERNANCE // INTENTIONALLY PRIVATE";
      fbHeadline.textContent = "Public PBIX Download & Live Embed Protected by Privacy Safeguards";
      fbBody.textContent =
        "YPSM Hospital Analytics is stored in a PRIVATE GitHub repository and models 18 synthetic hospital tables (565,257 rows, including 18,000 synthetic patient records with names, dates of birth, and masked contacts). Public Publish-to-Web embedding and public .pbix redistribution are intentionally disabled to maintain strict healthcare governance — inspect all 7 high-resolution verified report pages below.";

      addFact("REPOSITORY VISIBILITY", "PRIVATE (Priyansh9112004/YPSM-Hospital-Analytics)");
      addFact("PBIX DISTRIBUTION", "Intentionally Protected (Private) — Excluded from public downloads", "pbix");
      addFact("RECOMMENDED ACCESS", "Authenticated Power BI Workspace / Entra App-Owns-Data + 7 Static Pages Below");
    } else if (st.kind === "audit") {
      fbKicker.textContent = "DATA-SAFETY AUDIT HOLD // OWNER APPROVAL REQUIRED";
      fbHeadline.textContent =
        p.id === "ypsm-college"
          ? "YPSM College PBIX & Public Embed Held Pending Full Field Approval"
          : "HR Analytics PBIX & Public Embed Held Pending Compensation Field Approval";
      fbBody.textContent =
        p.repoAccessNote ||
        p.pbixMissingReason ||
        "This report is paused from public Publish-to-Web embedding and direct PBIX distribution until final data-safety approval is confirmed.";

      addFact("PUBLIC EMBED STATUS", "Withheld (Publish-to-Web not enabled without explicit clearance)");
      addFact("PBIX DISTRIBUTION", p.pbixMissingReason || "Audit Hold — Pending Owner Review", "pbix");
      addFact("NEXT OWNER ACTION", "Approve remaining synthetic fields or release a further anonymized PBIX copy");
    } else {
      fbKicker.textContent = "UNPUBLISHED TO WEB // PUBLISHED TO WORKSPACE, AWAITING PUBLIC EMBED CODE";
      fbHeadline.textContent = "Published to Private Workspace — Publish to Web Needed";
      fbBody.textContent =
        "YPSM College (sanitized 9-page, 21-table, 61-DAX model with Students15[religion] and DOB removed) has been published to the owner's Power BI Service workspace. Generating a public Publish-to-Web iframe URL (app.powerbi.com/view?r=...) requires signing into Power BI Service in the browser and owner confirmation.";

      addFact("MODEL FORMAT", "Sanitized 9-page .pbix + PBIP/TMDL on synthetic demo data (religion & DOB removed)");
      addFact("PBIX DOWNLOAD", p.pbixUrl ? "Direct sanitized .pbix download ready via Power BI File ↓" : "Unavailable");
      addFact("NEXT OWNER STEP", "Sign into app.powerbi.com → File → Embed report → Publish to web (public)");
    }

    if (p.pbixUrl) {
      const dlBtn = document.createElement("a");
      dlBtn.href = p.pbixUrl;
      dlBtn.target = "_blank";
      dlBtn.rel = "noopener noreferrer";
      dlBtn.className = "v-btn v-btn-secondary";
      dlBtn.textContent = p.pbixLabel || "Power BI File ↓";
      fbActions.appendChild(dlBtn);
    }

    const jumpShots = document.createElement("a");
    jumpShots.href = "#vReferenceSection";
    jumpShots.className = "v-btn v-btn-ghost";
    jumpShots.textContent = `View ${p.screenshots ? p.screenshots.length : 0} Verified Static Pages ↓`;
    fbActions.appendChild(jumpShots);

    renderReferenceGallery(p);
  }

  function addFact(label, val, factKey = "") {
    const box = document.createElement("div");
    box.className = "fallback-fact";
    if (factKey) box.dataset.fact = factKey;
    const s = document.createElement("strong");
    s.textContent = label;
    const p = document.createElement("span");
    p.textContent = val;
    box.append(s, p);
    fbFacts.appendChild(box);
  }

  function toggleFullscreen() {
    if (!document.fullscreenElement) {
      stageWrap.requestFullscreen && stageWrap.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen && document.exitFullscreen().catch(() => {});
    }
  }

  function syncFsButtons() {
    const isFs = Boolean(document.fullscreenElement);
    fsBtn.setAttribute("aria-pressed", String(isFs));
    fsBtn.textContent = isFs ? "✕ Exit Full Screen" : "⛶ Full Screen";
    stageMiniFs.textContent = isFs ? "✕ Exit Full Screen" : "⛶ Full Screen";
  }

  fsBtn.addEventListener("click", toggleFullscreen);
  stageMiniFs.addEventListener("click", toggleFullscreen);
  document.addEventListener("fullscreenchange", syncFsButtons);

  selectProject(activeIdx);
})();
