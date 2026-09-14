/**
 * geolocation.js
 * Implements the "Pilgrim's Passport" GPS experience:
 * - Asks permission once activated
 * - Watches position while journey mode is on
 * - Auto-stamps a checkpoint when the visitor enters a destination's
 *   radius AND that destination belongs to the active Journey
 * - Rejects low-accuracy readings instead of stamping on a guess
 * - Persists progress through journey-state.js (the one canonical
 *   journey state — see that file's header comment)
 */

const MAX_ACCEPTABLE_ACCURACY =
  (window.APP_CONFIG && APP_CONFIG.geo?.maxAcceptableAccuracyMeters) || 100;
const DEFAULT_RADIUS_METERS =
  (window.APP_CONFIG && APP_CONFIG.geo?.defaultRadiusMeters) || 130;

let watchId = null;

/**
 * Legacy compatibility shim: some older/simpler UI (e.g. destination.html's
 * progress dots) still calls getProgress() expecting a flat
 * { destinationId: isoTimestamp } map. We derive that shape, read-only,
 * from the canonical JourneyState for the CURRENTLY ACTIVE journey — so
 * every caller of getProgress() automatically stays journey-aware without
 * needing to be rewritten. New code should prefer JourneyState directly.
 */
function getProgress() {
  if (!window.JourneyState) return {};
  const activeId = JourneyState.getActiveJourneyId();
  if (!activeId) return {};
  const state = JourneyState.getState();
  const entry = state.journeys[activeId];
  if (!entry) return {};
  const flat = {};
  Object.entries(entry.completedCheckpoints || {}).forEach(([destId, rec]) => {
    flat[destId] = rec.completedAt;
  });
  return flat;
}

function isCompleted(destId) {
  const activeId = window.JourneyState ? JourneyState.getActiveJourneyId() : null;
  if (!activeId) return false;
  return JourneyState.isCheckpointCompleted(activeId, destId);
}

function distanceMeters(lat1, lon1, lat2, lon2) {
  const R = 6371000;
  const toRad = (d) => (d * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function showCheckpointToast(dest, verificationMethod) {
  const toast = document.getElementById("checkpoint-toast");
  if (!toast) return;
  const demoTag =
    verificationMethod === "simulation"
      ? `<p class="text-[10px] tracking-widest2 uppercase text-clay mb-1">Demo / Testing Only — simulated arrival</p>`
      : "";
  toast.innerHTML = `
    <div class="flex items-start gap-4 p-5">
      <div class="stamp stamped stamp-pop shrink-0" style="width:56px;height:56px;">
        <i data-lucide="check" class="w-6 h-6"></i>
      </div>
      <div class="flex-1">
        <p class="text-[11px] tracking-widest2 uppercase text-gold-dark mb-1">Checkpoint Stamped</p>
        ${demoTag}
        <p class="font-display text-lg text-cream mb-1">Welcome to ${tr(dest.name)}</p>
        <p class="text-sm text-cream/70 mb-2">${tr(dest.excerpt)}</p>
        <a href="destination.html?id=${dest.id}" class="text-xs underline text-gold">See history & nearby stalls</a>
      </div>
      <button onclick="document.getElementById('checkpoint-toast').classList.remove('show')" class="text-cream/60 hover:text-cream">
        <i data-lucide="x" class="w-4 h-4"></i>
      </button>
    </div>`;
  toast.classList.add("show");
  if (window.lucide) lucide.createIcons();
  setTimeout(() => toast.classList.remove("show"), 8000);
}

function showAccuracyNotice(onStatusChange) {
  onStatusChange &&
    onStatusChange(
      "poor-accuracy",
      "Location accuracy is currently too low to verify this checkpoint."
    );
}

function attemptStamp(dest, verificationMethod) {
  const activeId = window.JourneyState ? JourneyState.getActiveJourneyId() : null;
  if (!activeId) return false; // No active Journey — nothing to stamp against.
  const isNew = JourneyState.completeCheckpoint(activeId, dest.id, verificationMethod);
  if (isNew) {
    showCheckpointToast(dest, verificationMethod);
    document.dispatchEvent(
      new CustomEvent("ejg:checkpoint", { detail: { dest, journeyId: activeId, verificationMethod } })
    );
  }
  return isNew;
}

function handlePosition(pos, onStatusChange) {
  const { latitude, longitude, accuracy } = pos.coords;

  // Accuracy gate: never stamp on a low-confidence reading.
  if (typeof accuracy === "number" && accuracy > MAX_ACCEPTABLE_ACCURACY) {
    showAccuracyNotice(onStatusChange);
    return;
  }

  const activeId = window.JourneyState ? JourneyState.getActiveJourneyId() : null;
  if (!activeId || !window.Relations) return;

  // Only checkpoints that belong to the active Journey can be stamped —
  // this is the GPS "journey-awareness" requirement: visiting a real
  // destination that isn't part of the journey the visitor started
  // should never silently stamp it.
  const journeyDestinations = Relations.getDestinationsForJourney(activeId);

  journeyDestinations.forEach((dest) => {
    const radius = dest.radiusMeters || DEFAULT_RADIUS_METERS;
    const d = distanceMeters(latitude, longitude, dest.coords[0], dest.coords[1]);
    if (d <= radius && !isCompleted(dest.id)) {
      attemptStamp(dest, "gps");
    }
  });
}

const JOURNEY_MODE_KEY = (window.APP_CONFIG && APP_CONFIG.storageKeys.journeyMode) || "ejg_journey_mode";

function startJourneyMode(onStatusChange) {
  if (!navigator.geolocation) {
    onStatusChange && onStatusChange("unsupported");
    return;
  }
  if (!(window.JourneyState && JourneyState.getActiveJourneyId())) {
    onStatusChange &&
      onStatusChange("no-active-journey", "Choose a Journey to start before turning on Journey Mode.");
    return;
  }
  onStatusChange && onStatusChange("requesting");
  watchId = navigator.geolocation.watchPosition(
    (pos) => {
      onStatusChange && onStatusChange("active");
      handlePosition(pos, onStatusChange);
    },
    () => onStatusChange && onStatusChange("denied"),
    { enableHighAccuracy: true, maximumAge: 15000, timeout: 20000 }
  );
  localStorage.setItem(JOURNEY_MODE_KEY, "on");
}

function stopJourneyMode() {
  if (watchId !== null) navigator.geolocation.clearWatch(watchId);
  watchId = null;
  localStorage.setItem(JOURNEY_MODE_KEY, "off");
}

/**
 * Dev/demo helper: lets a visitor without GPS access simulate arrival.
 * Clearly tagged `verificationMethod: "simulation"` end-to-end (Passport,
 * toast, and stored record) so a simulated stamp is never visually
 * indistinguishable from a real GPS check-in. DEMO / TESTING ONLY.
 */
function simulateArrival(destId) {
  const activeId = window.JourneyState ? JourneyState.getActiveJourneyId() : null;
  if (!activeId || !window.Relations) return;
  const dest = Relations.getDestinationById(destId);
  if (!dest) return;
  attemptStamp(dest, "simulation");
}
