/**
 * favorites.js — Favorite Destinations (localStorage)
 * Stores favourited item ids per type (destination|culinary|product).
 * Renders heart buttons wherever `[data-fav-toggle]` markup exists,
 * and keeps a live count badge in the nav (`[data-fav-count]`).
 */
const Favorites = (() => {
  const KEY = window.APP_CONFIG?.storageKeys?.favorites || "ejg_favorites";

  function all() {
    try {
      return JSON.parse(localStorage.getItem(KEY)) || {};
    } catch {
      return {};
    }
  }

  function save(data) {
    localStorage.setItem(KEY, JSON.stringify(data));
    document.dispatchEvent(new CustomEvent("ejg:favorites-changed", { detail: data }));
  }

  function isFav(type, id) {
    const data = all();
    return !!(data[type] && data[type][id]);
  }

  function toggle(type, id, meta = {}) {
    const data = all();
    data[type] = data[type] || {};
    if (data[type][id]) {
      delete data[type][id];
    } else {
      data[type][id] = { ...meta, savedAt: new Date().toISOString() };
    }
    save(data);
    return !!data[type][id];
  }

  function count() {
    const data = all();
    return Object.values(data).reduce((sum, group) => sum + Object.keys(group).length, 0);
  }

  function list(type) {
    const data = all();
    return type ? Object.entries(data[type] || {}) : data;
  }

  function refreshButtons(root = document) {
    root.querySelectorAll("[data-fav-toggle]").forEach((btn) => {
      const { favType, favId } = btn.dataset;
      const active = isFav(favType, favId);
      btn.classList.toggle("is-fav", active);
      btn.setAttribute("aria-pressed", active);
      const icon = btn.querySelector("i[data-lucide]");
      if (icon) icon.setAttribute("fill", active ? "currentColor" : "none");
    });
    root.querySelectorAll("[data-fav-count]").forEach((el) => {
      el.textContent = count();
      el.classList.toggle("hidden", count() === 0);
    });
  }

  function bind(root = document) {
    root.querySelectorAll("[data-fav-toggle]").forEach((btn) => {
      if (btn.dataset.favBound) return;
      btn.dataset.favBound = "1";
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        const { favType, favId, favName, favCover } = btn.dataset;
        const nowActive = toggle(favType, favId, { name: favName, cover: favCover });
        btn.classList.add("fav-pop");
        setTimeout(() => btn.classList.remove("fav-pop"), 400);
        refreshButtons(document);
      });
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    bind();
    refreshButtons();
    document.addEventListener("ejg:favorites-changed", () => refreshButtons());
    document.addEventListener("ejg:content-rendered", () => {
      bind();
      refreshButtons();
    });
  });

  return { isFav, toggle, count, list, bind, refreshButtons };
})();

if (typeof window !== "undefined") window.Favorites = Favorites;
