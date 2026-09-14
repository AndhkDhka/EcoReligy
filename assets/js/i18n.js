/**
 * i18n.js — Multi-language support (Bahasa Indonesia default, English toggle)
 *
 * Scope decision (explained in the audit): translating the full editorial
 * story copy for every destination would require professional translation
 * review, not machine substitution — publishing an auto-translated version
 * of a religious/heritage narrative risks factual or tonal errors. So this
 * layer translates all UI chrome (nav, buttons, labels, empty states,
 * assistant, passport, search) via `data-i18n` keys, while long-form story
 * content stays in its authored language with a visible note. This is the
 * same pattern used by real bilingual heritage sites (e.g. museum sites
 * that localize UI but keep curator-authored text as-is until translated).
 */
const I18N = (() => {
  const KEY = window.APP_CONFIG?.storageKeys?.language || "ejg_lang";

  const DICT = {
    id: {
      nav_journeys: "Perjalanan",
      nav_map: "Peta",
      nav_culinary: "Kuliner",
      nav_products: "Produk",
      nav_tracker: "Lacak Perjalanan",
      nav_events: "Acara",
      nav_timeline: "Garis Waktu",
      nav_cta: "Mulai Perjalanan",
      search_placeholder: "Cari destinasi, kuliner, produk…",
      search_empty: "Tidak ada hasil. Coba kata kunci lain.",
      fav_title: "Favorit Saya",
      fav_empty: "Belum ada favorit. Ketuk ikon hati di kartu manapun.",
      theme_toggle: "Ganti tema",
      ai_title: "Asisten EcoReligi",
      ai_subtitle: "Tanya apa saja seputar Gresik",
      ai_placeholder: "Tanyakan sesuatu tentang Gresik…",
      ai_disclaimer: "Hanya menjawab seputar wisata Gresik.",
      emergency_title: "Info Darurat",
      emergency_ambulance: "Ambulans",
      emergency_police: "Polisi",
      emergency_fire: "Pemadam Kebakaran",
      emergency_hotline: "Hotline Wisatawan",
      listen_story: "Dengarkan Cerita",
      stop_story: "Hentikan",
      badges_title: "Lencana Pencapaian",
      recommend_title: "Rekomendasi Untukmu",
      gallery_title: "Galeri Foto",
      ai_clear: "Bersihkan obrolan",
      ai_copy: "Salin jawaban",
      ai_copied: "Tersalin!",
      ai_related_title: "Destinasi terkait",
    },
    en: {
      nav_journeys: "Journeys",
      nav_map: "Map",
      nav_culinary: "Culinary",
      nav_products: "Products",
      nav_tracker: "Track Journey",
      nav_events: "Events",
      nav_timeline: "Timeline",
      nav_cta: "Start Your Trip",
      search_placeholder: "Search destinations, food, products…",
      search_empty: "No results. Try a different keyword.",
      fav_title: "My Favorites",
      fav_empty: "No favorites yet. Tap the heart on any card.",
      theme_toggle: "Toggle theme",
      ai_title: "EcoReligi Assistant",
      ai_subtitle: "Ask anything about Gresik",
      ai_placeholder: "Ask something about Gresik…",
      ai_disclaimer: "Only answers questions about Gresik tourism.",
      emergency_title: "Emergency Info",
      emergency_ambulance: "Ambulance",
      emergency_police: "Police",
      emergency_fire: "Fire Department",
      emergency_hotline: "Tourist Hotline",
      listen_story: "Listen to Story",
      stop_story: "Stop",
      badges_title: "Achievement Badges",
      recommend_title: "Recommended For You",
      gallery_title: "Photo Gallery",
      ai_clear: "Clear conversation",
      ai_copy: "Copy answer",
      ai_copied: "Copied!",
      ai_related_title: "Related destinations",
    },
  };

  function getLang() {
    return localStorage.getItem(KEY) || window.APP_CONFIG?.i18n?.defaultLanguage || "id";
  }

  function t(key) {
    const lang = getLang();
    return (DICT[lang] && DICT[lang][key]) || DICT.en[key] || key;
  }

  /**
   * tr(value) — resolves a bilingual content value from data.js.
   * Accepts either a `{ id, en }` object (returns the string for the
   * current language) or a plain string/number (returned as-is, so it's
   * always safe to call tr() on a value even if it turns out not to be
   * bilingual). Never call tr() on arrays or HTML strings directly —
   * map over the array and call tr() on each item instead.
   */
  function tr(value) {
    if (value == null) return "";
    if (typeof value === "object" && ("id" in value || "en" in value)) {
      const lang = getLang();
      return value[lang] ?? value.en ?? value.id ?? "";
    }
    return value;
  }

  function apply(root = document) {
    const lang = getLang();
    document.documentElement.setAttribute("lang", lang);
    root.querySelectorAll("[data-i18n]").forEach((el) => {
      el.textContent = t(el.dataset.i18n);
    });
    root.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      el.setAttribute("placeholder", t(el.dataset.i18nPlaceholder));
    });
    root.querySelectorAll("[data-i18n-title]").forEach((el) => {
      el.setAttribute("title", t(el.dataset.i18nTitle));
      el.setAttribute("aria-label", t(el.dataset.i18nTitle));
    });
    root.querySelectorAll("[data-lang-toggle]").forEach((btn) => {
      btn.textContent = lang === "id" ? "EN" : "ID";
      btn.setAttribute("aria-label", lang === "id" ? "Switch to English" : "Ganti ke Bahasa Indonesia");
    });
  }

  function setLang(lang) {
    if (!DICT[lang]) return;
    localStorage.setItem(KEY, lang);
    apply();
    document.dispatchEvent(new CustomEvent("ejg:lang-changed", { detail: lang }));
  }

  function toggle() {
    setLang(getLang() === "id" ? "en" : "id");
  }

  function init() {
    apply();
    document.querySelectorAll("[data-lang-toggle]").forEach((btn) => {
      btn.addEventListener("click", toggle);
    });
  }

  document.addEventListener("DOMContentLoaded", init);
  return { t, tr, getLang, setLang, toggle, apply };
})();

if (typeof window !== "undefined") {
  window.I18N = I18N;
  // Global shorthand used throughout data-rendering code, e.g. tr(dest.name)
  window.tr = I18N.tr;
}
