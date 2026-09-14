/**
 * tracker.js — renders the "Pilgrim's Passport" on tracker.html
 * Passport is journey-aware: it only ever shows checkpoints from the
 * ACTIVE journey (JourneyState.getActiveJourneyId()). If no journey is
 * active, it shows a CTA to explore Journeys instead of a generic
 * 10-destination list.
 */

function renderPassport() {
  const emptyState = document.getElementById("passport-empty-state");
  const passportBody = document.getElementById("passport-body");
  const grid = document.getElementById("passport-grid");
  const progressFill = document.getElementById("passport-progress-fill");
  const progressLabel = document.getElementById("passport-progress-label");
  const journeyNameEl = document.getElementById("passport-journey-name");
  const journeyCompleteBanner = document.getElementById("passport-complete-banner");
  if (!grid) return;

  const activeId = window.JourneyState ? JourneyState.getActiveJourneyId() : null;
  const journey = activeId && window.Relations ? Relations.getJourneyById(activeId) : null;

  if (!journey) {
    if (emptyState) emptyState.classList.remove("hidden");
    if (passportBody) passportBody.classList.add("hidden");
    const reviewSection = document.getElementById("review-section");
    if (reviewSection) reviewSection.classList.add("hidden");
    return;
  }

  if (emptyState) emptyState.classList.add("hidden");
  if (passportBody) passportBody.classList.remove("hidden");

  const destinations = Relations.getDestinationsForJourney(activeId);
  const progress = JourneyState.getProgressForJourney(activeId);

  if (journeyNameEl) journeyNameEl.textContent = tr(journey.name);

  grid.innerHTML = destinations
    .map((dest, i) => {
      const record = JourneyState.getCheckpointRecord(activeId, dest.id);
      const done = !!record;
      const timestamp = done
        ? new Date(record.completedAt).toLocaleDateString("en-GB", { day: "numeric", month: "short" })
        : null;
      const demoTag = done && record.verificationMethod === "simulation"
        ? `<p class="text-[9px] tracking-widest2 uppercase text-clay">Demo</p>`
        : "";
      return `
      <div class="flex flex-col items-center text-center gap-3">
        <div class="stamp ${done ? "stamped" : ""}">
          ${done ? '<i data-lucide="check" class="w-7 h-7"></i>' : `<span class="font-display text-lg">${String(i + 1).padStart(2, "0")}</span>`}
        </div>
        <div>
          <p class="font-display text-sm">${tr(dest.name)}</p>
          <p class="text-[11px] uppercase tracking-widest2 ${done ? "text-emerald" : "text-muted"}">${done ? "Visited " + timestamp : "Not yet visited"}</p>
          ${demoTag}
        </div>
      </div>`;
    })
    .join("");

  if (progressFill) progressFill.style.width = progress.pct + "%";
  if (progressLabel) progressLabel.textContent = `${progress.completed} of ${progress.total} checkpoints stamped`;

  if (window.lucide) lucide.createIcons();

  // Reveal review form + "Journey Complete" banner once every checkpoint is done
  const reviewSection = document.getElementById("review-section");
  if (reviewSection) reviewSection.classList.toggle("hidden", !progress.isComplete);
  if (journeyCompleteBanner) journeyCompleteBanner.classList.toggle("hidden", !progress.isComplete);
}

function initJourneyModeToggle() {
  const btn = document.getElementById("journey-mode-btn");
  const status = document.getElementById("journey-mode-status");
  if (!btn) return;

  const setLabel = (state, customMessage) => {
    const map = {
      requesting: "Requesting location permission…",
      active: "Journey Mode is on — arrivals will stamp automatically",
      denied: "Location permission denied — you can stamp manually below",
      unsupported: "Your browser doesn't support location — stamp manually below",
      "poor-accuracy": customMessage || "Location accuracy is currently too low to verify this checkpoint.",
      "no-active-journey": customMessage || "Choose a Journey to start before turning on Journey Mode.",
      off: "Journey Mode is off"
    };
    if (status) status.textContent = customMessage || map[state] || "";
  };

  const modeKey = (window.APP_CONFIG && APP_CONFIG.storageKeys.journeyMode) || "ejg_journey_mode";
  let on = localStorage.getItem(modeKey) === "on";
  btn.textContent = on ? "Turn Off Journey Mode" : "Turn On Journey Mode";

  btn.addEventListener("click", () => {
    const hasActiveJourney = window.JourneyState && JourneyState.getActiveJourneyId();
    if (!on && !hasActiveJourney) {
      setLabel("no-active-journey");
      document.getElementById("passport-empty-state")?.scrollIntoView({ behavior: "smooth" });
      return;
    }
    on = !on;
    btn.textContent = on ? "Turn Off Journey Mode" : "Turn On Journey Mode";
    if (on) {
      startJourneyMode(setLabel);
    } else {
      stopJourneyMode();
      setLabel("off");
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  renderPassport();
  if (window.Achievements) Achievements.render("badge-grid");
  initJourneyModeToggle();
  document.addEventListener("ejg:checkpoint", () => {
    renderPassport();
    if (window.Achievements) Achievements.render("badge-grid");
  });
  document.addEventListener("ejg:journey-changed", () => {
    renderPassport();
    if (window.Achievements) Achievements.render("badge-grid");
  });
  document.addEventListener("ejg:favorites-changed", () => {
    if (window.Achievements) Achievements.render("badge-grid");
  });
  document.addEventListener("ejg:lang-changed", () => {
    renderPassport();
    if (window.Achievements) Achievements.render("badge-grid");
  });
});
