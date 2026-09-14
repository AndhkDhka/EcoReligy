/**
 * map.js — renders the interactive Leaflet map on the home page.
 * Reads destination records from data.js so the map always matches
 * the destination cards and detail pages.
 */

function initEcoMap(containerId) {
  const el = document.getElementById(containerId);
  if (!el) return;

  // Guard: if Leaflet hasn't loaded yet (CDN hiccup) or the container was
  // already initialized (e.g. a re-render calling this twice), bail out
  // instead of throwing "Map container is already initialized."
  if (!window.L) {
    console.warn("[map.js] Leaflet (window.L) is not available — the map cannot initialize.");
    return;
  }
  if (el._leaflet_id) {
    return el._ecoMapInstance || null;
  }

  const mapCfg = window.APP_CONFIG?.maps || {};
  const center = mapCfg.centroid || [-7.1502, 112.6525]; // Gresik town centroid
  const map = L.map(containerId, { scrollWheelZoom: false }).setView(center, mapCfg.defaultZoom || 13);
  el._ecoMapInstance = map;

  L.tileLayer(mapCfg.tileUrl || "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: mapCfg.tileAttribution || "&copy; OpenStreetMap contributors",
    maxZoom: 18
  }).addTo(map);

  const goldIcon = L.divIcon({
    className: "",
    html: '<div class="eco-marker"></div>',
    iconSize: [18, 18]
  });

  const markerCoords = [];
  const markerRecords = []; // { marker, dest } — used to re-render popups on language change

  const destinations = window.DESTINATIONS || [];

  function buildPopupHtml(dest) {
    // Routed through relations.js (curated nearby-* lists), not a
    // hardcoded local lookup — see relations.js's ownership-vs-curation
    // note for why this is the "nearby" helper and not getXForDestination.
    const nearbyFood = (window.Relations ? Relations.getNearbyCulinaryForDestination(dest.id) : [])
        .map(c => tr(c.name))
        .filter(Boolean)
        .join(", ");

    const nearbyProd = (window.Relations ? Relations.getNearbyProductsForDestination(dest.id) : [])
        .map(p => tr(p.name))
        .filter(Boolean)
        .join(", ");

    // ---- Journey-awareness ----
    // Visited/Upcoming status is relative to the ACTIVE journey only
    // (a destination not in the active journey has no visited state to
    // show — it's simply not part of the current passport).
    const activeId = window.JourneyState ? JourneyState.getActiveJourneyId() : null;
    const relatedJourneys = window.Relations ? Relations.getJourneysForDestination(dest.id) : [];
    let statusBadge = "";
    if (activeId && relatedJourneys.some(j => j.id === activeId)) {
      const visited = JourneyState.isCheckpointCompleted(activeId, dest.id);
      statusBadge = visited
        ? `<span class="inline-flex items-center gap-1 text-[10px] uppercase tracking-widest2 text-emerald mb-1"><i data-lucide="check-circle" class="w-3 h-3"></i>Visited</span>`
        : `<span class="inline-flex items-center gap-1 text-[10px] uppercase tracking-widest2 text-gold-dark mb-1"><i data-lucide="clock" class="w-3 h-3"></i>Upcoming</span>`;
    }

    // A destination shared by >1 journey can't jump straight into one —
    // send the visitor to choose. Only single-journey destinations get a
    // direct "Start Journey" shortcut from the marker.
    let journeyCta = "";
    if (relatedJourneys.length === 1) {
      journeyCta = `<a href="journeys.html?start=${relatedJourneys[0].id}" class="text-[11px] px-3 py-1.5 rounded-full btn-gold">Start Journey</a>`;
    } else if (relatedJourneys.length > 1) {
      journeyCta = `<a href="journeys.html?highlight=${dest.id}" class="text-[11px] px-3 py-1.5 rounded-full btn-gold">View Journeys</a>`;
    }

    return `
      <div class="w-64 font-body">
        <img src="${dest.cover}" alt="${tr(dest.name)}" class="w-full h-28 object-cover rounded-lg mb-2" />
        ${statusBadge}
        <p class="font-display text-sm text-primary mb-1">${tr(dest.name)}</p>
        <p class="text-xs text-secondary mb-2">${tr(dest.excerpt)}</p>
        <p class="text-[11px] text-emerald mb-1"><strong>Visit time:</strong> ${tr(dest.duration)}</p>
        ${nearbyFood ? `<p class="text-[11px] text-secondary mb-1"><strong>Nearby culinary:</strong> ${nearbyFood}</p>` : ""}
        ${nearbyProd ? `<p class="text-[11px] text-secondary mb-2"><strong>Nearby products:</strong> ${nearbyProd}</p>` : ""}
        <div class="flex gap-2 mt-2 flex-wrap">
          ${journeyCta}
          <a href="destination.html?id=${dest.id}" class="text-[11px] px-3 py-1.5 rounded-full border border-emerald text-emerald">View Destination</a>
          <a href="${(window.APP_CONFIG?.maps?.googleMapsSearchBase)||"https://www.google.com/maps/search/?api=1&query="}${dest.coords[0]},${dest.coords[1]}" target="_blank" rel="noopener" class="text-[11px] px-3 py-1.5 rounded-full border border-emerald text-emerald">Open Route</a>
        </div>
      </div>`;
  }

  destinations.forEach((dest) => {
    // Never let an undefined/malformed coordinate reach Leaflet — skip and
    // warn instead of creating a marker at [undefined, undefined].
    const lat = Array.isArray(dest.coords) ? dest.coords[0] : undefined;
    const lng = Array.isArray(dest.coords) ? dest.coords[1] : undefined;
    if (typeof lat !== "number" || typeof lng !== "number" || Number.isNaN(lat) || Number.isNaN(lng)) {
      console.warn(`[map.js] Skipping "${tr(dest.name || dest.id)}" — missing or invalid coordinates.`);
      return;
    }

    markerCoords.push([lat, lng]);
    const marker = L.marker([lat, lng], {
    icon: goldIcon
    }).addTo(map);
    marker.bindPopup(buildPopupHtml(dest), { maxWidth: 260 });
    // Popup markup includes lucide icons (status badge) — re-create them
    // each time a popup opens since Leaflet injects the HTML lazily.
    marker.on("popupopen", () => { if (window.lucide) lucide.createIcons(); });
    markerRecords.push({ marker, dest });
  });

  // Re-render every popup's content in the new language without needing
  // to tear down and rebuild the whole Leaflet map.
  window.refreshEcoMap = () => {
    markerRecords.forEach(({ marker, dest }) => {
      marker.setPopupContent(buildPopupHtml(dest));
    });
  };
  // Keep popups in sync with journey progress without a full page reload.
  document.addEventListener("ejg:journey-changed", window.refreshEcoMap);
  document.addEventListener("ejg:checkpoint", window.refreshEcoMap);

  // Auto-fit all markers instead of relying on the hardcoded default
  // center/zoom, so the map always frames every destination.
  if (markerCoords.length) {
    map.fitBounds(L.latLngBounds(markerCoords), { padding: [32, 32], maxZoom: 15 });
  }

  // Belt-and-braces against blank/mis-sized tiles: re-measure the container
  // once everything has settled (webfonts, AOS reveal animations, and any
  // late layout shift can all change #ecoMap's size after first paint),
  // and again on resize/orientation change.
  const resettle = () => map.invalidateSize();
  window.addEventListener("load", resettle, { once: true });
  setTimeout(resettle, 400);
  window.addEventListener("resize", resettle);

  return map;
}
