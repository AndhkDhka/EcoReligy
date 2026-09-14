/**
 * journeys-data.js
 * ─────────────────────────────────────────────────────────────
 * SINGLE SOURCE OF TRUTH for self-guided Journeys — the entities a
 * visitor picks, starts, tracks, and completes in the Pilgrim's
 * Passport. This is deliberately separate from `BOOKING_DATA.packages`
 * (booking-data.js), which describes *paid, guided* WhatsApp tours.
 *
 * Why the split (architecture note, per audit revision #2):
 * A visitor should never need a Booking ID to use Journey Mode. The
 * two systems share destination IDs (so a Journey and a guided
 * package can reference the same real places) but nothing else —
 * no price, no booking record, no WhatsApp requirement. `BOOKING_DATA
 * .packages` was used as a *reference* to shape these four Journeys
 * (same real-world groupings visitors already recognize), but a
 * Journey's `destinationIds` were chosen from the actual GPS
 * checkpoints in `data.js` (via `order`/`category`), not from the
 * booking package's paid-tour destination list.
 *
 * Each Journey:
 * { id, name, tagline, description, category, duration, destinationIds, cover }
 * `destinationIds` order IS the pilgrimage order (used for checkpoint
 * numbering, map routing, and Passport display).
 * ─────────────────────────────────────────────────────────────
 */

const JOURNEYS = [
  {
    id: "religious",
    category: "religious",
    icon: "moon-star",
    name: {
      id: "Wisata Religi",
      en: "Religious Journey"
    },
    tagline: {
      id: "Susuri situs religi dan makam bersejarah yang menjadi bagian dari warisan Islam Gresik.",
      en: "A pilgrimage through Gresik's Islamic heritage sites and historic tombs."
    },
    description: {
      id: "Susuri tujuh situs ziarah Gresik secara berurutan, dari Makam Sunan Giri hingga Museum Sunan Giri, dengan paspor digital yang mencatat setiap kunjunganmu.",
      en: "Walk through Gresik's seven pilgrimage sites in order, from the Tomb of Sunan Giri to the Sunan Giri Museum, with a digital passport stamping each stop along the way."
    },
    duration: { id: "1 – 2 hari (mandiri)", en: "1 – 2 days (self-paced)" },
    destinationIds: [
      "sunan-giri",
      "malik-ibrahim",
      "sunan-prapen",
      "nyai-ageng-pinatih",
      "syekh-khujjah",
      "siti-fatimah-binti-maimun",
      "museum-sunan-giri"
    ],
    cover: "assets/Document/Makam Sunan Giri.png"
  },
  {
    id: "heritage",
    category: "heritage",
    icon: "landmark",
    name: {
      id: "Wisata Heritage",
      en: "Heritage Journey"
    },
    tagline: {
      id: "Susuri pelabuhan tua dan kampung saudagar bersejarah Gresik.",
      en: "Walk Gresik's old harbour and its historic merchant quarters."
    },
    description: {
      id: "Jelajahi tiga kawasan heritage Gresik — Bandar Grissee, Kampung Kemasan, dan Kota Lama — yang menyimpan jejak kejayaan perdagangan maritim Nusantara.",
      en: "Explore Gresik's three heritage districts — Bandar Grissee, Kampung Kemasan, and the Old Town — each carrying traces of the archipelago's maritime trading era."
    },
    duration: { id: "Setengah hari (mandiri)", en: "Half a day (self-paced)" },
    destinationIds: ["bandar-grissee", "kampung-kemasan", "kota-lama-gresik"],
    cover: "assets/Document/bandar grise.png"
  },
  {
    id: "culinary",
    category: "culinary",
    icon: "utensils",
    name: {
      id: "Jalur Kuliner",
      en: "Culinary Trail"
    },
    tagline: {
      id: "Cicipi hidangan legendaris Gresik di setiap titik perhentian.",
      en: "Taste Gresik's legendary dishes at every stop along the trail."
    },
    description: {
      id: "Enam destinasi yang juga menjadi rumah bagi kuliner khas Gresik — dari Pudak dekat Makam Sunan Giri hingga Sego Roomo dekat Makam Siti Fatimah binti Maimun.",
      en: "Six destinations that double as the home of Gresik's signature dishes — from Pudak near the Sunan Giri Tomb to Sego Roomo near the Fatimah binti Maimun Tomb."
    },
    duration: { id: "1 hari (mandiri)", en: "1 day (self-paced)" },
    destinationIds: [
      "sunan-giri",
      "malik-ibrahim",
      "bandar-grissee",
      "kampung-kemasan",
      "sunan-prapen",
      "siti-fatimah-binti-maimun"
    ],
    cover: "assets/Document/Pudak.jpg"
  },
  {
    id: "complete",
    category: "complete",
    icon: "crown",
    name: {
      id: "EcoReligi Complete Journey",
      en: "EcoReligi Complete Journey"
    },
    tagline: {
      id: "Semua chapter dalam satu paspor — religi, heritage, kuliner, dan produk lokal.",
      en: "Every chapter in one passport — faith, heritage, food, and local craft."
    },
    description: {
      id: "Paspor penuh: seluruh sepuluh destinasi Gresik secara berurutan, untuk peziarah yang ingin menuntaskan seluruh perjalanan EcoReligi.",
      en: "The full passport: all ten Gresik destinations in order, for travellers who want to complete the entire EcoReligi journey."
    },
    duration: { id: "2 – 3 hari (mandiri)", en: "2 – 3 days (self-paced)" },
    destinationIds: [
      "sunan-giri",
      "malik-ibrahim",
      "bandar-grissee",
      "kampung-kemasan",
      "sunan-prapen",
      "nyai-ageng-pinatih",
      "syekh-khujjah",
      "siti-fatimah-binti-maimun",
      "museum-sunan-giri",
      "kota-lama-gresik"
    ],
    cover: "assets/Document/kampung kemasan.png"
  }
];

if (typeof window !== "undefined") {
  window.JOURNEYS = JOURNEYS;
}
