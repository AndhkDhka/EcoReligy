/**
 * booking.js — no backend, no login, no payment.
 *
 * Drives the whole "Choose Your Experience" / "Build Your Own Journey" /
 * live summary / WhatsApp booking flow. All prices come from
 * assets/js/booking-data.js (window.BOOKING_DATA) — nothing here is
 * hardcoded twice.
 *
 * On submit: generates a Booking ID, stores it locally in the SAME
 * shape the original booking.js used (so Track Journey and the
 * Achievements widget keep working unchanged), and opens WhatsApp with
 * a pre-filled message that now includes the full price breakdown.
 */

(function () {
  const DATA = window.BOOKING_DATA || { packages: [], destinations: [], fees: {} };
  const LANG = () => (window.I18N && typeof window.I18N.getLang === "function" ? window.I18N.getLang() : (localStorage.getItem(window.APP_CONFIG?.storageKeys?.language || "ejg_lang") || "en"));
  const t2 = (field) => (field && (field[LANG()] || field.en || field.id)) || "";

  const state = {
    selectedPackageId: null,
    selectedDestIds: new Set(),
    participants: 1,
    filter: "all"
  };

  function formatIDR(n) {
    return "Rp " + Math.round(n || 0).toLocaleString("id-ID");
  }

  function getPackage(id) {
    return DATA.packages.find((p) => p.id === id) || null;
  }

  function destById(id) {
    return DATA.destinations.find((d) => d.id === id) || null;
  }

  /* ================================================================
     RENDER — Package cards
     ================================================================ */
  function iconSvg(name) {
    return `<i data-lucide="${name}" class="w-6 h-6"></i>`;
  }

  function renderPackages() {
    const grid = document.getElementById("package-grid");
    if (!grid) return;

    grid.innerHTML = DATA.packages
      .map((pkg) => {
        const selected = state.selectedPackageId === pkg.id;
        const includesHtml = pkg.includes
          .map(
            (inc) =>
              `<li>${iconSvg("check-circle-2")}<span>${t2(inc)}</span></li>`
          )
          .join("");

        return `
        <button type="button"
          class="pkg-card pkg-card--${pkg.accent} surface-card rounded-3xl p-6 lg:p-7 text-left shadow-card${selected ? " is-selected" : ""}"
          data-package-id="${pkg.id}"
          aria-pressed="${selected}">
          ${pkg.popular ? `<span class="pkg-badge">${LANG() === "id" ? "Paling Populer" : "Most Popular"}</span>` : ""}
          <div class="pkg-icon-wrap mb-5">${iconSvg(pkg.icon)}</div>
          <h3 class="font-display text-lg mb-1.5 leading-snug">${t2(pkg.name)}</h3>
          <p class="text-xs text-muted leading-relaxed mb-4">${t2(pkg.tagline)}</p>
          <div class="flex items-baseline gap-1 mb-1">
            <span class="font-display text-2xl text-emerald">${formatIDR(pkg.price)}</span>
          </div>
          <p class="text-[11px] uppercase tracking-widest2 text-muted mb-5">${LANG() === "id" ? "per orang" : "/ person"}</p>
          <ul class="pkg-includes space-y-2 mb-6">${includesHtml}</ul>
          <div class="mt-auto flex items-center justify-between pt-4 border-t border-soft">
            <span class="inline-flex items-center gap-1.5 text-xs text-muted">
              ${iconSvg("clock")} ${t2(pkg.duration)}
            </span>
            <span class="inline-flex items-center gap-1.5 text-xs text-muted">
              ${iconSvg("map-pin")} ${pkg.destinationIds.length}
            </span>
          </div>
          <span class="pkg-select-btn w-full mt-5 py-3 rounded-full border border-medium text-center text-xs uppercase tracking-widest2 font-medium block">
            ${selected ? (LANG() === "id" ? "Dipilih ✓" : "Selected ✓") : (LANG() === "id" ? "Pilih Paket" : "Choose Package")}
          </span>
        </button>`;
      })
      .join("");

    grid.querySelectorAll("[data-package-id]").forEach((btn) => {
      btn.addEventListener("click", () => selectPackage(btn.dataset.packageId));
    });

    if (window.lucide) lucide.createIcons();
  }

  function selectPackage(id) {
    if (state.selectedPackageId === id) {
      state.selectedPackageId = null;
    } else {
      state.selectedPackageId = id;
      state.selectedDestIds.clear();
    }
    renderPackages();
    renderDestinations();
    renderSummary();
  }

  /* ================================================================
     RENDER — Build Your Own Journey
     ================================================================ */
  const FILTERS = [
    { id: "all", label: { id: "Semua", en: "All" } },
    { id: "religious", label: { id: "Religi", en: "Religious" } },
    { id: "heritage", label: { id: "Heritage", en: "Heritage" } },
    { id: "culinary", label: { id: "Kuliner", en: "Culinary" } },
    { id: "product", label: { id: "Produk", en: "Product" } }
  ];

  function renderFilters() {
    const wrap = document.getElementById("dest-filters");
    if (!wrap) return;
    wrap.innerHTML = FILTERS.map(
      (f) =>
        `<button type="button" class="dest-filter-btn${state.filter === f.id ? " is-active" : ""}" data-filter="${f.id}">${t2(f.label)}</button>`
    ).join("");
    wrap.querySelectorAll("[data-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.filter = btn.dataset.filter;
        renderFilters();
        renderDestinations();
      });
    });
  }

  function renderDestinations() {
    const grid = document.getElementById("dest-grid");
    if (!grid) return;

    const list =
      state.filter === "all"
        ? DATA.destinations
        : DATA.destinations.filter((d) => d.category === state.filter);

    grid.innerHTML = list
      .map((d) => {
        const checked = state.selectedDestIds.has(d.id);
        return `
        <button type="button" class="dest-chip${checked ? " is-checked" : ""}" data-dest-id="${d.id}" aria-pressed="${checked}">
          <span class="flex items-center gap-3 min-w-0">
            <span class="dest-chip-box">${iconSvg("check")}</span>
            <span class="text-sm truncate">${t2(d.name)}</span>
          </span>
          <span class="text-xs text-gold font-medium whitespace-nowrap">+${formatIDR(d.price)}</span>
        </button>`;
      })
      .join("");

    grid.querySelectorAll("[data-dest-id]").forEach((btn) => {
      btn.addEventListener("click", () => toggleDestination(btn.dataset.destId));
    });

    if (window.lucide) lucide.createIcons();
  }

  function toggleDestination(id) {
    if (state.selectedDestIds.has(id)) {
      state.selectedDestIds.delete(id);
    } else {
      state.selectedDestIds.add(id);
      state.selectedPackageId = null;
    }
    renderPackages();
    renderDestinations();
    renderSummary();
  }

  /* ================================================================
     PRICE CALCULATION
     ================================================================ */
  function computeTotals() {
    const participants = Math.max(1, state.participants);
    const fees = DATA.fees || { guide: 0, transportation: 0, adminFee: 0 };

    if (state.selectedPackageId) {
      const pkg = getPackage(state.selectedPackageId);
      if (!pkg) return null;
      const subtotal = pkg.price * participants;
      const grandTotal = subtotal + fees.adminFee;
      return {
        mode: "package",
        pkg,
        participants,
        destinationNames: pkg.destinationIds.map((id) => {
          const dest = destById(id);
          return dest ? t2(dest.name) : id;
        }),
        guide: null,
        transportation: null,
        entrance: null,
        subtotal,
        adminFee: fees.adminFee,
        grandTotal
      };
    }

    if (state.selectedDestIds.size > 0) {
      const selected = Array.from(state.selectedDestIds)
        .map((id) => destById(id))
        .filter(Boolean);
      const entrancePerPerson = selected.reduce((sum, d) => sum + d.price, 0);
      const entrance = entrancePerPerson * participants;
      const subtotal = fees.guide + fees.transportation + entrance;
      const grandTotal = subtotal + fees.adminFee;
      return {
        mode: "custom",
        pkg: null,
        participants,
        destinationNames: selected.map((d) => t2(d.name)),
        guide: fees.guide,
        transportation: fees.transportation,
        entrance,
        subtotal,
        adminFee: fees.adminFee,
        grandTotal
      };
    }

    return null;
  }

  /* ================================================================
     RENDER — Summary (shared markup, used by desktop sticky panel
     AND the mobile collapsible bar)
     ================================================================ */
  function summaryInnerHtml(totals) {
    if (!totals) {
      return `<div class="summary-empty">${
        LANG() === "id"
          ? "Pilih paket atau susun perjalananmu sendiri untuk melihat rincian harga di sini."
          : "Choose a package or build your own journey to see the price breakdown here."
      }</div>`;
    }

    const destTags = totals.destinationNames
      .map((n) => `<div class="summary-dest-tag">${iconSvg("check")}<span>${n}</span></div>`)
      .join("");

    const rows =
      totals.mode === "package"
        ? `
        <div class="summary-row"><span>${LANG() === "id" ? "Harga Paket" : "Package Price"}</span><strong>${formatIDR(totals.pkg.price)} × ${totals.participants}</strong></div>
        <div class="summary-row"><span>${LANG() === "id" ? "Subtotal" : "Subtotal"}</span><strong>${formatIDR(totals.subtotal)}</strong></div>
        <div class="summary-row"><span>${LANG() === "id" ? "Biaya Admin" : "Admin Fee"}</span><strong>${formatIDR(totals.adminFee)}</strong></div>
      `
        : `
        <div class="summary-row"><span>${LANG() === "id" ? "Biaya Pemandu" : "Guide Fee"}</span><strong>${formatIDR(totals.guide)}</strong></div>
        <div class="summary-row"><span>${LANG() === "id" ? "Transportasi" : "Transportation"}</span><strong>${formatIDR(totals.transportation)}</strong></div>
        <div class="summary-row"><span>${LANG() === "id" ? "Tiket Masuk" : "Entrance Tickets"} × ${totals.participants}</span><strong>${formatIDR(totals.entrance)}</strong></div>
        <div class="summary-row"><span>${LANG() === "id" ? "Biaya Admin" : "Admin Fee"}</span><strong>${formatIDR(totals.adminFee)}</strong></div>
      `;

    return `
      <p class="text-[11px] uppercase tracking-widest2 text-emerald mb-3">${LANG() === "id" ? "Ringkasan Pemesanan" : "Booking Summary"}</p>
      ${totals.mode === "package" ? `<p class="font-display text-lg mb-3">${t2(totals.pkg.name)}</p>` : ""}
      <p class="text-[11px] uppercase tracking-widest2 text-muted mb-2">${LANG() === "id" ? "Destinasi Dipilih" : "Destinations Selected"}</p>
      <div class="mb-4 space-y-0.5">${destTags}</div>
      <div class="summary-divider"></div>
      ${rows}
      <div class="summary-divider"></div>
      <div class="summary-total-row">
        <span class="text-xs uppercase tracking-widest2 text-muted">${LANG() === "id" ? "Total" : "Total"}</span>
        <span class="font-display text-2xl text-emerald pulse-total" id="summary-total-value">${formatIDR(totals.grandTotal)}</span>
      </div>
    `;
  }

  function renderSummary() {
    const totals = computeTotals();
    const html = summaryInnerHtml(totals);

    const desktopBody = document.getElementById("summary-body-desktop");
    if (desktopBody) desktopBody.innerHTML = html;

    const mobileBody = document.getElementById("summary-body-mobile");
    if (mobileBody) mobileBody.innerHTML = html;

    const mobileTotalPreview = document.getElementById("mobile-total-preview");
    if (mobileTotalPreview) {
      mobileTotalPreview.textContent = totals ? formatIDR(totals.grandTotal) : formatIDR(0);
    }

    // Keep the hidden <input name="package"> (read by the submit handler
    // and consistent with the original booking.js contract) in sync.
    const pkgInput = document.getElementById("selected-package-field");
    if (pkgInput) {
      if (totals && totals.mode === "package") {
        pkgInput.value = t2(totals.pkg.name);
      } else if (totals && totals.mode === "custom") {
        pkgInput.value =
          (LANG() === "id" ? "Perjalanan Kustom — " : "Custom Journey — ") + totals.destinationNames.join(", ");
      } else {
        pkgInput.value = "";
      }
    }

    if (window.lucide) lucide.createIcons();
  }

  /* ================================================================
     Participants stepper
     ================================================================ */
  function renderParticipants() {
    const display = document.getElementById("participants-display");
    const input = document.getElementById("participants-field");
    if (display) display.textContent = state.participants;
    if (input) input.value = state.participants;
    const decBtn = document.getElementById("participants-dec");
    if (decBtn) decBtn.disabled = state.participants <= 1;
  }

  function initParticipantStepper() {
    const inc = document.getElementById("participants-inc");
    const dec = document.getElementById("participants-dec");
    if (inc) {
      inc.addEventListener("click", () => {
        state.participants = Math.min(50, state.participants + 1);
        renderParticipants();
        renderSummary();
      });
    }
    if (dec) {
      dec.addEventListener("click", () => {
        state.participants = Math.max(1, state.participants - 1);
        renderParticipants();
        renderSummary();
      });
    }
    renderParticipants();
  }

  /* ================================================================
     Mobile collapsible summary bar
     ================================================================ */
  function initMobileSummaryToggle() {
    const toggleBtn = document.getElementById("mobile-summary-toggle-btn");
    const body = document.getElementById("summary-body-mobile-wrap");
    const chevron = document.getElementById("mobile-summary-chevron");
    if (!toggleBtn || !body) return;
    toggleBtn.addEventListener("click", () => {
      const open = body.classList.toggle("is-open");
      if (chevron) chevron.classList.toggle("is-open", open);
      toggleBtn.setAttribute("aria-expanded", String(open));
    });
  }

  /* ================================================================
     Booking form / WhatsApp submission
     ================================================================ */
  function generateBookingId() {
    const year = new Date().getFullYear();
    const seq = Math.floor(1000 + Math.random() * 9000);
    const prefix = window.APP_CONFIG?.booking?.bookingIdPrefix || "EJG";
    return `${prefix}-${year}-${seq}`;
  }

  function initBookingForm() {
    const form = document.getElementById("booking-form");
    if (!form) return;

    form.addEventListener("submit", (e) => {
      e.preventDefault();

      const name = form.name.value.trim();
      const whatsapp = form.whatsapp.value.trim();
      const email = form.email ? form.email.value.trim() : "";
      const visitors = String(state.participants);
      const date = form.date.value;
      const pkg = form.package.value;
      const notes = form.notes.value.trim();

      const totals = computeTotals();
      const errorEl = document.getElementById("booking-error");

      if (!name || !whatsapp || !date || !pkg || !totals) {
        if (errorEl) {
          errorEl.textContent =
            LANG() === "id"
              ? "Lengkapi nama, WhatsApp, tanggal, dan pilih paket atau destinasi sebelum memesan."
              : "Please fill in your name, WhatsApp number, date, and choose a package or destinations before booking.";
          errorEl.classList.remove("hidden");
        }
        return;
      }
      if (errorEl) errorEl.classList.add("hidden");

      const bookingId = generateBookingId();
      const keys = window.APP_CONFIG?.storageKeys || { bookings: "ejg_bookings", lastBookingId: "ejg_last_booking_id" };

      const bookings = JSON.parse(localStorage.getItem(keys.bookings) || "{}");
      bookings[bookingId] = {
        name,
        whatsapp,
        email,
        visitors,
        date,
        package: pkg,
        notes,
        mode: totals.mode,
        destinations: totals.destinationNames,
        total: totals.grandTotal,
        createdAt: new Date().toISOString()
      };
      localStorage.setItem(keys.bookings, JSON.stringify(bookings));
      localStorage.setItem(keys.lastBookingId, bookingId);
      document.dispatchEvent(new CustomEvent("ejg:booking-created", { detail: { bookingId } }));

      const messageLines = [
        `Hello EcoReligi Journey,`,
        ``,
        `I would like to book:`,
        ``,
        `Booking ID: ${bookingId}`,
        `Package: ${pkg}`,
        `Date: ${date}`,
        `Participants: ${visitors}`,
        ``,
        `Selected Destinations:`,
        ...totals.destinationNames.map((n) => `- ${n}`),
        ``
      ];

      if (totals.mode === "package") {
        messageLines.push(`Price: ${formatIDR(totals.pkg.price)} x ${visitors} = ${formatIDR(totals.subtotal)}`);
      } else {
        messageLines.push(`Guide Fee: ${formatIDR(totals.guide)}`);
        messageLines.push(`Transportation: ${formatIDR(totals.transportation)}`);
        messageLines.push(`Entrance Tickets: ${formatIDR(totals.entrance)}`);
      }
      messageLines.push(`Admin Fee: ${formatIDR(totals.adminFee)}`);
      messageLines.push(`Total: ${formatIDR(totals.grandTotal)}`);
      messageLines.push(``);
      messageLines.push(`Name: ${name}`);
      messageLines.push(`Phone: ${whatsapp}`);
      if (email) messageLines.push(`Email: ${email}`);
      if (notes) messageLines.push(`Notes: ${notes}`);

      const message = messageLines.filter((l) => l !== undefined).join("\n");
      const whatsappNumber = window.APP_CONFIG?.booking?.whatsappNumber || "";
      const waUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

      // Fill payment section before showing confirmation
      fillPaymentSection(totals, { date, visitors, pkg });

      const confirmEl = document.getElementById("booking-confirmation");
      const idEl = document.getElementById("booking-id-display");
      if (confirmEl && idEl) {
        idEl.textContent = bookingId;
        form.closest("#booking-form-card")?.classList.add("hidden");
        confirmEl.classList.remove("hidden");
        confirmEl.scrollIntoView({ behavior: "smooth", block: "start" });
      }

      const waBtn = document.getElementById("open-whatsapp-btn");
      if (waBtn) {
        waBtn.href = waUrl;
      } else {
        window.open(waUrl, "_blank");
      }
    });
  }

  function fillPaymentSection(totals, meta) {
    const box = document.getElementById("payment-breakdown");
    if (!box) return;
    const rows = [
      [LANG() === "id" ? "Paket" : "Package", meta.pkg],
      [LANG() === "id" ? "Tanggal" : "Date", meta.date],
      [LANG() === "id" ? "Peserta" : "Participants", meta.visitors],
      [LANG() === "id" ? "Harga" : "Price", formatIDR(totals.subtotal)],
      [LANG() === "id" ? "Biaya Admin" : "Admin Fee", formatIDR(totals.adminFee)],
      [LANG() === "id" ? "Total Bayar" : "Grand Total", formatIDR(totals.grandTotal)]
    ];
    box.innerHTML = rows
      .map(
        ([label, value], i) =>
          `<div class="payment-row"><span class="text-muted">${label}</span><strong class="${i === rows.length - 1 ? "text-emerald font-display text-base" : ""}">${value}</strong></div>`
      )
      .join("");
  }

  /* ================================================================
     Init
     ================================================================ */
  document.addEventListener("DOMContentLoaded", () => {
    renderPackages();
    renderFilters();
    renderDestinations();
    renderSummary();
    initParticipantStepper();
    initMobileSummaryToggle();
    initBookingForm();
  });
})();
