/**
 * search.js — Beautiful Search
 * A lightweight command-palette style search across DESTINATIONS,
 * CULINARY, and PRODUCTS (already loaded via data.js). Opens with the
 * nav search icon or the "/" keyboard shortcut, closes on Escape.
 */
const EcoSearch = (() => {
  let modal, input, resultsEl, isOpen = false;

  function buildIndex() {
    const dest = (window.DESTINATIONS || []).map((d) => ({
      type: "destination", typeLabel: "📍 Destination", icon: "landmark",
      id: d.id, name: tr(d.name), sub: tr(d.category), href: `destination.html?id=${d.id}`,
    }));
    const food = (window.CULINARY || []).map((c) => ({
      type: "culinary", typeLabel: "🍽 Culinary", icon: "utensils",
      id: c.id, name: tr(c.name), sub: tr(c.tagline), href: `culinary.html#${c.id}`,
    }));
    const prod = (window.PRODUCTS || []).map((p) => ({
      type: "product", typeLabel: "🎁 Product", icon: "shopping-bag",
      id: p.id, name: tr(p.name), sub: tr(p.tagline), href: `products.html#${p.id}`,
    }));
    return [...dest, ...food, ...prod];
  }

  function render(query) {
    const index = buildIndex();
    const q = query.trim().toLowerCase();
    const items = q
      ? index.filter((i) => i.name.toLowerCase().includes(q) || i.sub.toLowerCase().includes(q))
      : index;

    if (!items.length) {
      resultsEl.innerHTML = `<p class="search-empty">${window.I18N ? I18N.t("search_empty") : "No results."}</p>`;
      return;
    }

    const groups = items.reduce((acc, item) => {
      (acc[item.typeLabel] = acc[item.typeLabel] || []).push(item);
      return acc;
    }, {});

    resultsEl.innerHTML = Object.entries(groups)
      .map(
        ([label, list]) => `
        <div class="search-group">
          <p class="search-group-label">${label}</p>
          ${list
            .map(
              (i) => `
            <a href="${i.href}" class="search-result-item">
              <i data-lucide="${i.icon}" class="w-4 h-4 text-gold"></i>
              <span>
                <span class="block font-medium">${i.name}</span>
                <span class="block text-xs text-muted">${i.sub}</span>
              </span>
            </a>`
            )
            .join("")}
        </div>`
      )
      .join("");
    if (window.lucide) lucide.createIcons();
  }

  function open() {
    if (!modal) return;
    isOpen = true;
    modal.classList.add("show");
    document.body.classList.add("modal-open");
    render("");
    setTimeout(() => input?.focus(), 60);
  }

  function close() {
    if (!modal) return;
    isOpen = false;
    modal.classList.remove("show");
    document.body.classList.remove("modal-open");
    if (input) input.value = "";
  }

  function init() {
    modal = document.getElementById("search-modal");
    input = document.getElementById("search-input");
    resultsEl = document.getElementById("search-results");
    if (!modal) return;

    document.querySelectorAll("[data-search-open]").forEach((btn) => btn.addEventListener("click", open));
    modal.querySelectorAll("[data-search-close]").forEach((btn) => btn.addEventListener("click", close));

    input?.addEventListener("input", (e) => render(e.target.value));

    document.addEventListener("keydown", (e) => {
      if (e.key === "/" && !isOpen && !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) {
        e.preventDefault();
        open();
      } else if (e.key === "Escape" && isOpen) {
        close();
      }
    });

    document.addEventListener("ejg:lang-changed", () => {
      if (isOpen) render(input?.value || "");
    });
  }

  document.addEventListener("DOMContentLoaded", init);
  return { open, close };
})();

if (typeof window !== "undefined") window.EcoSearch = EcoSearch;
