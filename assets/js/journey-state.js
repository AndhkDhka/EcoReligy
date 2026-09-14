/**
 * journey-state.js
 * ─────────────────────────────────────────────────────────────
 * ONE canonical source of truth for journey progress: `ejg_journey_state`.
 * Passport, GPS/geolocation, the Map, and Achievements all read and
 * write through this module — never through localStorage directly,
 * and never through a second progress key.
 *
 * Shape (window.APP_CONFIG.storageKeys.journeyState → "ejg_journey_state"):
 * {
 *   activeJourneyId: "religious" | null,
 *   journeys: {
 *     [journeyId]: {
 *       startedAt: ISOString,
 *       completedAt: ISOString | null,
 *       completedCheckpoints: {
 *         [destinationId]: {
 *           completedAt: ISOString,
 *           verificationMethod: "gps" | "simulation"
 *         }
 *       }
 *     }
 *   }
 * }
 *
 * Migration: the pre-Journeys build stored a single flat passport at
 * `ejg_journey_progress` (all 10 destinations, no journey concept).
 * On first read, if `ejg_journey_state` doesn't exist yet but legacy
 * progress does, it's imported into the "complete" journey (the
 * closest equivalent — the old passport covered every destination)
 * so a returning visitor's stamps aren't lost. The legacy key is left
 * untouched on disk (read-only compatibility layer) but is never
 * treated as authoritative again after migration.
 * ─────────────────────────────────────────────────────────────
 */

const JourneyState = (() => {
  const STATE_KEY =
    (window.APP_CONFIG && APP_CONFIG.storageKeys.journeyState) || "ejg_journey_state";
  const LEGACY_PROGRESS_KEY =
    (window.APP_CONFIG && APP_CONFIG.storageKeys.journeyProgress) || "ejg_journey_progress";

  let migrated = false;

  function readRaw() {
    try {
      const raw = JSON.parse(localStorage.getItem(STATE_KEY));
      if (raw && typeof raw === "object" && raw.journeys) return raw;
    } catch {
      /* fall through to default */
    }
    return { activeJourneyId: null, journeys: {} };
  }

  function writeRaw(state) {
    localStorage.setItem(STATE_KEY, JSON.stringify(state));
  }

  function migrateLegacyIfNeeded(state) {
    if (migrated) return state;
    migrated = true;
    const alreadyHasState = localStorage.getItem(STATE_KEY) !== null;
    if (alreadyHasState) return state;

    let legacy = null;
    try {
      legacy = JSON.parse(localStorage.getItem(LEGACY_PROGRESS_KEY));
    } catch {
      legacy = null;
    }
    if (!legacy || typeof legacy !== "object" || !Object.keys(legacy).length) return state;

    const completedCheckpoints = {};
    Object.entries(legacy).forEach(([destId, isoTimestamp]) => {
      completedCheckpoints[destId] = {
        completedAt: typeof isoTimestamp === "string" ? isoTimestamp : new Date().toISOString(),
        // Legacy stamps predate the GPS-vs-demo distinction; label them
        // "gps" since Journey Mode (real GPS) was the only stamping path
        // that existed at the time.
        verificationMethod: "gps"
      };
    });
    const timestamps = Object.values(completedCheckpoints).map((c) => c.completedAt);
    state.journeys.complete = {
      startedAt: timestamps.sort()[0] || new Date().toISOString(),
      completedAt: null,
      completedCheckpoints
    };
    state.activeJourneyId = "complete";
    writeRaw(state);
    console.info("[journey-state.js] Migrated legacy ejg_journey_progress → ejg_journey_state (complete journey).");
    return state;
  }

  function getState() {
    return migrateLegacyIfNeeded(readRaw());
  }

  function ensureJourneyEntry(state, journeyId) {
    if (!state.journeys[journeyId]) {
      state.journeys[journeyId] = {
        startedAt: new Date().toISOString(),
        completedAt: null,
        completedCheckpoints: {}
      };
    }
    return state.journeys[journeyId];
  }

  function getActiveJourneyId() {
    return getState().activeJourneyId;
  }

  function getActiveJourney() {
    const id = getActiveJourneyId();
    if (!id) return null;
    return window.Relations ? Relations.getJourneyById(id) : null;
  }

  /** Starts (or resumes) a journey and makes it the active one. */
  function startJourney(journeyId) {
    if (window.Relations && !Relations.getJourneyById(journeyId)) return null;
    const state = getState();
    ensureJourneyEntry(state, journeyId);
    state.activeJourneyId = journeyId;
    writeRaw(state);
    document.dispatchEvent(new CustomEvent("ejg:journey-changed", { detail: { journeyId } }));
    return state.journeys[journeyId];
  }

  /** Switches active journey without resetting other journeys' progress. */
  function setActiveJourney(journeyId) {
    return startJourney(journeyId);
  }

  function clearActiveJourney() {
    const state = getState();
    state.activeJourneyId = null;
    writeRaw(state);
    document.dispatchEvent(new CustomEvent("ejg:journey-changed", { detail: { journeyId: null } }));
  }

  function isCheckpointCompleted(journeyId, destId) {
    const state = getState();
    return !!state.journeys[journeyId]?.completedCheckpoints?.[destId];
  }

  /**
   * Marks a checkpoint complete for a journey. Guards:
   * - the destination must actually belong to that journey
   * - already-completed checkpoints are a no-op (no duplicate stamps)
   * Returns true only when a *new* stamp was recorded.
   */
  function completeCheckpoint(journeyId, destId, verificationMethod) {
    const journey = window.Relations ? Relations.getJourneyById(journeyId) : null;
    if (!journey) return false;
    if (!(journey.destinationIds || []).includes(destId)) {
      console.warn(
        `[journey-state.js] Refused to stamp "${destId}" — it is not part of journey "${journeyId}".`
      );
      return false;
    }

    const state = getState();
    const entry = ensureJourneyEntry(state, journeyId);
    if (entry.completedCheckpoints[destId]) return false; // already stamped — no duplicate

    entry.completedCheckpoints[destId] = {
      completedAt: new Date().toISOString(),
      verificationMethod: verificationMethod === "simulation" ? "simulation" : "gps"
    };

    const total = (journey.destinationIds || []).length;
    const doneCount = Object.keys(entry.completedCheckpoints).length;
    if (total > 0 && doneCount >= total && !entry.completedAt) {
      entry.completedAt = new Date().toISOString();
    }

    writeRaw(state);
    return true;
  }

  function getProgressForJourney(journeyId) {
    const journey = window.Relations ? Relations.getJourneyById(journeyId) : null;
    const total = journey ? (journey.destinationIds || []).length : 0;
    const state = getState();
    const entry = state.journeys[journeyId];
    const completed = entry ? Object.keys(entry.completedCheckpoints || {}).length : 0;
    const pct = total ? Math.round((completed / total) * 100) : 0;
    return {
      total,
      completed,
      pct,
      isComplete: total > 0 && completed >= total,
      startedAt: entry?.startedAt || null,
      completedAt: entry?.completedAt || null
    };
  }

  function getCheckpointRecord(journeyId, destId) {
    const state = getState();
    return state.journeys[journeyId]?.completedCheckpoints?.[destId] || null;
  }

  /** Every journeyId the visitor has ever started, regardless of active status. */
  function getStartedJourneyIds() {
    return Object.keys(getState().journeys);
  }

  /** Total distinct checkpoints stamped across every journey (used by Achievements). */
  function getAllCompletedCheckpointIds() {
    const state = getState();
    const set = new Set();
    Object.values(state.journeys).forEach((entry) => {
      Object.keys(entry.completedCheckpoints || {}).forEach((id) => set.add(id));
    });
    return set;
  }

  return {
    STATE_KEY,
    getState,
    getActiveJourneyId,
    getActiveJourney,
    startJourney,
    setActiveJourney,
    clearActiveJourney,
    isCheckpointCompleted,
    completeCheckpoint,
    getProgressForJourney,
    getCheckpointRecord,
    getStartedJourneyIds,
    getAllCompletedCheckpointIds
  };
})();

if (typeof window !== "undefined") {
  window.JourneyState = JourneyState;
}
