/**
 * achievements.js — Achievement Journey
 * Derives badges from existing progress sources (canonical journey
 * state, favorites, bookings) so it needs zero new tracking of its
 * own. Reads through JourneyState/Relations only — never a second
 * progress key — so badges can never disagree with the Passport.
 */
const Achievements = (() => {
  const DEFS = [
    {
      id: "first-stamp",
      icon: "footprints",
      title: { id: "Langkah Pertama", en: "First Steps" },
      desc: { id: "Check-in di 1 destinasi pertamamu", en: "Check in at your first destination" },
      test: (ctx) => ctx.stampedCount >= 1,
    },
    {
      id: "religious-complete",
      icon: "moon-star",
      title: { id: "Peziarah", en: "The Pilgrim" },
      desc: { id: "Selesaikan semua situs Wisata Religi", en: "Complete every Religious Journey site" },
      test: (ctx) => ctx.categoryDone("Religious Journey"),
    },
    {
      id: "heritage-complete",
      icon: "landmark",
      title: { id: "Penjaga Warisan", en: "Heritage Keeper" },
      desc: { id: "Selesaikan semua situs Wisata Heritage", en: "Complete every Heritage Journey site" },
      test: (ctx) => ctx.categoryDone("Heritage Journey"),
    },
    {
      id: "full-passport",
      icon: "award",
      title: { id: "Paspor Lengkap", en: "Full Passport" },
      desc: { id: "Kumpulkan semua stempel checkpoint", en: "Collect every checkpoint stamp" },
      test: (ctx) => ctx.stampedCount === ctx.total,
    },
    {
      id: "curator",
      icon: "heart",
      title: { id: "Kurator Pribadi", en: "Personal Curator" },
      desc: { id: "Simpan 3 favorit atau lebih", en: "Save 3 or more favorites" },
      test: (ctx) => ctx.favCount >= 3,
    },
    {
      id: "planner",
      icon: "calendar-check",
      title: { id: "Perencana Ulung", en: "The Planner" },
      desc: { id: "Buat booking pertamamu", en: "Make your first booking" },
      test: (ctx) => ctx.hasBooking,
    },
  ];

  function buildContext() {
    const allDestinations = window.DESTINATIONS || [];
    const total = allDestinations.length;
    // Distinct destinations stamped across EVERY journey the visitor has
    // ever started — not just the currently active one — so switching
    // journeys never causes a badge to "un-unlock".
    const stampedIds = window.JourneyState ? JourneyState.getAllCompletedCheckpointIds() : new Set();
    const stampedCount = stampedIds.size;
    const categoryDone = (cat) => {
      // Match against the canonical English value, not the display
      // language, since callers pass a fixed identifier ("Religious
      // Journey") regardless of which language the UI is currently in.
      const inCat = allDestinations.filter((d) => (d.category?.en || d.category) === cat);
      return inCat.length > 0 && inCat.every((d) => stampedIds.has(d.id));
    };
    const favCount = window.Favorites ? Favorites.count() : 0;
    const bookings = JSON.parse(localStorage.getItem(window.APP_CONFIG?.storageKeys?.bookings || "ejg_bookings") || "{}");
    const hasBooking = Object.keys(bookings).length > 0;
    return { total, stampedCount, categoryDone, favCount, hasBooking };
  }

  function unlocked() {
    const ctx = buildContext();
    return DEFS.filter((d) => d.test(ctx));
  }

  function all() {
    return DEFS;
  }

  function render(containerId) {
    const el = document.getElementById(containerId);
    if (!el) return;
    const unlockedIds = new Set(unlocked().map((d) => d.id));
    el.innerHTML = DEFS.map((d) => {
      const done = unlockedIds.has(d.id);
      return `
        <div class="badge-tile ${done ? "badge-unlocked" : "badge-locked"}" title="${tr(d.desc)}">
          <div class="badge-icon"><i data-lucide="${d.icon}" class="w-5 h-5"></i></div>
          <p class="badge-title">${tr(d.title)}</p>
          <p class="badge-desc">${tr(d.desc)}</p>
        </div>`;
    }).join("");
    if (window.lucide) lucide.createIcons();
  }

  return { unlocked, all, render, buildContext };
})();

if (typeof window !== "undefined") window.Achievements = Achievements;
