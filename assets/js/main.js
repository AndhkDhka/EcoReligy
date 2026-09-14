/**
 * main.js — shared across every page.
 * Handles: splash screen, nav appearance on scroll, mobile menu,
 * lucide icon rendering, scroll reveals, and animated counters.
 */

document.addEventListener("DOMContentLoaded", () => {
  // Icons
  if (window.lucide) lucide.createIcons();

  // Advanced Loading Screen — only plays once per browser session.
  // Drives a real progress bar off actual resource load progress
  // (images + `load` event) instead of a fixed fake timer, then fades.
  const splash = document.getElementById("splash");
  const splashKey = (window.APP_CONFIG && APP_CONFIG.storageKeys.splashSeen) || "ejg_splash_seen";
  if (splash) {
    const alreadySeen = sessionStorage.getItem(splashKey);
    if (alreadySeen) {
      splash.remove();
    } else {
      const bar = splash.querySelector(".splash-progress-fill");
      const pct = splash.querySelector(".splash-progress-pct");
      let progress = 0;
      const setProgress = (v) => {
        progress = Math.max(progress, Math.min(v, 100));
        if (bar) bar.style.width = progress + "%";
        if (pct) pct.textContent = Math.round(progress) + "%";
      };
      const images = Array.from(document.images);
      let loaded = 0;
      const tick = () => {
        loaded += 1;
        setProgress((loaded / Math.max(images.length, 1)) * 85);
      };
      images.forEach((img) => (img.complete ? tick() : img.addEventListener("load", tick, { once: true }) || img.addEventListener("error", tick, { once: true })));
      const trickle = setInterval(() => setProgress(progress + 2), 120);

      window.addEventListener("load", () => {
        clearInterval(trickle);
        setProgress(100);
        setTimeout(() => {
          splash.classList.add("hide");
          sessionStorage.setItem(splashKey, "1");
          setTimeout(() => splash.remove(), 1000);
        }, 3000);
      });
    }
  }

  // Nav: transparent-on-hero vs solid-on-scroll
  const nav = document.getElementById("site-nav");
  const hero = document.getElementById("hero");
  if (nav) {
    const applyNavState = () => {
      const scrolled = window.scrollY > 40;
      const overHero = hero && !scrolled && window.scrollY < hero.offsetHeight - 100;
      nav.classList.toggle("glass-nav", true);
      nav.classList.toggle("on-hero", !!overHero);
    };
    applyNavState();
    window.addEventListener("scroll", applyNavState, { passive: true });
  }

  // Mobile menu toggle
  const menuBtn = document.getElementById("menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");
  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener("click", () => {
      mobileMenu.classList.toggle("hidden");
    });
  }

  // Reveal-on-scroll fallback (works even without AOS)
  const revealEls = document.querySelectorAll(".reveal");
  if (revealEls.length) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    revealEls.forEach((el) => io.observe(el));
  }

  // Animated counters (data-count="123")
  const counters = document.querySelectorAll(".counter");
  if (counters.length) {
    const animateCounter = (el) => {
      const target = parseFloat(el.dataset.count);
      const decimals = el.dataset.count.includes(".") ? el.dataset.count.split(".")[1].length : 0;
      const duration = 1400;
      const start = performance.now();
      const step = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = (target * eased).toFixed(decimals);
        if (progress < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    const cIo = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          cIo.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    counters.forEach((c) => cIo.observe(c));
  }

  // GSAP hero entrance, if GSAP + hero present
  if (window.gsap && hero) {
    gsap.from("[data-hero-anim]", {
      y: 30,
      opacity: 0,
      duration: 1.1,
      stagger: 0.15,
      ease: "power3.out",
      delay: 0.3
    });
  }

  if (window.AOS) AOS.init({ duration: 900, once: true, easing: "ease-out-cubic", offset: 60 });

  // ---- Micro-interactions: ripple feedback on primary buttons ----
  document.querySelectorAll(".btn-gold, .btn-emerald, .btn-outline").forEach((btn) => {
    btn.addEventListener("click", function (e) {
      const rect = this.getBoundingClientRect();
      const ripple = document.createElement("span");
      ripple.className = "btn-ripple";
      ripple.style.left = e.clientX - rect.left + "px";
      ripple.style.top = e.clientY - rect.top + "px";
      this.appendChild(ripple);
      ripple.addEventListener("animationend", () => ripple.remove());
    });
  });

  // ---- Hero parallax (Video Hero cinematic feel via GSAP ScrollTrigger) ----
  if (window.gsap && window.ScrollTrigger && hero) {
    gsap.registerPlugin(ScrollTrigger);
    const heroMedia = hero.querySelector(".hero-media");
    if (heroMedia) {
      gsap.to(heroMedia, {
        yPercent: 18,
        ease: "none",
        scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true },
      });
    }
  }
});
