/**
 * config.js
 * ─────────────────────────────────────────────────────────────
 * SINGLE SOURCE OF TRUTH for every environment-specific value.
 * Nothing outside this file should ever hardcode a phone number,
 * a maps URL, a brand name, or a feature flag. Every other module
 * (booking.js, ai-widget.js, map.js, footer partials, etc.) reads
 * from `window.APP_CONFIG`.
 *
 * Why this exists (architecture note):
 * The original codebase hardcoded WHATSAPP_NUMBER inside booking.js.
 * That's a maintenance trap — a national competition submission,
 * a franchise rollout to another city, or a client handover would
 * require hunting through JS files for magic strings. Centralizing
 * config means the whole app can be re-pointed (new admin number,
 * new city, new language default) by editing ONE object.
 * ─────────────────────────────────────────────────────────────
 */

const APP_CONFIG = {
  /* ---------------------------------------------------------------- */
  /* Brand                                                             */
  /* ---------------------------------------------------------------- */
  brand: {
    name: "EcoReligi Journey Gresik",
    shortName: "EcoReligi",
    tagline: "A community-built digital tourism initiative for Gresik.",
    // Optional small badge only — core branding is intentionally
    // independent of any single competition so the site reads as a
    // continuing product, not a temporary competition entry.
    competitionBadge: "Presented at Gresik Inovasi Kompetisi 2026",
    year: 2026,
    city: "Gresik, East Java",
  },

  /* ---------------------------------------------------------------- */
  /* Booking / WhatsApp                                                */
  /* All booking & "Book via WhatsApp" CTAs across the site must read  */
  /* this value — never hardcode a number in a component again.        */
  /* ---------------------------------------------------------------- */
  booking: {
    whatsappNumber: "6288805226080", // ⬅ Replace with the operator's real WhatsApp number (no +, no leading 0)
    whatsappDefaultMessage:
      "Halo EcoReligi Journey Gresik, I would like to ask about a trip.",
    bookingIdPrefix: "EJG",
    emergencyWhatsappNumber: "6288805226080", // can differ from booking number in production
  },

  /* ---------------------------------------------------------------- */
  /* Maps                                                               */
  /* ---------------------------------------------------------------- */
  maps: {
    provider: "openstreetmap", // "openstreetmap" | "google"
    tileUrl: "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
    tileAttribution: "&copy; OpenStreetMap contributors",
    centroid: [-7.1502, 112.6525], // Gresik town centroid
    defaultZoom: 13,
    googleMapsSearchBase: "https://www.google.com/maps/search/?api=1&query=",
  },

  /* ---------------------------------------------------------------- */
  /* GPS Journey Mode — checkpoint verification tuning                 */
  /* Per-destination radiusMeters (data.js) still wins; this is the    */
  /* fallback default and the accuracy gate applied to every reading.  */
  /* ---------------------------------------------------------------- */
  geo: {
    defaultRadiusMeters: 130,
    maxAcceptableAccuracyMeters: 100 // readings less precise than this are rejected, never stamped
  },

  /* ---------------------------------------------------------------- */
  /* Feature flags — toggle premium features without touching markup   */
  /* ---------------------------------------------------------------- */
  features: {
    aiAssistant: true,
    audioStoryMode: true,
    darkMode: true,
    multiLanguage: true,
    favorites: true,
    beautifulSearch: true,
    digitalPassport: true,
    achievements: true,
    smartRecommendations: true,
    eventCalendar: true,
    emergencyInfo: true,
    photoGallery: true,
    videoHero: true,
    pageTransitions: true,
  },

  /* ---------------------------------------------------------------- */
  /* Localization                                                       */
  /* ---------------------------------------------------------------- */
  i18n: {
    defaultLanguage: "id", // Gresik-first: Bahasa Indonesia by default
    supportedLanguages: ["id", "en"],
  },

  /* ---------------------------------------------------------------- */
  /* Emergency information (Emergency Info feature)                     */
  /* ---------------------------------------------------------------- */
  emergency: {
    ambulance: "119",
    police: "110",
    firefighter: "113",
    touristHotline: "+62 812-3456-7890",
    nearestHospital: {
      name: "RSUD Ibnu Sina Gresik",
      mapsQuery: "RSUD Ibnu Sina Gresik",
    },
  },

  /* ---------------------------------------------------------------- */
  /* Storage keys — centralised so features never collide in           */
  /* localStorage.                                                      */
  /* ---------------------------------------------------------------- */
  storageKeys: {
    bookings: "ejg_bookings",
    lastBookingId: "ejg_last_booking_id",
    journeyProgress: "ejg_journey_progress", // legacy — read-only migration source, see journey-state.js
    journeyState: "ejg_journey_state", // canonical journey progress — see journey-state.js
    journeyMode: "ejg_journey_mode",
    splashSeen: "ejg_splash_seen",
    theme: "ejg_theme",
    language: "ejg_lang",
    favorites: "ejg_favorites",
    achievements: "ejg_achievements",
    aiHistory: "ejg_ai_history",
  },
};

// Freeze one level deep to catch accidental mutation in dev without
// blocking legitimate nested reads/writes at runtime.
Object.freeze(APP_CONFIG);

if (typeof window !== "undefined") {
  window.APP_CONFIG = APP_CONFIG;
}
