/**
 * transitions.js — Page Transitions + micro-interaction helpers
 * A static multi-page site can't do a true SPA transition without a
 * router, but it can fake one convincingly: fade the outgoing page out,
 * navigate, and fade the incoming page in. Respects
 * prefers-reduced-motion and skips entirely for external links, new
 * tabs, hash-only links, and modified clicks (cmd/ctrl-click).
 */
(function () {
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  document.documentElement.classList.add("page-enter");
  window.addEventListener("DOMContentLoaded", () => {
    requestAnimationFrame(() => document.documentElement.classList.add("page-enter-active"));
  });

  if (prefersReduced) return;

  document.addEventListener("click", (e) => {
    const a = e.target.closest("a");
    if (!a) return;
    const href = a.getAttribute("href");
    if (!href || href.startsWith("#") || href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("tel:")) return;
    if (a.target === "_blank" || e.metaKey || e.ctrlKey || e.shiftKey || a.hasAttribute("download")) return;
    if (href.endsWith(".html") === false && !href.includes(".html")) return;

    e.preventDefault();
    document.documentElement.classList.add("page-leave");
    setTimeout(() => {
      window.location.href = href;
    }, 280);
  });
})();
