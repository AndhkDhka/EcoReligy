/**
 * booking-data.js
 * ─────────────────────────────────────────────────────────────
 * SINGLE SOURCE OF TRUTH for every price shown on the booking page:
 * fixed packages, à‑la‑carte destinations for "Build Your Own Journey",
 * and the flat-rate fees (guide, transportation, admin) that apply to
 * a custom itinerary. booking.js reads only from this file — no price
 * should ever be hardcoded a second time inside a component.
 *
 * All destination `id`s below intentionally match the `id`s used in
 * assets/js/data.js so a custom-tour selection can link straight back
 * to the full destination story/cover image already in the app.
 * ─────────────────────────────────────────────────────────────
 */

const BOOKING_DATA = {
  currency: "IDR",
  currencySymbol: "Rp",

  /* ---------------------------------------------------------------- */
  /* Fixed packages — shown as cards in "Choose Your Experience"       */
  /* ---------------------------------------------------------------- */
  packages: [
    {
      id: "religious",
      icon: "moon-star",
      accent: "emerald",
      name: { id: "Wisata Religi", en: "Religious Journey" },
      tagline: {
        id: "Ziarah ke dua makam Wali Songo paling dihormati di Gresik.",
        en: "A pilgrimage to Gresik's two most revered Wali Songo tombs."
      },
      price: 150000,
      duration: { id: "3 Jam", en: "3 Hours" },
      destinationIds: ["sunan-giri", "malik-ibrahim"],
      includes: [
        { id: "Makam Sunan Giri", en: "Sunan Giri Tomb" },
        { id: "Makam Maulana Malik Ibrahim", en: "Maulana Malik Ibrahim Tomb" },
        { id: "Pemandu Wisata", en: "Local Guide" },
        { id: "Transportasi", en: "Transportation" },
        { id: "Dokumentasi", en: "Documentation" }
      ],
      popular: false
    },
    {
      id: "heritage",
      icon: "landmark",
      accent: "gold",
      name: { id: "Wisata Heritage", en: "Heritage Journey" },
      tagline: {
        id: "Susuri pelabuhan tua dan kampung saudagar bersejarah Gresik.",
        en: "Walk Gresik's old harbour and its historic merchant quarter."
      },
      price: 250000,
      duration: { id: "5 Jam", en: "5 Hours" },
      destinationIds: ["kampung-kemasan", "bandar-grissee"],
      includes: [
        { id: "Kampung Kemasan", en: "Kampung Kemasan" },
        { id: "Bandar Grissee", en: "Bandar Grissee" },
        { id: "Tur Heritage", en: "Heritage Tour" },
        { id: "Pemandu Wisata", en: "Local Guide" },
        { id: "Transportasi", en: "Transportation" }
      ],
      popular: false
    },
    {
      id: "culinary",
      icon: "utensils",
      accent: "clay",
      name: { id: "Wisata Kuliner", en: "Culinary Journey" },
      tagline: {
        id: "Cicipi tiga hidangan legendaris khas Kota Santri.",
        en: "Taste three legendary dishes of the City of Santri."
      },
      price: 200000,
      duration: { id: "4 Jam", en: "4 Hours" },
      destinationIds: ["malik-ibrahim", "bandar-grissee"],
      includes: [
        { id: "Nasi Krawu", en: "Nasi Krawu" },
        { id: "Pudak", en: "Pudak" },
        { id: "Otak-otak Bandeng", en: "Otak-otak Bandeng" },
        { id: "Pemandu Kuliner Lokal", en: "Local Culinary Guide" }
      ],
      popular: false
    },
    {
      id: "complete",
      icon: "crown",
      accent: "gold",
      name: { id: "EcoReligi Complete Experience", en: "EcoReligi Complete Experience" },
      tagline: {
        id: "Semua chapter dalam satu hari — religi, heritage, kuliner, dan produk lokal.",
        en: "Every chapter in a single day — faith, heritage, food, and local craft."
      },
      price: 450000,
      duration: { id: "Sehari Penuh", en: "Full Day" },
      destinationIds: [
        "sunan-giri",
        "malik-ibrahim",
        "kampung-kemasan",
        "bandar-grissee"
      ],
      includes: [
        { id: "Tur Religi", en: "Religious Tour" },
        { id: "Tur Heritage", en: "Heritage Tour" },
        { id: "Tur Kuliner", en: "Culinary Tour" },
        { id: "Pemandu Wisata", en: "Local Guide" },
        { id: "Transportasi", en: "Transportation" },
        { id: "Dokumentasi", en: "Documentation" },
        { id: "Suvenir", en: "Souvenir" }
      ],
      popular: true
    }
  ],

  /* ---------------------------------------------------------------- */
  /* À la carte destinations — "Build Your Own Journey"                */
  /* Each price is an entrance/experience fee, charged per participant.*/
  /* ---------------------------------------------------------------- */
  destinations: [
    { id: "sunan-giri", name: { id: "Makam Sunan Giri", en: "Sunan Giri Tomb" }, category: "religious", price: 25000 },
    { id: "malik-ibrahim", name: { id: "Makam Maulana Malik Ibrahim", en: "Maulana Malik Ibrahim Tomb" }, category: "religious", price: 20000 },
    { id: "sunan-prapen", name: { id: "Makam Sunan Prapen", en: "Sunan Prapen Tomb" }, category: "religious", price: 20000 },
    { id: "siti-fatimah-binti-maimun", name: { id: "Makam Fatimah binti Maimun", en: "Fatimah binti Maimun Tomb" }, category: "religious", price: 20000 },
    { id: "syekh-khujjah", name: { id: "Makam Syekh Khujjah", en: "Syekh Khujjah Tomb" }, category: "religious", price: 20000 },
    { id: "nyai-ageng-pinatih", name: { id: "Makam Nyai Ageng Pinatih", en: "Nyai Ageng Pinatih Tomb" }, category: "religious", price: 20000 },
    { id: "bandar-grissee", name: { id: "Bandar Grissee", en: "Bandar Grissee" }, category: "heritage", price: 35000 },
    { id: "kampung-kemasan", name: { id: "Kampung Kemasan", en: "Kampung Kemasan" }, category: "heritage", price: 40000 },
    { id: "kota-lama-gresik", name: { id: "Kota Lama Gresik", en: "Old Town Gresik" }, category: "heritage", price: 30000 },
    { id: "museum-sunan-giri", name: { id: "Museum Sunan Giri", en: "Sunan Giri Museum" }, category: "heritage", price: 25000 },
    { id: "pudak-tasting", name: { id: "Cicip Pudak", en: "Pudak Tasting" }, category: "culinary", price: 20000 },
    { id: "nasi-krawu-tasting", name: { id: "Cicip Nasi Krawu", en: "Nasi Krawu Tasting" }, category: "culinary", price: 25000 },
    { id: "bandeng-tasting", name: { id: "Cicip Otak-otak Bandeng", en: "Otak-otak Bandeng Tasting" }, category: "culinary", price: 30000 },
    { id: "batik-workshop", name: { id: "Workshop Batik Gresik", en: "Batik Gresik Workshop" }, category: "product", price: 45000 },
    { id: "damar-kurung-workshop", name: { id: "Workshop Damar Kurung", en: "Damar Kurung Lantern Workshop" }, category: "product", price: 35000 }
  ],

  /* ---------------------------------------------------------------- */
  /* Custom-tour flat fees — shared across the whole group, not        */
  /* multiplied per participant (a guide and a vehicle don't double     */
  /* just because there are more people in the same group).            */
  /* ---------------------------------------------------------------- */
  fees: {
    guide: 100000,
    transportation: 75000,
    adminFee: 15000
  }
};

if (typeof window !== "undefined") {
  window.BOOKING_DATA = BOOKING_DATA;
}
