/**
 * theme.js — Dark Mode
 * Applied as early as possible (inline in <head>, see partials) to avoid
 * a flash of the wrong theme. This file wires up the toggle button and
 * keeps every open tab in sync via the `storage` event.
 */
const Theme = (() => {
  const KEY = window.APP_CONFIG?.storageKeys?.theme || "ejg_theme";

  function get() {
    return localStorage.getItem(KEY) || "light";
  }

  function apply(mode) {
    document.documentElement.classList.toggle("dark", mode === "dark");
    document.documentElement.setAttribute("data-theme", mode);
    const toggles = document.querySelectorAll("[data-theme-toggle]");
    toggles.forEach((btn) => btn.setAttribute("aria-pressed", mode === "dark"));
  }

  function set(mode) {
    localStorage.setItem(KEY, mode);
    apply(mode);
  }

  function toggle() {
    set(get() === "dark" ? "light" : "dark");
  }

  function init() {
    apply(get());
    document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
      btn.addEventListener("click", toggle);
    });
    window.addEventListener("storage", (e) => {
      if (e.key === KEY) apply(get());
    });
  }

  document.addEventListener("DOMContentLoaded", init);
  return { get, set, toggle };
})();

if (typeof window !== "undefined") window.Theme = Theme;
