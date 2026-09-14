/**
 * gallery.js — Photo Gallery (masonry + lightbox + fullscreen)
 * Reusable across the site: pass any array of {src, alt} into
 * `Gallery.render(containerId, images)` to get a responsive CSS-columns
 * masonry grid; clicking any image opens a shared lightbox with
 * prev/next, keyboard nav, and a fullscreen button.
 */
const Gallery = (() => {
  let images = [];
  let index = 0;
  let overlay;

  function ensureOverlay() {
    if (overlay) return overlay;
    overlay = document.createElement("div");
    overlay.id = "gallery-lightbox";
    overlay.className = "lightbox-overlay";
    overlay.innerHTML = `
      <button class="lightbox-btn lightbox-close" aria-label="Close"><i data-lucide="x" class="w-5 h-5"></i></button>
      <button class="lightbox-btn lightbox-fullscreen" aria-label="Fullscreen"><i data-lucide="maximize" class="w-5 h-5"></i></button>
      <button class="lightbox-btn lightbox-prev" aria-label="Previous"><i data-lucide="chevron-left" class="w-6 h-6"></i></button>
      <img class="lightbox-img" alt="" />
      <button class="lightbox-btn lightbox-next" aria-label="Next"><i data-lucide="chevron-right" class="w-6 h-6"></i></button>
      <p class="lightbox-caption"></p>
    `;
    document.body.appendChild(overlay);
    if (window.lucide) lucide.createIcons();

    overlay.querySelector(".lightbox-close").addEventListener("click", close);
    overlay.addEventListener("click", (e) => { if (e.target === overlay) close(); });
    overlay.querySelector(".lightbox-prev").addEventListener("click", () => show(index - 1));
    overlay.querySelector(".lightbox-next").addEventListener("click", () => show(index + 1));
    overlay.querySelector(".lightbox-fullscreen").addEventListener("click", () => {
      const img = overlay.querySelector(".lightbox-img");
      if (img.requestFullscreen) img.requestFullscreen();
    });
    document.addEventListener("keydown", (e) => {
      if (!overlay.classList.contains("show")) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") show(index - 1);
      if (e.key === "ArrowRight") show(index + 1);
    });
    return overlay;
  }

  function show(i) {
    index = (i + images.length) % images.length;
    const img = overlay.querySelector(".lightbox-img");
    const caption = overlay.querySelector(".lightbox-caption");
    img.src = images[index].src;
    img.alt = images[index].alt || "";
    caption.textContent = images[index].alt || "";
  }

  function open(i) {
    ensureOverlay();
    show(i);
    overlay.classList.add("show");
    document.body.classList.add("modal-open");
  }

  function close() {
    if (!overlay) return;
    overlay.classList.remove("show");
    document.body.classList.remove("modal-open");
  }

  function render(containerId, imgs) {
    const el = document.getElementById(containerId);
    if (!el) return;
    images = imgs;
    el.classList.add("masonry-grid");
    el.innerHTML = imgs
      .map(
        (img, i) => `
      <button class="masonry-item" data-idx="${i}" aria-label="Open photo ${i + 1}">
        <img src="${img.src}" alt="${img.alt || ""}" loading="lazy" />
      </button>`
      )
      .join("");
    el.querySelectorAll(".masonry-item").forEach((btn) => {
      btn.addEventListener("click", () => open(Number(btn.dataset.idx)));
    });
  }

  return { render, open, close };
})();

if (typeof window !== "undefined") window.Gallery = Gallery;
