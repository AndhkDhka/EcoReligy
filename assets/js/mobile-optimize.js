/* ==================================================================
   MOBILE UX OPTIMIZATION — behaviour layer
   ------------------------------------------------------------------
   Companion to assets/css/mobile-optimize.css. Everything in this
   file is guarded by `isMobile()` (max-width: 767px) so desktop and
   tablet behaviour is completely untouched. Two small enhancements:

   1. Culinary "Read More" — the CSS clamps the long history
      paragraph to 3 lines on mobile; this adds the toggle button
      so the full text stays reachable instead of being lost.
   2. Map fullscreen — adds a small floating button to #ecoMap so the
      interactive map can be expanded to fill the viewport on small
      screens, then collapsed again.

   Both run whenever content is (re)rendered, since several pages
   rebuild their lists client-side on language change.
   ================================================================== */
(function () {
  function isMobile() {
    return window.matchMedia("(max-width: 767px)").matches;
  }

  /* ---------- 1. Culinary Read More ---------- */
  function enhanceCulinaryReadMore() {
    if (!isMobile()) return;
    var list = document.getElementById("culinary-list");
    if (!list) return;

    list.querySelectorAll("article").forEach(function (article) {
      var paragraphs = article.querySelectorAll("p.text-secondary.leading-relaxed.mb-6");
      var historyP = paragraphs[0];
      if (!historyP || historyP.dataset.roEnhanced) return;

      historyP.dataset.roEnhanced = "true";
      historyP.setAttribute("data-clampable", "true");

      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "culinary-read-more";
      btn.innerHTML = 'Read More <span aria-hidden="true">&darr;</span>';
      btn.addEventListener("click", function () {
        var expanded = historyP.classList.toggle("is-expanded");
        btn.innerHTML = expanded
          ? 'Read Less <span aria-hidden="true">&uarr;</span>'
          : 'Read More <span aria-hidden="true">&darr;</span>';
      });
      historyP.insertAdjacentElement("afterend", btn);
    });
  }

  /* ---------- 2. Map fullscreen toggle ---------- */
  function enhanceMapFullscreen() {
    if (!isMobile()) return;
    var mapEl = document.getElementById("ecoMap");
    if (!mapEl || mapEl.dataset.fsEnhanced) return;
    mapEl.dataset.fsEnhanced = "true";

    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "map-fullscreen-btn";
    btn.setAttribute("aria-label", "Toggle fullscreen map");
    btn.innerHTML = "&#x26F6;"; // simple expand glyph, no external icon dependency
    mapEl.appendChild(btn);

    btn.addEventListener("click", function () {
      mapEl.classList.toggle("is-fullscreen");
      document.body.style.overflow = mapEl.classList.contains("is-fullscreen") ? "hidden" : "";
      // Leaflet needs a nudge to recalculate size after a container resize.
      var mapInstance = mapEl._ecoMapInstance;
      if (mapInstance && mapInstance.invalidateSize) {
        setTimeout(function () { mapInstance.invalidateSize(); }, 250);
      }
    });
  }

  function runAll() {
    enhanceCulinaryReadMore();
    enhanceMapFullscreen();
  }

  document.addEventListener("ejg:content-rendered", runAll);
  document.addEventListener("DOMContentLoaded", runAll);
  window.addEventListener("load", runAll);
})();
