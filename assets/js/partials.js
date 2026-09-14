/**
 * partials.js — shared cross-page widget markup.
 *
 * Why this exists: 6 static HTML pages previously duplicated the header
 * and footer markup verbatim. Rather than duplicating 5 MORE blocks of
 * markup (AI assistant panel, search modal, favorites drawer, emergency
 * modal) into every file — which is exactly the kind of copy-paste drift
 * that makes static sites hard to maintain — every page now just needs
 * one empty mount point: `<div id="app-widgets"></div>`. This script
 * injects the shared markup once, on every page, before any feature
 * script (search.js, ai-widget.js, favorites.js…) wires it up.
 */
(function () {
  const mount = document.getElementById("app-widgets");
  if (!mount) return;

  const cfg = window.APP_CONFIG || {};
  const waNumber = cfg.booking?.emergencyWhatsappNumber || cfg.booking?.whatsappNumber || "";
  const em = cfg.emergency || {};

  mount.innerHTML = `
  <!-- ================= AI EcoReligi Assistant ================= -->
  <button id="ai-launcher" class="ai-launcher" aria-label="Open EcoReligi AI Assistant">
    <i data-lucide="sparkles" class="w-6 h-6 ai-icon-default"></i>
    <i data-lucide="x" class="w-6 h-6 ai-icon-close"></i>
  </button>

  <div id="ai-panel" class="ai-panel" role="dialog" aria-label="EcoReligi AI Assistant">
    <div class="ai-panel-header">
      <div class="flex items-center gap-3">
        <div class="ai-avatar"><i data-lucide="sparkles" class="w-4 h-4"></i></div>
        <div>
          <p class="font-display text-sm" data-i18n="ai_title">EcoReligi Assistant</p>
          <p class="text-[11px] text-cream/60" data-i18n="ai_subtitle">Ask anything about Gresik</p>
        </div>
      </div>
      <div class="flex items-center gap-1">
        <button data-ai-clear class="ai-icon-btn" aria-label="Clear conversation" data-i18n-title="ai_clear" title="Clear conversation"><i data-lucide="trash-2" class="w-4 h-4"></i></button>
        <button data-ai-close class="ai-icon-btn" aria-label="Close assistant"><i data-lucide="x" class="w-4 h-4"></i></button>
      </div>
    </div>
    <div id="ai-log" class="ai-log"></div>
    <div class="ai-suggestions">
      <button type="button" data-ai-suggestion="Ceritakan tentang Sunan Giri">Sunan Giri?</button>
      <button type="button" data-ai-suggestion="Kuliner khas Gresik apa saja?">Kuliner khas?</button>
      <button type="button" data-ai-suggestion="Bagaimana cara booking trip?">Cara booking?</button>
    </div>
    <form id="ai-form" class="ai-form">
      <input id="ai-input" type="text" autocomplete="off" data-i18n-placeholder="ai_placeholder" placeholder="Ask something about Gresik…" />
      <button type="submit" aria-label="Send"><i data-lucide="send" class="w-4 h-4"></i></button>
    </form>
    <p class="ai-disclaimer" data-i18n="ai_disclaimer">Only answers questions about Gresik tourism.</p>
  </div>

  <!-- ================= Beautiful Search ================= -->
  <div id="search-modal" class="search-modal">
    <div class="search-modal-panel">
      <div class="search-input-row">
        <i data-lucide="search" class="w-5 h-5 text-muted"></i>
        <input id="search-input" type="text" data-i18n-placeholder="search_placeholder" placeholder="Search destinations, food, products…" autocomplete="off" />
        <button data-search-close aria-label="Close search"><i data-lucide="x" class="w-5 h-5"></i></button>
      </div>
      <div id="search-results" class="search-results"></div>
    </div>
    <button class="search-modal-backdrop" data-search-close aria-label="Close search"></button>
  </div>

  <!-- ================= Favorites Drawer ================= -->
  <div id="favorites-drawer" class="fav-drawer">
    <div class="fav-drawer-panel">
      <div class="fav-drawer-header">
        <p class="font-display text-lg" data-i18n="fav_title">My Favorites</p>
        <button data-fav-drawer-close aria-label="Close favorites"><i data-lucide="x" class="w-5 h-5"></i></button>
      </div>
      <div id="fav-drawer-list" class="fav-drawer-list"></div>
    </div>
    <button class="search-modal-backdrop" data-fav-drawer-close aria-label="Close favorites"></button>
  </div>

  <!-- ================= Emergency Info Modal ================= -->
  <div id="emergency-modal" class="emergency-modal">
    <div class="emergency-modal-panel">
      <div class="fav-drawer-header">
        <p class="font-display text-lg flex items-center gap-2"><i data-lucide="siren" class="w-5 h-5 text-clay"></i><span data-i18n="emergency_title">Emergency Info</span></p>
        <button data-emergency-close aria-label="Close"><i data-lucide="x" class="w-5 h-5"></i></button>
      </div>
      <div class="emergency-list">
        <a href="tel:${em.ambulance || ""}" class="emergency-item"><i data-lucide="ambulance" class="w-5 h-5 text-clay"></i><span><span data-i18n="emergency_ambulance">Ambulance</span><strong>${em.ambulance || "—"}</strong></span></a>
        <a href="tel:${em.police || ""}" class="emergency-item"><i data-lucide="shield" class="w-5 h-5 text-emerald"></i><span><span data-i18n="emergency_police">Police</span><strong>${em.police || "—"}</strong></span></a>
        <a href="tel:${em.firefighter || ""}" class="emergency-item"><i data-lucide="flame" class="w-5 h-5 text-gold-dark"></i><span><span data-i18n="emergency_fire">Fire Department</span><strong>${em.firefighter || "—"}</strong></span></a>
        <a href="https://wa.me/${waNumber}" target="_blank" rel="noopener" class="emergency-item"><i data-lucide="message-circle" class="w-5 h-5 text-emerald"></i><span><span data-i18n="emergency_hotline">Tourist Hotline</span><strong>${em.touristHotline || ""}</strong></span></a>
        ${em.nearestHospital ? `<a href="${cfg.maps?.googleMapsSearchBase || ""}${encodeURIComponent(em.nearestHospital.mapsQuery)}" target="_blank" rel="noopener" class="emergency-item"><i data-lucide="hospital" class="w-5 h-5 text-clay"></i><span>${em.nearestHospital.name}<strong class="font-normal text-xs">Open route →</strong></span></a>` : ""}
      </div>
    </div>
    <button class="search-modal-backdrop" data-emergency-close aria-label="Close emergency info"></button>
  </div>
  `;

  if (window.lucide) lucide.createIcons();

  // ---- Favorites drawer wiring (lightweight, lives here since it just
  // toggles visibility; the render logic lives in favorites.js) ----
  function renderFavDrawer() {
    const listEl = document.getElementById("fav-drawer-list");
    if (!listEl || !window.Favorites) return;
    const data = Favorites.list();
    const rows = [];
    Object.entries(data).forEach(([type, items]) => {
      Object.entries(items).forEach(([id, meta]) => {
        const hrefMap = { destination: `destination.html?id=${id}`, culinary: `culinary.html#${id}`, product: `products.html#${id}` };
        rows.push(`<a href="${hrefMap[type] || '#'}" class="fav-drawer-item">
          <img src="${meta.cover || ''}" alt="" />
          <span>${meta.name || id}</span>
        </a>`);
      });
    });
    listEl.innerHTML = rows.length ? rows.join("") : `<p class="text-sm text-muted px-1" data-i18n="fav_empty">No favorites yet.</p>`;
    if (window.lucide) lucide.createIcons();
  }

  // ---- Shared panel helpers: scroll lock, ESC-to-close, focus trap ----
  // A small counter (not a single boolean) so that closing one panel never
  // unlocks scroll while a different panel is still open.
  let lockCount = 0;
  const openPanels = new Set();
  let lastFocusedEl = null;

  function lockScroll() {
    lockCount += 1;
    document.body.classList.add("modal-open");
  }

  function unlockScroll() {
    lockCount = Math.max(0, lockCount - 1);
    if (lockCount === 0) document.body.classList.remove("modal-open");
  }

  function getFocusable(container) {
    if (!container) return [];
    return Array.from(
      container.querySelectorAll(
        'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
      )
    ).filter((el) => el.offsetParent !== null);
  }

  function trapFocus(e, panelInner) {
    const focusable = getFocusable(panelInner);
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }

  function openPanel(panelEl, innerSelector) {
    if (!panelEl || openPanels.has(panelEl)) return;
    lastFocusedEl = document.activeElement;
    panelEl.classList.add("show");
    lockScroll();
    openPanels.add(panelEl);
    const inner = panelEl.querySelector(innerSelector);
    const focusable = getFocusable(inner);
    setTimeout(() => (focusable[0] || inner)?.focus(), 60);
  }

  function closePanel(panelEl) {
    if (!panelEl || !openPanels.has(panelEl)) return;
    panelEl.classList.remove("show");
    unlockScroll();
    openPanels.delete(panelEl);
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
    }
    lastFocusedEl = null;
  }

  const favDrawerEl = document.getElementById("favorites-drawer");
  const emergencyModalEl = document.getElementById("emergency-modal");

  document.querySelectorAll("[data-fav-drawer-open]").forEach((btn) =>
    btn.addEventListener("click", () => {
      renderFavDrawer();
      openPanel(favDrawerEl, ".fav-drawer-panel");
    })
  );
  document.querySelectorAll("[data-fav-drawer-close]").forEach((btn) =>
    btn.addEventListener("click", () => closePanel(favDrawerEl))
  );
  document.addEventListener("ejg:favorites-changed", renderFavDrawer);

  document.querySelectorAll("[data-emergency-open]").forEach((btn) =>
    btn.addEventListener("click", () => openPanel(emergencyModalEl, ".emergency-modal-panel"))
  );
  document.querySelectorAll("[data-emergency-close]").forEach((btn) =>
    btn.addEventListener("click", () => closePanel(emergencyModalEl))
  );

  // ESC closes whichever of these panels is currently open; Tab is trapped
  // inside the currently open panel so focus can't leak to the page behind it.
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (favDrawerEl?.classList.contains("show")) closePanel(favDrawerEl);
      else if (emergencyModalEl?.classList.contains("show")) closePanel(emergencyModalEl);
      return;
    }
    if (e.key === "Tab") {
      if (favDrawerEl?.classList.contains("show")) {
        trapFocus(e, favDrawerEl.querySelector(".fav-drawer-panel"));
      } else if (emergencyModalEl?.classList.contains("show")) {
        trapFocus(e, emergencyModalEl.querySelector(".emergency-modal-panel"));
      }
    }
  });

  if (window.I18N) I18N.apply(mount);
})();
